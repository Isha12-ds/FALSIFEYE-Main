import React from 'react';
import './EvidenceSidebar.css';

function EvidenceSidebar({
  files,
  selectedFileIndex,
  setSelectedFileIndex,
  notes,
  setNotes,
  isCollapsed,
  toggleSidebar,
  history
}) {
  if (isCollapsed) {
    return (
      <div className="sidebar-collapsed">
        <button className="expand-button" onClick={toggleSidebar}>☰</button>
      </div>
    );
  }

  return (
    <div className="evidence-sidebar">
      <button className="collapse-button" onClick={toggleSidebar}>⨯</button>

      <h3>Evidence Files</h3>
      <ul className="file-list">
        {files.map((file, index) => (
          <li
            key={index}
            className={index === selectedFileIndex ? 'active' : ''}
            onClick={() => setSelectedFileIndex(index)}
          >
            {file.name}
          </li>
        ))}
      </ul>

      <div className="notes-section">
        <label htmlFor="notes" className="notes-label">Analyst Observations</label>
        <textarea
          id="notes"
          className="notes-area"
          value={notes[selectedFileIndex]?.text || ''}
          onChange={(e) => {
            const updatedNotes = [...notes];
            updatedNotes[selectedFileIndex] = {
              ...updatedNotes[selectedFileIndex],
              text: e.target.value,
            };
            setNotes(updatedNotes);
          }}
          placeholder="Add your observations here..."
        />
        <button
          className="save-note-button"
          onClick={() => {
            const timestamp = new Date().toLocaleString();
            const updatedNotes = [...notes];
            updatedNotes[selectedFileIndex] = {
              ...updatedNotes[selectedFileIndex],
              timestamp,
            };
            setNotes(updatedNotes);
          }}
        >
          Save Note
        </button>
        {notes[selectedFileIndex]?.timestamp && (
          <p className="note-timestamp">Last saved: {notes[selectedFileIndex].timestamp}</p>
        )}
      </div>

      <div className="history-section">
        <h4>Verification History</h4>
        {history
          .filter(entry => entry.fileName === files[selectedFileIndex]?.name)
          .map((entry, index) => (
            <div key={index} className="history-entry">
              <p><strong>Score:</strong> {entry.score}%</p>
              <p><strong>Time:</strong> {entry.timestamp}</p>
              {entry.tamperFlags.length > 0 && (
                <p><strong>Flags:</strong> {entry.tamperFlags.join(', ')}</p>
              )}
              <hr />
            </div>
          ))}
        {history.length === 0 && <p>No history available yet.</p>}
      </div>
    </div>
  );
}

export default EvidenceSidebar;
