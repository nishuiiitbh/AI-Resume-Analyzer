import { getGeminiModel } from '../config/gemini.js';
import { buildAnalyzerPrompt } from '../prompts/analyzerPrompt.js';

export const analyzeResumeWithGemini = async (resumeText, jobDescription) => {
  if (!resumeText || resumeText.length < 50) {
    throw new Error('Resume text too short');
  }
  if (!jobDescription || jobDescription.length < 20) {
    throw new Error('Job description too short');
  }

  const model = getGeminiModel();
  const prompt = buildAnalyzerPrompt(resumeText, jobDescription);
  const start = Date.now();

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const latencyMs = Date.now() - start;

  try {
    const parsed = JSON.parse(text);
    return {
      ...parsed,
      _meta: {
        model: 'gemini-1.5-flash',
        latencyMs,
        resumeLength: resumeText.length,
        jdLength: jobDescription.length,
      },
    };
  } catch (err) {
    throw new Error('Gemini returned malformed JSON');
  }
};