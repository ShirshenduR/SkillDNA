import { NextRequest, NextResponse } from 'next/server';
import { fetchGitHubProfile } from '@/lib/github';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const username = url.searchParams.get('username');
  const preview = url.searchParams.get('preview') === 'true';

  if (!username) {
    return NextResponse.json({ error: 'username parameter required' }, { status: 400 });
  }

  try {
    const token = process.env.GITHUB_TOKEN;
    const profile = await fetchGitHubProfile(username, token, preview);
    return NextResponse.json(profile);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message.includes('404') || message.includes('Not Found')) {
      return NextResponse.json({ error: `GitHub user "${username}" not found` }, { status: 404 });
    }
    console.error('GitHub API error:', err);
    return NextResponse.json({ error: `GitHub API error: ${message}` }, { status: 500 });
  }
}
