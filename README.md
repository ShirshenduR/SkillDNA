# SkillDNA 🧬
### AI-powered talent intelligence · Resume + GitHub fusion analysis
### Eightfold AI Hackathon @ Techkriti'26

> Upload a resume. Add a GitHub profile. Watch SkillDNA cross-reference every claim,
> surface hidden talent, and produce an intelligence report no ATS can match.

## What Makes SkillDNA Different

Most hiring tools take a resume OR check GitHub. SkillDNA takes **both** and cross-references them:

- **Claim Verification** — finds skills listed on resume with zero GitHub evidence
- **Hidden Skills** — finds GitHub expertise the candidate forgot to put on their resume
- **Resume vs Reality Grade** — A–F score for overall signal consistency
- **Learning Velocity** — quantifies how fast they actually adopt new technologies

## Quick Start

```bash
git clone <your-repo-url>
cd skilldna
npm install
cp .env.local.example .env.local
# Add your GEMINI_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Get Gemini API Key (Free — takes 1 minute)

1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with Google → Create API Key
3. Paste into `.env.local` as `GEMINI_API_KEY`

Free tier: 15 requests/min, 1,500/day — perfect for demos.

## Supported Resume Formats

| Format | Parser |
|--------|--------|
| PDF | pdf-parse (server-side) |
| DOCX / DOC | mammoth (server-side) |
| JPG / PNG (scanned resumes) | Gemini Vision OCR |
| TXT | Native text decoder |

## Deploy to Vercel (30 seconds)

```bash
npx vercel
```

Add `GEMINI_API_KEY` in Vercel → Settings → Environment Variables.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 App Router |
| Language | TypeScript strict |
| AI Engine | Google Gemini 3 |
| Resume Parsing | pdf-parse, mammoth, Gemini Vision |
| File Upload | react-dropzone |
| Animations | Framer Motion |
| Skill Graph | react-force-graph-2d |
| Styling | Tailwind CSS |
| State | Zustand |
| Forms | React Hook Form + Zod |
| Components | Radix UI |

## Features

- ✅ Resume upload — PDF, DOCX, JPG/PNG, TXT
- ✅ Gemini Vision OCR for scanned/image resumes
- ✅ GitHub API integration (repos, languages, stars, commits)
- ✅ GitHub URL auto-detected from resume
- ✅ Cross-reference engine — resume claims vs. GitHub evidence
- ✅ Claim verification rate scoring
- ✅ Resume vs Reality grade (A–F)
- ✅ Hidden skills detection (GitHub skills not on resume)
- ✅ Learning velocity scoring
- ✅ Hidden gem detection
- ✅ Role fit scoring with semantic JD matching
- ✅ Interactive force-directed skill graph (source-coded nodes)
- ✅ AI-generated interview questions (tagged by source)
- ✅ Side-by-side candidate comparison
- ✅ Export to TXT / JSON
- ✅ Demo mode (no API key needed)
- ✅ Mobile responsive