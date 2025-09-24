import React from 'react';
import './WalkthroughPanel.css';

function WalkthroughPanel() {
  const steps = [
    'Upload your evidence file',
    'Run authenticity analysis',
    'Review tamper timeline',
    'Verify and save results',
  ];

  return (
    <div className="walkthrough-panel">
      <h3 className="panel-title">Walkthrough Guide</h3>
      <ol className="step-list">
        {steps.map((step, index) => (
          <li key={index} className="step-item fade-in" style={{ animationDelay: `${index * 0.3}s` }}>
            <span className="step-number">{index + 1}</span>
            <span className="step-text">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default WalkthroughPanel;
