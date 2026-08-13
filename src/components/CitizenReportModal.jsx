import React, { useState } from 'react';
import { X, Send, AlertTriangle, MapPin } from 'lucide-react';

export default function CitizenReportModal({ isOpen, onClose, onSubmitReport }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Submerged Roadway');
  const [severity, setSeverity] = useState('HIGH');
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description) return;

    const newReport = {
      id: `REP-${Math.floor(100 + Math.random() * 900)}`,
      title,
      category,
      severity,
      // Random coordinates near basin center
      lat: 51.5050 + (Math.random() * 0.04 - 0.02),
      lng: -0.1300 + (Math.random() * 0.04 - 0.02),
      reporterName: reporterName || 'Anonymous Citizen',
      timestamp: 'Just now',
      description,
      status: 'VERIFIED'
    };

    onSubmitReport(newReport);
    onClose();
    
    // Reset form
    setTitle('');
    setDescription('');
    setReporterName('');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(8px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '520px', padding: '24px', background: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.15)' }}>
        
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertTriangle size={22} color="#A855F7" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Submit Flood Incident Report</h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              Incident Title *
            </label>
            <input 
              type="text" 
              placeholder="e.g. Submerged Underpass near City Bridge" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-glass)',
                padding: '10px 14px',
                borderRadius: '10px',
                color: '#fff',
                outline: 'none',
                fontSize: '0.88rem'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Incident Category
              </label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(15,23,42,0.9)',
                  border: '1px solid var(--border-glass)',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  color: '#fff',
                  outline: 'none',
                  fontSize: '0.85rem'
                }}
              >
                <option value="Submerged Roadway">Submerged Roadway</option>
                <option value="Debris Blockage">Debris Blockage</option>
                <option value="Structural Failure">Structural Failure / Erosion</option>
                <option value="Power Outage">Power Outage / Hazards</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                Severity Level
              </label>
              <select 
                value={severity} 
                onChange={(e) => setSeverity(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(15,23,42,0.9)',
                  border: '1px solid var(--border-glass)',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  color: '#fff',
                  outline: 'none',
                  fontSize: '0.85rem'
                }}
              >
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              Your Name / Contact Info (Optional)
            </label>
            <input 
              type="text" 
              placeholder="e.g. John Doe / Resident" 
              value={reporterName} 
              onChange={(e) => setReporterName(e.target.value)} 
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-glass)',
                padding: '10px 14px',
                borderRadius: '10px',
                color: '#fff',
                outline: 'none',
                fontSize: '0.88rem'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              Incident Details & Observations *
            </label>
            <textarea 
              rows={3}
              placeholder="Describe water depth, trapped vehicles, or immediate danger..." 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              required
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-glass)',
                padding: '10px 14px',
                borderRadius: '10px',
                color: '#fff',
                outline: 'none',
                fontSize: '0.88rem',
                resize: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Send size={16} /> Broadcast Incident Pin
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
