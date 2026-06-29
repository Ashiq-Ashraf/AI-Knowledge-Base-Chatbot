import React, { useRef, useEffect, useState } from 'react';
import { useChat } from '../hooks/useChat';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import SuggestedQuestions from './SuggestedQuestions';

const SUGGESTIONS = [
  'What is your return policy?',
  'How do I reset my password?',
  'What shipping options are available?',
  'Tell me about subscription plans and pricing',
  'How do I cancel my subscription?',
];

export default function ChatInterface() {
  const { messages, isLoading, sendUserMessage, resetChat } = useChat();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendUserMessage(input);
    setInput('');
  };

  const handleSuggestion = (q) => {
    if (isLoading) return;
    sendUserMessage(q);
  };

  const showSuggestions = messages.length === 1;

  return (
    <div className="chat-container">
      <div className="chat-toolbar">
        <span className="message-count">{messages.length - 1} messages</span>
        <button className="btn-ghost" onClick={resetChat} title="Start new conversation">
          ↺ New Chat
        </button>
      </div>

      <div className="messages-list">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        {showSuggestions && !isLoading && (
          <SuggestedQuestions suggestions={SUGGESTIONS} onSelect={handleSuggestion} />
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about shipping, returns, billing..."
          disabled={isLoading}
          maxLength={1000}
          autoComplete="off"
        />
        <button
          type="submit"
          className="send-button"
          disabled={!input.trim() || isLoading}
          aria-label="Send message"
        >
          {isLoading ? (
            <span className="spinner"></span>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </form>

      <p className="chat-footer">
        AI-powered · Answers from company knowledge base · Complex queries escalated to human agents
      </p>
    </div>
  );
}
