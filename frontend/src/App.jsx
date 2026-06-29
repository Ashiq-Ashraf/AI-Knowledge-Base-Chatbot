import React from 'react';
import ChatInterface from './components/ChatInterface';

export default function App() {
  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-brand">
          <div className="header-icon">🤖</div>
          <div>
            <h1>Support Assistant</h1>
            <p>Powered by AI Knowledge Base</p>
          </div>
        </div>
        <div className="header-status">
          <span className="status-dot"></span>
          <span>Online</span>
        </div>
      </header>
      <ChatInterface />
    </div>
  );
}
