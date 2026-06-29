const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { addDocument, getDocuments } = require('../services/vectorStore');

const router = express.Router();

router.get('/', (req, res) => {
  const docs = getDocuments().map(({ id, title, category }) => ({ id, title, category }));
  res.json({ count: docs.length, documents: docs });
});

router.post('/', async (req, res, next) => {
  try {
    const { title, content, category } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'title and content are required.' });
    }
    const doc = {
      id: uuidv4(),
      title: title.trim(),
      content: content.trim(),
      category: category?.trim() || 'General',
      addedAt: new Date().toISOString(),
    };
    const result = await addDocument(doc);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
