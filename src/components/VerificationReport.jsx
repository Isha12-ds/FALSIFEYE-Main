import React, { useState } from 'react';
import './VerificationReport.css';

function VerificationReport({ score, files, timestamp }) {
  const [activeTab, setActiveTab] = useState('summary');
  const file = files[0];
  const fileName = file?.name || 'No file selected';

  const getStatusIcon = () => {
    if (score >= 85) return '✔';
    if (score >= 50) return '⚠';
    return '✖';
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <div className="tab-content">
            <p><strong>File:</strong> {fileName}</p>
            <p><strong>Authenticity Score:</strong> {score}% {getStatusIcon()}</p>
            <p><strong>Verified On:</strong> {timestamp}</p>
          </div>
        );
      case 'flags':
        return (
          <div className="tab-content">
            {file?.tamperFlags?.length > 0 ? (
              <ul>
                {file.tamperFlags.map((flag, index) => (
                  <li key={index}>{flag}</li>
                ))}
              </ul>
            ) : (
              <p>No tamper flags detected.</p>
            )}
          </div>
        );
      case 'metadata':
        return (
          <div className="tab-content">
            <p><strong>File Type:</strong> PDF</p>
            <p><strong>Size:</strong> {file?.size ? `${(file.size / 1024).toFixed(2)} KB` : 'Unknown'}</p>
            <p><strong>Last Modified:</strong> {file?.lastModified ? new Date(file.lastModified).toLocaleString() : 'Unknown'}</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="verification-report">
      <h3 className="report-title">Classified Case File</h3>

      <div className="report-tabs">
        <button
          className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          Summary
        </button>
        <button
          className={`tab ${activeTab === 'flags' ? 'active' : ''}`}
          onClick={() => setActiveTab('flags')}
        >
          Tamper Flags
        </button>
        <button
          className={`tab ${activeTab === 'metadata' ? 'active' : ''}`}
          onClick={() => setActiveTab('metadata')}
        >
          Metadata
        </button>
      </div>

      {renderTabContent()}
    </div>
  );
}

export default VerificationReport;
