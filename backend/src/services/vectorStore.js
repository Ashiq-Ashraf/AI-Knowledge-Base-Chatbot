const { generateEmbedding, generateEmbeddingsBatch, cosineSimilarity } = require('./embeddingService');
const { sampleDocuments } = require('../data/documents');

// In-memory vector store (replace with Pinecone/Weaviate/pgvector for production)
const store = {
  documents: [],
  embeddings: [],
};

async function initializeVectorStore() {
  if (store.documents.length > 0) return;
  console.log(`📄 Embedding ${sampleDocuments.length} documents...`);
  const texts = sampleDocuments.map(d => `${d.title}\n\n${d.content}`);
  const embeddings = await generateEmbeddingsBatch(texts);
  sampleDocuments.forEach((doc, i) => {
    store.documents.push(doc);
    store.embeddings.push(embeddings[i]);
  });
  console.log(`✅ Embedded ${store.documents.length} documents`);
}

async function addDocument(doc) {
  const text = `${doc.title}\n\n${doc.content}`;
  const embedding = await generateEmbedding(text);
  store.documents.push(doc);
  store.embeddings.push(embedding);
  return { id: doc.id, message: 'Document added successfully' };
}

async function similaritySearch(query, topK = 5) {
  const queryEmbedding = await generateEmbedding(query);
  const scored = store.documents.map((doc, i) => ({
    doc,
    score: cosineSimilarity(queryEmbedding, store.embeddings[i]),
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
}

function getDocuments() {
  return store.documents;
}

module.exports = { initializeVectorStore, addDocument, similaritySearch, getDocuments };
