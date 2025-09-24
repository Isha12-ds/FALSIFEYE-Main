import React from 'react';
import './EvidenceLocker.css';

function EvidenceLocker({ files }) {
  return (
    <div className="evidence-locker">
      <h3>🗂️ Evidence Locker</h3>
      {files.length === 0 ? (
        <p>No files uploaded yet.</p>
      ) : (
        <ul>
          {files.map((file, index) => (
            <li key={index}>{file.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EvidenceLocker;

