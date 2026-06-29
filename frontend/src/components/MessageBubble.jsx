import React, { useState } from 'react';
import EscalationBanner from './EscalationBanner';

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function ConfidenceBadge({ score }) {
  const pct = Math.round(score * 100);
  const level = pct >= 70 ? 'high' : pct >= 40 ? 'medium' : 'low';
  return (
    <span className={`confidence-badge confidence-${level}`} title={`Confidence: ${pct}%`}>
      {pct}% match
    </span>
  );
}

function SourcesList({ sources }) {
  const [open, setOpen] = useState(false);
  if (!sources || sources.length === 0) return null;
  return (
    <div className="sources-section">
      <button className="sources-toggle" onClick={() => setOpen(o => !o)}>
        {open ? '▾' : '▸'} {sources.length} source{sources.length > 1 ? 's' : ''}
      </button>
      {open && (
        <ul className="sources-list">
          {sources.map((s, i) => (
            <li key={i} className="source-item">
              <span className="source-icon">📄</span>
              <span className="source-title">{s.title}</span>
              <span className="source-category">{s.category}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`message-row ${isUser ? 'user-row' : 'assistant-row'}`}>
      {!isUser && (
        <div className="avatar assistant-avatar" aria-label="AI assistant">🤖</div>
      )}
      <div className={`bubble ${isUser ? 'user-bubble' : 'assistant-bubble'} ${message.isError ? 'error-bubble' : ''}`}>
        {message.escalated && <EscalationBanner />}
        <p className="bubble-text">{message.content}</p>
        <div className="bubble-meta">
          <span className="bubble-time">{formatTime(message.timestamp)}</span>
          {!isUser && message.confidence !== undefined && !message.escalated && (
            <ConfidenceBadge score={message.confidence} />
          )}
        </div>
        {!isUser && <SourcesList sources={message.sources} />}
      </div>
      {isUser && (
        <div className="avatar user-avatar" aria-label="You">👤</div>
      )}
    </div>
  );
}
