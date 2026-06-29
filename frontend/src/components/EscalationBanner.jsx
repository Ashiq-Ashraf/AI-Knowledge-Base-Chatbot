import React from 'react';

export default function EscalationBanner() {
  return (
    <div className="escalation-banner" role="alert">
      <span className="escalation-icon">⚠️</span>
      <div>
        <strong>Escalated to Human Agent</strong>
        <p>This query requires specialist assistance. A support agent will follow up shortly.</p>
      </div>
    </div>
  );
}
