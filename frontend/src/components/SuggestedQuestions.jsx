import React from 'react';

export default function SuggestedQuestions({ suggestions, onSelect }) {
  return (
    <div className="suggestions-wrapper">
      <p className="suggestions-label">Suggested questions:</p>
      <div className="suggestions-grid">
        {suggestions.map((q, i) => (
          <button key={i} className="suggestion-chip" onClick={() => onSelect(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
