import React from 'react';
import './TamperTimeline.css';

function TamperTimeline() {
  const segments = [
    { time: '00:05', label: 'Compression Artifact', color: 'yellow' },
    { time: '00:12', label: 'Metadata Mismatch', color: 'red' },
    { time: '00:20', label: 'Clean Segment', color: 'green' },
  ];

  return (
    <div className="tamper-timeline">
      <h3>🧪 Tamper Timeline</h3>
      <div className="timeline-bar">
        {segments.map((seg, index) => (
          <div key={index} className={`timeline-segment ${seg.color}`}>
            <span className="segment-time">{seg.time}</span>
            <span className="segment-label">{seg.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TamperTimeline;
