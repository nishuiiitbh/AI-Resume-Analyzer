export const safeJSONParse = (str) => {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
};

export const extractJSON = (str) => {
  if (!str) return null;
  const cleaned = str.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  const first = cleaned.indexOf('{');
  const last = cleaned.lastIndexOf('}');
  if (first === -1 || last === -1) return null;
  return safeJSONParse(cleaned.slice(first, last + 1));
};

export const isValidAnalysis = (obj) => {
  if (!obj || typeof obj !== 'object') return false;
  const required = ['ats_score', 'matched_skills', 'missing_keywords', 'suggestions'];
  return required.every((key) => key in obj);
};