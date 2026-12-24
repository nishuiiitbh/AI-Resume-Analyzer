import PDFParser from 'pdf-parse/lib/pdf-parse.js';

export const extractTextFromPDF = async (pdfBuffer) => {
  if (!pdfBuffer || !Buffer.isBuffer(pdfBuffer)) {
    throw new Error('Invalid PDF buffer');
  }

  const data = await PDFParser(pdfBuffer);

  if (!data.text || data.text.trim().length < 50) {
    throw new Error('PDF seems empty, scanned, or encrypted');
  }

  return {
    text: data.text.trim(),
    pageCount: data.numpages,
    wordCount: data.text.trim().split(/\s+/).length,
  };
};

export const sanitizePDFText = (rawText) => {
  return rawText
    .replace(/\u0000/g, '')
    .replace(/[^\x20-\x7E\n\r\t]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};