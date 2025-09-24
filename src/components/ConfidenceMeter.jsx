import React from 'react';
import './ConfidenceMeter.css';

function ConfidenceMeter({ score }) {
  return (
    <div className="confidence-meter">
      <h3>Confidence Meter</h3>
      <div className="meter-bar">
        <div className="meter-fill" style={{ width: `${score}%` }}></div>
      </div>
      <p className="confidence-text">
        Authenticity Score: <strong>{score}%</strong> {score > 80 ? '✅' : score > 50 ? '⚠️' : '❌'}
      </p>
    </div>
  );
}

export default ConfidenceMeter;
