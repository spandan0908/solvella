export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'AI generation is not connected yet. Add GEMINI_API_KEY in your Vercel project settings to enable it.' });
  }

  const { questions, subject = '', title = '', level = 'Undergraduate', answerLength = 'Detailed' } = req.body || {};
  if (typeof questions !== 'string' || !questions.trim()) {
    return res.status(400).json({ error: 'Please provide assignment questions.' });
  }
  if (questions.length > 12000) {
    return res.status(413).json({ error: 'Please keep the question text under 12,000 characters.' });
  }

  const prompt = `You are an educational study assistant helping a learner prepare an assignment draft.\n\nAssignment title: ${String(title).slice(0, 180)}\nSubject: ${String(subject).slice(0, 120)}\nStudy level: ${String(level).slice(0, 60)}\nRequested depth: ${String(answerLength).slice(0, 40)}\n\nWrite clear, accurate, well-structured draft answers to every question below. Preserve the question numbering. Use a short introduction where appropriate, meaningful headings, examples when useful, and a brief conclusion for longer answers. Explain concepts in accessible language suitable for the stated level. Do not invent citations, statistics, or references. If a question is ambiguous or requires current/local facts, clearly say what should be verified. Return plain text only, without markdown tables. The learner must review, fact-check and personalise the draft.\n\nQUESTIONS:\n${questions}`;

  try {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: 'You are a careful, honest educational writing assistant. Do not claim certainty when unsure.' }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.45, maxOutputTokens: 3000 }
      })
    });
    const payload = await response.json();
    if (!response.ok) {
      const detail = payload?.error?.message || 'The AI provider could not complete the request.';
      return res.status(response.status === 429 ? 429 : 502).json({ error: detail });
    }
    const answer = (payload?.candidates?.[0]?.content?.parts || []).map(part => part.text || '').join('\n').trim();
    if (!answer) return res.status(502).json({ error: 'The AI provider returned an empty answer. Please try again.' });
    return res.status(200).json({ answer });
  } catch {
    return res.status(502).json({ error: 'Could not reach the AI service. Please try again later.' });
  }
}
