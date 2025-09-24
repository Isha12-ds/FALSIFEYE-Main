import React from 'react';
import './UploadPortal.css';

function UploadPortal({ onUpload }) {
  return (
    <div className="upload-portal">
      <label htmlFor="file-upload" className="upload-label">
        🕵️ Drop your evidence files here or click to upload
      </label>
      <input
        id="file-upload"
        type="file"
        onChange={onUpload}
        multiple
        className="upload-input"
      />
    </div>
  );
}

export default UploadPortal;
