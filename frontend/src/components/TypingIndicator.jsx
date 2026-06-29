import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="message-row assistant-row" aria-live="polite" aria-label="Assistant is typing">
      <div className="avatar assistant-avatar">🤖</div>
      <div className="bubble assistant-bubble typing-bubble">
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </div>
  );
}
