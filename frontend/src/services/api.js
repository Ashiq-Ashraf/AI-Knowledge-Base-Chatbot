const BASE_URL = '/api';

export async function sendMessage(message, sessionId) {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, sessionId }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function getChatHistory(sessionId) {
  const res = await fetch(`${BASE_URL}/chat/history/${sessionId}`);
  if (!res.ok) throw new Error('Failed to load history');
  return res.json();
}

export async function clearSession(sessionId) {
  await fetch(`${BASE_URL}/chat/history/${sessionId}`, { method: 'DELETE' });
}

export async function getDocuments() {
  const res = await fetch(`${BASE_URL}/documents`);
  if (!res.ok) throw new Error('Failed to load documents');
  return res.json();
}
