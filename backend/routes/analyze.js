import express from 'express';
import { resumeUpload } from '../middleware/upload.js';
import { extractTextFromPDF, sanitizePDFText } from '../services/pdfService.js';
import { analyzeResumeWithGemini } from '../services/geminiService.js';

const router = express.Router();

router.post('/', resumeUpload, async (req, res, next) => {
  try {
    const { jobDescription } = req.body;
    const resumeFile = req.file;

    if (!resumeFile) return res.status(400).json({ error: 'Resume PDF is required' });
    if (!jobDescription) return res.status(400).json({ error: 'Job description is required' });

    const { text, pageCount } = await extractTextFromPDF(resumeFile.buffer);
    const cleaned = sanitizePDFText(text);

    const analysis = await analyzeResumeWithGemini(cleaned, jobDescription);

    res.json({ success: true, pageCount, ...analysis });
  } catch (err) {
    next(err);
  }
});

export default router;