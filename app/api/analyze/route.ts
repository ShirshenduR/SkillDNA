import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { buildAnalysisPrompt, parseGeminiResponse } from '@/lib/gemini';
import { fetchGitHubProfile, formatGitHubDataForPrompt } from '@/lib/github';
import { extractGitHubUsername } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      githubUrl,
      resumeText,
      resumeQuickFields,
      jobDescription,
      candidateName,
      additionalContext,
      deepMode,
      claimVerificationMode,
      inputSources,
      apiKey,
    } = body;

    const geminiKey = apiKey || process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is required. Set GEMINI_API_KEY in .env.local or provide via the API key modal.' },
        { status: 400 }
      );
    }

    if (!resumeText && !githubUrl) {
      return NextResponse.json(
        { error: 'At least one of resumeText or githubUrl must be provided' },
        { status: 400 }
      );
    }

    if (!jobDescription || jobDescription.length < 20) {
      return NextResponse.json(
        { error: 'Job description must be at least 20 characters' },
        { status: 400 }
      );
    }

    // Fetch GitHub data if URL provided
    let githubData: string | undefined;
    if (githubUrl) {
      const username = extractGitHubUsername(githubUrl);
      if (!username) {
        return NextResponse.json({ error: 'Invalid GitHub URL' }, { status: 400 });
      }
      const token = process.env.GITHUB_TOKEN;
      const profile = await fetchGitHubProfile(username, token, false);
      githubData = formatGitHubDataForPrompt(profile);
    }

    // Determine input sources
    const sources = inputSources || (resumeText && githubUrl ? 'both' : resumeText ? 'resume' : 'github');

    // Build prompt
    const prompt = buildAnalysisPrompt({
      inputSources: sources,
      resumeText: resumeText || undefined,
      resumeQuickFields: resumeQuickFields ? JSON.stringify(resumeQuickFields) : undefined,
      githubData,
      jobDescription,
      additionalContext: [
        candidateName ? `Candidate name: ${candidateName}` : '',
        additionalContext || '',
        deepMode ? 'Deep analysis mode: provide extra detail in all sections' : '',
      ]
        .filter(Boolean)
        .join('\n'),
      claimVerificationMode,
    });

    // Call Gemini
    const genAI = new GoogleGenerativeAI(geminiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Parse response
    const analysisResult = parseGeminiResponse(responseText);

    // Add avatar from GitHub if available
    if (githubUrl) {
      const username = extractGitHubUsername(githubUrl);
      if (username) {
        analysisResult.profileHighlights.avatarUrl = `https://avatars.githubusercontent.com/${username}`;
      }
    }

    return NextResponse.json(analysisResult);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Analysis error:', err);
    return NextResponse.json(
      { error: `Analysis failed: ${message}` },
      { status: 500 }
    );
  }
}
