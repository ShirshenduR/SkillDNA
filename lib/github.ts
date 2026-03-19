import axios from 'axios';
import type { GitHubProfile, Repo } from './types';

const GITHUB_API = 'https://api.github.com';

function getHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchGitHubProfile(
  username: string,
  token?: string,
  preview = false
): Promise<GitHubProfile> {
  const headers = getHeaders(token);

  // Always fetch the basic profile
  const profileRes = await axios.get(`${GITHUB_API}/users/${username}`, { headers });
  const profile = profileRes.data;

  if (preview) {
    // Return minimal data for the preview card
    return {
      login: profile.login,
      name: profile.name || profile.login,
      bio: profile.bio || '',
      location: profile.location || '',
      avatarUrl: profile.avatar_url,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      totalStars: 0,
      yearsOnGitHub: Math.floor(
        (Date.now() - new Date(profile.created_at).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
      ),
      languageDistribution: {},
      languagesCount: 0,
      topRepos: [],
      allRepos: [],
      recentActivity: { pushCount: 0, lastActiveDate: '' },
    };
  }

  // Full fetch: repos + events in parallel
  const [reposRes, eventsRes] = await Promise.all([
    axios.get(`${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated`, { headers }),
    axios.get(`${GITHUB_API}/users/${username}/events/public?per_page=100`, { headers }).catch(() => ({ data: [] })),
  ]);

  const repos: Repo[] = reposRes.data
    .filter((r: Record<string, unknown>) => !r.fork)
    .map((r: Record<string, unknown>) => ({
      name: r.name as string,
      description: (r.description as string) || '',
      language: (r.language as string) || 'Unknown',
      stars: r.stargazers_count as number,
      forks: r.forks_count as number,
      topics: (r.topics as string[]) || [],
      updatedAt: r.updated_at as string,
      isForked: r.fork as boolean,
    }));

  const allReposIncludingForks: Repo[] = reposRes.data.map((r: Record<string, unknown>) => ({
    name: r.name as string,
    description: (r.description as string) || '',
    language: (r.language as string) || 'Unknown',
    stars: r.stargazers_count as number,
    forks: r.forks_count as number,
    topics: (r.topics as string[]) || [],
    updatedAt: r.updated_at as string,
    isForked: r.fork as boolean,
  }));

  const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);

  // Language distribution
  const langCounts: Record<string, number> = {};
  for (const repo of repos) {
    if (repo.language && repo.language !== 'Unknown') {
      langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
    }
  }

  // Sort repos by stars
  const topRepos = [...repos].sort((a, b) => b.stars - a.stars).slice(0, 10);

  // Recent activity from events
  const pushEvents = (eventsRes.data as Array<Record<string, unknown>>).filter(
    (e) => e.type === 'PushEvent'
  );
  const lastActiveDate = pushEvents.length > 0
    ? (pushEvents[0].created_at as string)
    : '';

  const yearsOnGitHub = Math.floor(
    (Date.now() - new Date(profile.created_at).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

  return {
    login: profile.login,
    name: profile.name || profile.login,
    bio: profile.bio || '',
    location: profile.location || '',
    avatarUrl: profile.avatar_url,
    publicRepos: profile.public_repos,
    followers: profile.followers,
    totalStars,
    yearsOnGitHub,
    languageDistribution: langCounts,
    languagesCount: Object.keys(langCounts).length,
    topRepos,
    allRepos: allReposIncludingForks,
    recentActivity: {
      pushCount: pushEvents.length,
      lastActiveDate,
    },
  };
}

export function formatGitHubDataForPrompt(profile: GitHubProfile): string {
  const topReposSummary = profile.topRepos
    .slice(0, 8)
    .map(
      (r) =>
        `- ${r.name}: ${r.description || 'No description'} [${r.language}] ★${r.stars} (topics: ${r.topics.join(', ') || 'none'})`
    )
    .join('\n');

  const langSummary = Object.entries(profile.languageDistribution)
    .sort(([, a], [, b]) => b - a)
    .map(([lang, count]) => `${lang}: ${count} repos`)
    .join(', ');

  return `
Username: ${profile.login}
Name: ${profile.name}
Bio: ${profile.bio}
Location: ${profile.location}
Public Repos: ${profile.publicRepos}
Followers: ${profile.followers}
Total Stars: ${profile.totalStars}
Years on GitHub: ${profile.yearsOnGitHub}
Languages (${profile.languagesCount}): ${langSummary}
Recent Push Events: ${profile.recentActivity.pushCount}
Last Active: ${profile.recentActivity.lastActiveDate || 'Unknown'}

Top Repositories:
${topReposSummary}
`.trim();
}
