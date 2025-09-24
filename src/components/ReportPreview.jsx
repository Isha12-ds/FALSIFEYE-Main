import React from 'react';
import './ReportPreview.css';

function ReportPreview({ report, onClose }) {
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.file || 'report'}_verification.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="report-overlay">
      <div className="report-modal">
        <h2>Verification Report Preview</h2>

        <pre className="report-content">
          {JSON.stringify(report, null, 2)}
        </pre>

        <div className="report-buttons">
          <button className="download-button" onClick={handleDownload}>Download Report</button>
          <button className="close-button" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default ReportPreview;
