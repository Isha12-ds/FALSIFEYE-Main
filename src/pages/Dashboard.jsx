import React, { useState } from 'react';
import UploadPortal from '../components/UploadPortal';
import EvidenceLocker from '../components/EvidenceLocker';
import ConfidenceMeter from '../components/ConfidenceMeter';
import TamperTimeline from '../components/TamperTimeline';
import WalkthroughPanel from '../components/WalkthroughPanel';
import VerificationReport from '../components/VerificationReport';
import EvidenceSidebar from '../components/EvidenceSidebar';
import ReportPreview from '../components/ReportPreview';
import '../styles/theme.css';

function Dashboard() {
  const [files, setFiles] = useState([]);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [fileScores, setFileScores] = useState({});
  const [fileHistory, setFileHistory] = useState({});
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showUploadWarning, setShowUploadWarning] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState(null);

  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  const handleUpload = (e) => {
    const newFiles = [...files, ...e.target.files];
    setFiles(newFiles);
    setShowUploadWarning(false);

    const newNotes = Array(e.target.files.length).fill({ text: '', timestamp: null });
    setNotes([...notes, ...newNotes]);
  };

  const handleFileSelect = (index) => {
    setSelectedFileIndex(index);
    setShowPreview(false);
  };

  const startVerification = () => {
    if (files.length === 0) {
      setShowUploadWarning(true);
      return;
    }

    setShowUploadWarning(false);
    setLoading(true);

    setTimeout(() => {
      const score = Math.floor(Math.random() * 100) + 1;
      const timestamp = new Date().toLocaleString();
      const tamperFlags = score < 50 ? ['Metadata mismatch', 'Compression artifact'] : [];

      const fileName = files[selectedFileIndex].name;

      setFileScores(prev => ({ ...prev, [fileName]: score }));

      const newEntry = { score, timestamp, tamperFlags };
      setFileHistory(prev => ({
        ...prev,
        [fileName]: [...(prev[fileName] || []), newEntry]
      }));

      setLoading(false);

      if (score >= 85) {
        const pulse = document.createElement('div');
        pulse.className = 'verification-pulse';
        document.body.appendChild(pulse);
        setTimeout(() => pulse.remove(), 1800);
      }
    }, 2000);
  };

  const exportReport = () => {
    const fileName = files[selectedFileIndex]?.name;
    const score = fileScores[fileName] || 'Not verified';
    const history = fileHistory[fileName] || [];
    const latestEntry = history.slice(-1)[0] || {};

    const report = {
      file: fileName,
      score,
      timestamp: latestEntry.timestamp || 'Not available',
      tamperFlags: latestEntry.tamperFlags || [],
      analystNote: notes[selectedFileIndex]?.text || '',
      noteTimestamp: notes[selectedFileIndex]?.timestamp || 'Not saved',
    };

    setReportData(report);
    setShowPreview(true);
  };

  const selectedFile = files[selectedFileIndex];
  const selectedFileName = selectedFile?.name;
  const selectedScore = fileScores[selectedFileName];
  const selectedHistory = fileHistory[selectedFileName] || [];
  const latestTimestamp = selectedHistory.slice(-1)[0]?.timestamp || 'Not available';

  return (
    <div className="dashboard-container">
      <EvidenceSidebar
        files={files}
        selectedFileIndex={selectedFileIndex}
        setSelectedFileIndex={handleFileSelect}
        notes={notes}
        setNotes={setNotes}
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
        history={selectedHistory}
      />

      <div className={`dashboard-main ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <h1 className="dashboard-title">FALSIFEYE Evidence Verifier 🕵️</h1>

        <WalkthroughPanel />
        <UploadPortal onUpload={handleUpload} />

        {showUploadWarning && (
          <p className="upload-warning">Please upload at least one file before verifying.</p>
        )}

        <EvidenceLocker files={files} />

        <div className="verification-trigger">
          <div className="tooltip-wrapper">
            <button
              className="verify-button"
              onClick={startVerification}
              disabled={files.length === 0}
            >
              Start Verification
            </button>
            {files.length === 0 && (
              <span className="tooltip-text">Please upload a file first</span>
            )}
          </div>
        </div>

        {loading && <p className="loading-text">Verifying evidence...</p>}

        {selectedScore !== undefined && <ConfidenceMeter score={selectedScore} />}
        {selectedScore !== undefined && selectedFile && (
          <VerificationReport
            score={selectedScore}
            files={[selectedFile]}
            timestamp={latestTimestamp}
          />
        )}
        {selectedScore !== undefined && <TamperTimeline />}

        {selectedScore !== undefined && (
          <button className="export-report-button" onClick={exportReport}>
            Preview Report
          </button>
        )}
      </div>

      {showPreview && (
        <ReportPreview report={reportData} onClose={() => setShowPreview(false)} />
      )}
    </div>
  );
}

export default Dashboard;
