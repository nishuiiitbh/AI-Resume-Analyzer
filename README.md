# AI Resume Analyzer

LLM-powered resume analyzer that scores resumes against job descriptions using Google Gemini. Returns an ATS compatibility score, missing keywords, and actionable improvement suggestions.

> Status: Active development. MVP target: end of December 2026.

## Features

- Upload a resume PDF and paste a job description
- Text extraction from PDF (pdf-parse)
- Semantic matching via Google Gemini 1.5 Flash
- ATS score (0-100) with weighted breakdown
- Missing keywords and section-wise improvement suggestions
- Structured JSON output

## Tech Stack

**Backend:** Node.js (ES Modules), Express 5, Google Gemini API, pdf-parse, multer
**Frontend:** React + Vite + Tailwind (in progress)
**Deployment:** Render (backend), Vercel (frontend)

## Project Structure

```
AI-Resume-Analyzer/
└── backend/
    ├── config/gemini.js
    ├── middleware/upload.js
    ├── prompts/analyzerPrompt.js
    ├── routes/analyze.js
    ├── services/
    │   ├── geminiService.js
    │   └── pdfService.js
    ├── utils/jsonHelper.js
    ├── server.js
    ├── package.json
    └── .env.example
```

## Getting Started

### Prerequisites
- Node.js 18+
- A Gemini API key from https://aistudio.google.com/app/apikey

### Setup

```bash
git clone https://github.com/nishuiiitbh/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer/backend
npm install
cp .env.example .env
# add your GEMINI_API_KEY to .env
npm run dev
```

Server starts at http://localhost:5000.

### Health Check

```bash
curl http://localhost:5000/api/health
```

## API

### GET /api/health
Returns server + Gemini configuration status.

### POST /api/analyze
Analyzes a resume against a job description.

**Request** (multipart/form-data):
- `resume` — PDF file (max 5MB)
- `jobDescription` — string

**Response:**
```json
{
  "success": true,
  "ats_score": 72,
  "verdict": "good_match",
  "matched_skills": ["React", "Node.js", "MongoDB"],
  "missing_keywords": ["Python", "Django", "LLM"],
  "strengths": ["Strong MERN foundation"],
  "weaknesses": ["No AI/ML exposure"],
  "suggestions": [
    { "section": "Projects", "action": "Add an LLM-powered project", "priority": "high" }
  ],
  "summary": "Strong web development background but lacks AI/ML experience."
}
```

## Prompt Engineering

The core analyzer prompt combines four techniques:

1. **Role assignment** — primes the LLM as a senior ATS analyst
2. **Chain-of-thought** — explicit 5-step reasoning scaffold
3. **Structured JSON schema** — enforced via Gemini's `responseMimeType`
4. **Negative constraints** — guards against markdown-wrapped output

Scoring weights are embedded in the prompt (keyword match 40%, experience 30%, qualifications 20%, soft skills 10%) so evaluation is explainable.

## Roadmap

- [x] Backend scaffold with modular architecture
- [x] Gemini SDK integration with structured JSON output
- [x] PDF text extraction + sanitization
- [x] Prompt template with chain-of-thought and JSON schema
- [ ] React frontend
- [ ] Rate limiting
- [ ] Response caching
- [ ] Deployment

## Author

**Nishu Kumari** — B.Tech ECE, IIIT Bhagalpur (2027)
GitHub: [@nishuiiitbh](https://github.com/nishuiiitbh)

## License

MIT