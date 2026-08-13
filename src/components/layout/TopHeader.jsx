import React, { useState, useEffect } from 'react';
import { Menu, Download, Clock, MapPin, RefreshCw } from 'lucide-react';

export default function TopHeader({ 
  activeView, 
  setIsMobileOpen, 
  onExportReport, 
  selectedZone, 
  setSelectedZone,
  processedLocations 
}) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      setTimeStr(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const titleMap = {
    overview: 'Situation Overview',
    map: 'Live GIS Flood Map',
    analytics: 'Cloud Analytics Workspace',
    alerts: 'Alert Management Center',
    risk: 'Risk Intelligence Matrix',
    locations: 'Monitored River Locations',
    system: 'System Health & Stream Simulator'
  };

  return (
    <header style={{
      height: '64px',
      background: 'rgba(11, 15, 25, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Left Title & Mobile Hamburger */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={() => setIsMobileOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            color: '#F8FAFC',
            cursor: 'pointer',
            padding: '4px'
          }}
          className="mobile-hamburger-btn"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
            {titleMap[activeView] || 'Overview'}
          </h2>
        </div>
      </div>

      {/* Contextual Zone Selector & Time Sync */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Zone Selector Pill */}
        {processedLocations && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(15, 23, 42, 0.8)', padding: '6px 12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <MapPin size={14} color="#06B6D4" />
            <select
              value={selectedZone?.id || ''}
              onChange={(e) => {
                const found = processedLocations.find(l => l.id === e.target.value);
                if (found && setSelectedZone) setSelectedZone(found);
              }}
              style={{
                background: 'transparent',
                color: '#fff',
                border: 'none',
                outline: 'none',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {processedLocations.map(loc => (
                <option key={loc.id} value={loc.id} style={{ background: '#0F172A', color: '#fff' }}>
                  {loc.zone}: {loc.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Live Sync Clock */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#94A3B8', fontWeight: 600 }} className="desktop-only-info">
          <Clock size={14} color="#38BDF8" />
          <span>{timeStr}</span>
        </div>

        {/* Export Report CTA */}
        <button 
          className="btn-secondary"
          onClick={onExportReport}
          style={{ fontSize: '0.78rem', padding: '7px 12px' }}
        >
          <Download size={13} /> Export Report
        </button>
      </div>
    </header>
  );
}
