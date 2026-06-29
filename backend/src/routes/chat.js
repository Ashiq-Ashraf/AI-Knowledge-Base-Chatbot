const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { similaritySearch } = require('../services/vectorStore');
const { generateResponse } = require('../services/llmService');

const router = express.Router();

// In-memory conversation history (use Redis/DB for production)
const sessions = new Map();

router.post('/', async (req, res, next) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required and must be a non-empty string.' });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: 'Message must be 1000 characters or fewer.' });
    }

    const sid = sessionId || uuidv4();
    if (!sessions.has(sid)) {
      sessions.set(sid, []);
    }
    const history = sessions.get(sid);

    const topK = parseInt(process.env.TOP_K_RESULTS || '5');
    const retrievedDocs = await similaritySearch(message.trim(), topK);

    const result = await generateResponse(message.trim(), retrievedDocs);

    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      userMessage: message.trim(),
      ...result,
    };
    history.push(entry);

    // Keep last 20 exchanges per session
    if (history.length > 20) history.shift();

    res.json({
      sessionId: sid,
      messageId: entry.id,
      answer: result.answer,
      confidence: result.confidence,
      escalated: result.escalated,
      sources: result.sources,
      timestamp: entry.timestamp,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/history/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const history = sessions.get(sessionId) || [];
  res.json({ sessionId, history });
});

router.delete('/history/:sessionId', (req, res) => {
  sessions.delete(req.params.sessionId);
  res.json({ message: 'Session cleared.' });
});

module.exports = router;
