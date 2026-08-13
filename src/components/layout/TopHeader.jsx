import React, { useState, useEffect } from 'react';
import { Menu, Download, ChevronDown, Sun, Moon } from 'lucide-react';

const TITLES = {
  overview:   'Overview',
  map:        'Live Map',
  analytics:  'Analytics',
  alerts:     'Alerts',
  risk:       'Risk',
  locations:  'Locations',
  system:     'System',
};

export default function TopHeader({ activeView, setIsMobileOpen, onExportReport, selectedZone, setSelectedZone, processedLocations, theme, toggleTheme }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header style={{
      height: 'var(--header-h)',
      background: 'rgba(10,10,10,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky', top: 0, zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px', gap: '12px'
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          className="hamburger btn btn-default btn-sm"
          style={{ display: 'none' }}
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu size={15} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
            {TITLES[activeView] || 'Overview'}
          </span>
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* Zone selector */}
        {processedLocations && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '5px 10px', borderRadius: '7px',
            border: '1px solid var(--border)', background: 'var(--bg-surface)',
            cursor: 'pointer'
          }}>
            <select
              value={selectedZone?.id || ''}
              onChange={e => {
                const found = processedLocations.find(l => l.id === e.target.value);
                if (found && setSelectedZone) setSelectedZone(found);
              }}
              style={{
                background: 'transparent', color: 'var(--text-primary)',
                border: 'none', outline: 'none',
                fontFamily: 'var(--font)', fontSize: '12px',
                fontWeight: 500, cursor: 'pointer', paddingRight: '4px'
              }}
            >
              {processedLocations.map(loc => (
                <option key={loc.id} value={loc.id} style={{ background: '#161616', color: '#ededed' }}>
                  {loc.zone} — {loc.name.split('—')[1]?.trim() || loc.name}
                </option>
              ))}
            </select>
            <ChevronDown size={12} color="var(--text-tertiary)" />
          </div>
        )}

        {/* Time */}
        <span className="desktop-only" style={{ fontSize: '12px', color: 'var(--text-tertiary)', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.01em' }}>
          {time}
        </span>

        {/* Theme toggle */}
        <button
          className="btn btn-default btn-sm"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{ padding: '5px 8px' }}
        >
          {theme === 'dark'
            ? <Sun size={14} color="var(--text-secondary)" />
            : <Moon size={14} color="var(--text-secondary)" />
          }
        </button>

        {/* Export */}
        <button className="btn btn-default btn-sm" onClick={onExportReport}>
          <Download size={13} />
          Export
        </button>
      </div>
    </header>
  );
}
