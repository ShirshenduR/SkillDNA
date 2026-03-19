import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { candidateA, candidateB, jobDescription, apiKey } = body;

    const geminiKey = apiKey || process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      return NextResponse.json({ error: 'Gemini API key required' }, { status: 400 });
    }

    // Run both analyses via the analyze endpoint
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const [resultA, resultB] = await Promise.all([
      fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...candidateA,
          jobDescription,
          apiKey: geminiKey,
          inputSources: candidateA.resumeText && candidateA.githubUrl ? 'both' : candidateA.resumeText ? 'resume' : 'github',
        }),
      }).then((r) => r.json()),
      fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...candidateB,
          jobDescription,
          apiKey: geminiKey,
          inputSources: candidateB.resumeText && candidateB.githubUrl ? 'both' : candidateB.resumeText ? 'resume' : 'github',
        }),
      }).then((r) => r.json()),
    ]);

    if (resultA.error || resultB.error) {
      return NextResponse.json(
        { error: resultA.error || resultB.error },
        { status: 500 }
      );
    }

    // Generate comparison verdict
    const genAI = new GoogleGenerativeAI(geminiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      generationConfig: { temperature: 0.5, maxOutputTokens: 2048 },
    });

    const comparisonPrompt = `Compare these two candidates for the role described below. Return ONLY valid JSON.

Job Description: ${jobDescription}

Candidate A: ${resultA.candidateName}
- Overall Score: ${resultA.scores.overallScore}
- Role Fit: ${resultA.scores.roleFitScore}
- Velocity: ${resultA.scores.velocityScore}
- Hidden Gem: ${resultA.scores.hiddenGemScore}
- Input Sources: ${resultA.inputSources}
- Claim Verification Rate: ${resultA.scores.claimVerificationRate ?? 'N/A'}
- Resume vs Reality Grade: ${resultA.scores.resumeVsRealityGrade ?? 'N/A'}
- Top Skills: ${resultA.skills.map((s: { name: string }) => s.name).join(', ')}
- Summary: ${resultA.insights.hiringManagerSummary}

Candidate B: ${resultB.candidateName}
- Overall Score: ${resultB.scores.overallScore}
- Role Fit: ${resultB.scores.roleFitScore}
- Velocity: ${resultB.scores.velocityScore}
- Hidden Gem: ${resultB.scores.hiddenGemScore}
- Input Sources: ${resultB.inputSources}
- Claim Verification Rate: ${resultB.scores.claimVerificationRate ?? 'N/A'}
- Resume vs Reality Grade: ${resultB.scores.resumeVsRealityGrade ?? 'N/A'}
- Top Skills: ${resultB.skills.map((s: { name: string }) => s.name).join(', ')}
- Summary: ${resultB.insights.hiringManagerSummary}

Return JSON:
{
  "winner": "candidateA | candidateB | tie",
  "winnerName": "string",
  "winnerReason": "string (2 sentences)",
  "recommendation": "string (3 sentences, professional)",
  "differentiators": [
    { "metric": "string", "candidateAValue": "string", "candidateBValue": "string", "winner": "A | B | tie" }
  ]
}`;

    const compResult = await model.generateContent(comparisonPrompt);
    const compText = compResult.response
      .text()
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    const comparison = JSON.parse(compText);

    return NextResponse.json({
      candidateA: resultA,
      candidateB: resultB,
      comparison,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Comparison error:', err);
    return NextResponse.json({ error: `Comparison failed: ${message}` }, { status: 500 });
  }
}
