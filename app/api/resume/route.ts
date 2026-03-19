import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('resume') as File | null;
    const apiKey = formData.get('apiKey') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const mimeType = file.type;
    const fileName = file.name.toLowerCase();

    let extractedText = '';
    let extractionMethod = '';

    if (fileName.endsWith('.pdf') || mimeType === 'application/pdf') {
      const pdfParse = (await import('pdf-parse')).default;
      const pdfData = await pdfParse(buffer);
      extractedText = pdfData.text;
      extractionMethod = 'pdf-parse';
    } else if (
      fileName.endsWith('.docx') ||
      fileName.endsWith('.doc') ||
      mimeType.includes('wordprocessingml')
    ) {
      const mammoth = await import('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value;
      extractionMethod = 'mammoth';
    } else if (fileName.endsWith('.txt') || mimeType === 'text/plain') {
      extractedText = new TextDecoder('utf-8').decode(buffer);
      extractionMethod = 'plain-text';
    } else if (mimeType.startsWith('image/')) {
      const geminiKey = apiKey || process.env.GEMINI_API_KEY;
      if (!geminiKey) {
        return NextResponse.json(
          { error: 'Gemini API key required for image resume OCR' },
          { status: 400 }
        );
      }

      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(geminiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const base64 = buffer.toString('base64');
      const imagePart = {
        inlineData: { data: base64, mimeType: mimeType },
      };

      const result = await model.generateContent([
        imagePart,
        'This is a resume image. Extract ALL text from this resume exactly as it appears. Preserve formatting with line breaks. Return only the raw extracted text, no explanations.',
      ]);
      extractedText = result.response.text();
      extractionMethod = 'gemini-vision-ocr';
    } else {
      return NextResponse.json(
        { error: 'Unsupported file format. Use PDF, DOCX, TXT, JPG, or PNG.' },
        { status: 400 }
      );
    }

    if (!extractedText || extractedText.trim().length < 50) {
      return NextResponse.json(
        { error: 'Could not extract readable text from this file. Try a different format.' },
        { status: 422 }
      );
    }

    // Quick field extraction with Gemini
    const geminiKey = apiKey || process.env.GEMINI_API_KEY;
    let quickFields = {
      name: null,
      email: null,
      phone: null,
      location: null,
      linkedinUrl: null,
      githubUrl: null,
      portfolioUrl: null,
      currentTitle: null,
      totalExperienceYears: null,
      education: [],
      topSkillsRaw: [],
      hasGitHub: false,
      hasLinkedIn: false,
    };

    if (geminiKey) {
      try {
        const { GoogleGenerativeAI } = await import('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(geminiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const quickExtractPrompt = `Extract key fields from this resume text. Return ONLY valid JSON, no markdown:
{
  "name": "string or null",
  "email": "string or null",
  "phone": "string or null",
  "location": "string or null",
  "linkedinUrl": "string or null",
  "githubUrl": "string or null (extract ANY github.com URL found)",
  "portfolioUrl": "string or null",
  "currentTitle": "string or null",
  "totalExperienceYears": "number or null",
  "education": [{ "degree": "string", "institution": "string", "year": "string or null", "gpa": "string or null" }],
  "topSkillsRaw": ["string"] (first 15 skills detected),
  "hasGitHub": "boolean",
  "hasLinkedIn": "boolean"
}

Resume text:
${extractedText.slice(0, 4000)}`;

        const quickResult = await model.generateContent(quickExtractPrompt);
        const quickText = quickResult.response
          .text()
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();
        quickFields = JSON.parse(quickText);
      } catch (err) {
        console.warn('Quick field extraction failed, continuing with defaults:', err);
      }
    }

    return NextResponse.json({
      success: true,
      extractedText,
      extractionMethod,
      characterCount: extractedText.length,
      quickFields,
      fileName: file.name,
      fileSize: file.size,
      mimeType,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Resume parse error:', err);
    return NextResponse.json(
      { error: `Failed to parse resume: ${message}` },
      { status: 500 }
    );
  }
}
