import React from 'react';
import { ShieldAlert, Activity, CloudRain, Zap, RefreshCw, AlertTriangle, FileText } from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  simulationMode, 
  setSimulationMode, 
  isAutoSync, 
  setIsAutoSync,
  criticalCount,
  onExportReport 
}) {
  return (
    <header className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Branding & Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
            padding: '12px',
            borderRadius: '16px',
            display: 'flex',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)'
          }}>
            <ShieldAlert size={28} color="#fff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>AQUA-ALERT</h1>
              <span className="badge badge-safe" style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#22D3EE', borderColor: 'rgba(6, 182, 212, 0.3)' }}>
                CLOUD ANALYTICS v2.4
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Real-Time IoT Telemetry & Early Warning Flood Monitoring System
            </p>
          </div>
        </div>

        {/* Global Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(15, 23, 42, 0.6)', padding: '6px', borderRadius: '14px', border: '1px solid var(--border-glass)' }}>
          <button 
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <Activity size={16} /> Overview
          </button>
          <button 
            className={`nav-tab ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            <Zap size={16} /> Live Flood Map
          </button>
          <button 
            className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <CloudRain size={16} /> Cloud Analytics
          </button>
          <button 
            className={`nav-tab ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <AlertTriangle size={16} /> Citizen Reports
          </button>
        </nav>

        {/* Quick Actions & Live Stream Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {criticalCount > 0 && (
            <div className="badge badge-critical" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
              <AlertTriangle size={14} /> {criticalCount} CRITICAL SIREN ALERTS
            </div>
          )}

          <button 
            className={`btn-secondary ${isAutoSync ? 'active' : ''}`}
            onClick={() => setIsAutoSync(!isAutoSync)}
            title="Toggle Real-Time Telemetry Polling"
            style={{ fontSize: '0.82rem', padding: '8px 14px' }}
          >
            <RefreshCw size={14} className={isAutoSync ? 'spin-icon' : ''} />
            {isAutoSync ? 'LIVE SYNC ON' : 'SYNC PAUSED'}
          </button>

          <button 
            className="btn-primary"
            onClick={onExportReport}
            style={{ fontSize: '0.82rem', padding: '8px 16px' }}
          >
            <FileText size={14} /> Briefing PDF/CSV
          </button>
        </div>

      </div>
    </header>
  );
}
