const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const CHAT_MODEL = process.env.OPENAI_CHAT_MODEL || 'gpt-4o-mini';
const CONFIDENCE_THRESHOLD = parseFloat(process.env.CONFIDENCE_THRESHOLD || '0.35');

const SYSTEM_PROMPT = `You are a helpful customer support assistant for our company.
Answer questions using ONLY the provided knowledge base context.
If the context does not contain sufficient information, say so clearly.
Be concise, friendly, and professional.
Always cite which document section your answer comes from when possible.`;

async function generateResponse(query, retrievedDocs) {
  const topScore = retrievedDocs.length > 0 ? retrievedDocs[0].score : 0;
  const isLowConfidence = topScore < CONFIDENCE_THRESHOLD;

  if (isLowConfidence) {
    return {
      answer: "I don't have enough information in my knowledge base to confidently answer this question. I'm connecting you with a human agent who can assist you better.",
      confidence: topScore,
      escalated: true,
      sources: [],
    };
  }

  const context = retrievedDocs
    .map((r, i) => `[Source ${i + 1}: ${r.doc.title}]\n${r.doc.content}`)
    .join('\n\n---\n\n');

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    {
      role: 'user',
      content: `Context from knowledge base:\n\n${context}\n\n---\n\nUser question: ${query}`,
    },
  ];

  const completion = await openai.chat.completions.create({
    model: CHAT_MODEL,
    messages,
    temperature: 0.2,
    max_tokens: 600,
  });

  const answer = completion.choices[0].message.content;

  return {
    answer,
    confidence: topScore,
    escalated: false,
    sources: retrievedDocs.map(r => ({
      title: r.doc.title,
      category: r.doc.category,
      score: Math.round(r.score * 100) / 100,
    })),
    usage: completion.usage,
  };
}

module.exports = { generateResponse };
