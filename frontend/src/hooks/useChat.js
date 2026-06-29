import { useState, useCallback, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { sendMessage, clearSession } from '../services/api';

const STORAGE_KEY = 'kb_chat_session_id';

function getOrCreateSessionId() {
  let id = sessionStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = uuidv4();
    sessionStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

export function useChat() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I'm your support assistant. I can answer questions about our products, policies, shipping, billing, and more. How can I help you today?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const sessionId = useRef(getOrCreateSessionId());

  const sendUserMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return;

    const userMsg = {
      id: uuidv4(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const data = await sendMessage(text.trim(), sessionId.current);
      sessionId.current = data.sessionId;
      sessionStorage.setItem(STORAGE_KEY, data.sessionId);

      const assistantMsg = {
        id: data.messageId,
        role: 'assistant',
        content: data.answer,
        confidence: data.confidence,
        escalated: data.escalated,
        sources: data.sources,
        timestamp: data.timestamp,
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      setError(err.message);
      setMessages(prev => [
        ...prev,
        {
          id: uuidv4(),
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again.',
          isError: true,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const resetChat = useCallback(async () => {
    await clearSession(sessionId.current).catch(() => {});
    const newId = uuidv4();
    sessionId.current = newId;
    sessionStorage.setItem(STORAGE_KEY, newId);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Hi! I'm your support assistant. I can answer questions about our products, policies, shipping, billing, and more. How can I help you today?",
        timestamp: new Date().toISOString(),
      },
    ]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendUserMessage, resetChat };
}
