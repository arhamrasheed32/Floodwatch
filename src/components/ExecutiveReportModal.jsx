import React from 'react';
import { Printer, Download, X, ShieldAlert, CheckCircle2, AlertTriangle, Database, MapPin, Building2 } from 'lucide-react';
import { INITIAL_SHELTERS } from '../services/analyticsEngine';

export default function ExecutiveReportModal({
  isOpen,
  onClose,
  processedLocations = [],
  alerts = [],
  selectedBasin = {},
  onExportCsv
}) {
  if (!isOpen) return null;

  const now = new Date();
  const dateFormatted = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const timeFormatted = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const reportId = `SITREP-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;

  const criticalLocations = processedLocations.filter(l => l.risk?.status === 'CRITICAL');
  const warningLocations = processedLocations.filter(l => l.risk?.status === 'WARNING');
  const safeLocations = processedLocations.filter(l => l.risk?.status === 'SAFE');
  
  const overallStatus = criticalLocations.length > 0
    ? 'CRITICAL THREAT (LEVEL 3)'
    : warningLocations.length > 0
      ? 'WARNING ADVISORY (LEVEL 2)'
      : 'NORMAL MONITORING (LEVEL 1)';

  const overallColor = criticalLocations.length > 0
    ? '#dc2626'
    : warningLocations.length > 0
      ? '#d97706'
      : '#16a34a';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="modal-backdrop" 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div 
        className="modal-content"
        style={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar (Hidden during print) */}
        <div 
          className="no-print"
          style={{
            padding: '16px 24px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-overlay)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
              📑 Disaster Situation Report (SITREP)
            </span>
            <span className="badge badge-watch" style={{ fontSize: '10px' }}>
              Official Briefing
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button 
              onClick={handlePrint}
              className="btn btn-primary btn-sm"
              style={{ gap: '6px', padding: '6px 14px', borderRadius: '999px' }}
            >
              <Printer size={14} /> Print / Save as PDF
            </button>
            <button 
              onClick={onExportCsv}
              className="btn btn-default btn-sm"
              style={{ gap: '6px', padding: '6px 14px', borderRadius: '999px' }}
            >
              <Download size={14} /> Download CSV
            </button>
            <button 
              onClick={onClose}
              className="btn btn-default btn-sm"
              style={{ padding: '6px 10px', borderRadius: '50%' }}
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Body */}
        <div 
          id="sitrep-printable"
          style={{
            padding: '32px 36px',
            overflowY: 'auto',
            color: 'var(--text-primary)',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
          }}
        >
          {/* Header Banner */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderBottom: '2px solid #0284c7',
            paddingBottom: '18px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img 
                src="/logo.jpg" 
                alt="FloodWatch" 
                style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'contain', background: '#fff', border: '1px solid rgba(0,0,0,0.1)' }} 
              />
              <div>
                <div style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                  FLOODWATCH EMERGENCY BRIEFING
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Cloud Flood Monitoring & Disaster Early Warning Platform
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--text-secondary)' }}>
              <div><strong>DOC ID:</strong> {reportId}</div>
              <div><strong>DATE:</strong> {dateFormatted}</div>
              <div><strong>TIME:</strong> {timeFormatted}</div>
              <div style={{ color: '#0284c7', fontWeight: 700 }}>LIVE CLOUD TELEMETRY</div>
            </div>
          </div>

          {/* Region & Classification Strip */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--bg-overlay)',
            border: '1px solid var(--border)',
            padding: '10px 16px',
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>
                MONITORED RIVER BASIN:
              </span>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {selectedBasin?.name || 'Indus River Basin'} ({selectedBasin?.country || 'South Asia'})
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>
                DISASTER THREAT LEVEL:
              </span>
              <div style={{ fontSize: '13px', fontWeight: 800, color: overallColor }}>
                {overallStatus}
              </div>
            </div>
          </div>

          {/* Executive Summary Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px',
            marginBottom: '24px'
          }}>
            <div style={{ padding: '12px', background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 600 }}>MONITORED STATIONS</div>
              <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--text-primary)' }}>{processedLocations.length} Nodes</div>
              <div style={{ fontSize: '10px', color: '#16a34a', marginTop: '2px' }}>● 100% Online</div>
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 600 }}>CRITICAL FLOOD ZONES</div>
              <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: criticalLocations.length > 0 ? '#dc2626' : '#16a34a' }}>
                {criticalLocations.length} Stations
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px' }}>Sirens Triggered</div>
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 600 }}>WARNING ADVISORIES</div>
              <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: warningLocations.length > 0 ? '#d97706' : 'var(--text-primary)' }}>
                {warningLocations.length} Stations
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px' }}>Approaching Crest</div>
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 600 }}>NOMINAL / SAFE</div>
              <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: '#16a34a' }}>
                {safeLocations.length} Stations
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px' }}>Normal Capacity</div>
            </div>
          </div>

          {/* Active Alerts & Emergency Orders */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px', color: 'var(--text-primary)' }}>
              1. Incident Directives & Emergency Orders
            </div>
            
            {alerts.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {alerts.map((alt, i) => (
                  <div 
                    key={i}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '6px',
                      background: alt.severity === 'CRITICAL' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                      borderLeft: `4px solid ${alt.severity === 'CRITICAL' ? '#dc2626' : '#d97706'}`,
                      border: '1px solid var(--border)',
                      borderLeftWidth: '4px'
                    }}
                  >
                    <div style={{ fontSize: '12px', fontWeight: 700, color: alt.severity === 'CRITICAL' ? '#dc2626' : '#d97706' }}>
                      {alt.title}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {alt.message}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ padding: '12px', background: 'var(--bg-overlay)', borderRadius: '6px', fontSize: '12px', color: '#16a34a' }}>
                ✓ No active critical emergency alerts. All river hydrographic telemetry remains within safe operational bounds.
              </div>
            )}
          </div>

          {/* Comprehensive River Gauge Telemetry Matrix */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px', color: 'var(--text-primary)' }}>
              2. Real-Time Hydrometric Sensor Matrix
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--bg-overlay)', borderBottom: '2px solid var(--border)' }}>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Zone / Station</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>River Corridor</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Water Level</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Critical Limit</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Discharge</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Rainfall</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Risk Score</th>
                  <th style={{ padding: '8px 10px', fontWeight: 700 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {processedLocations.map((loc, idx) => (
                  <tr key={loc.id || idx} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '8px 10px', fontWeight: 600 }}>{loc.name || `Station ${idx+1}`}</td>
                    <td style={{ padding: '8px 10px', color: 'var(--text-secondary)' }}>{loc.river || 'Main Channel'}</td>
                    <td style={{ padding: '8px 10px', fontWeight: 700 }}>
                      {Number(loc.currentReading?.water_level ?? loc.water_level ?? 0).toFixed(2)}m
                    </td>
                    <td style={{ padding: '8px 10px', color: 'var(--text-tertiary)' }}>
                      {Number(loc.critical_level ?? loc.criticalLevel ?? 0).toFixed(2)}m
                    </td>
                    <td style={{ padding: '8px 10px' }}>
                      {loc.currentReading?.river_flow ?? loc.flowRate ?? 0} m³/s
                    </td>
                    <td style={{ padding: '8px 10px' }}>
                      {loc.currentReading?.rainfall ?? loc.rainfallRate ?? 0} mm/hr
                    </td>
                    <td style={{ padding: '8px 10px', fontWeight: 700 }}>
                      {loc.risk?.riskScore ?? 0}/100
                    </td>
                    <td style={{ padding: '8px 10px' }}>
                      <span style={{
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 700,
                        background: loc.risk?.status === 'CRITICAL' ? 'rgba(239, 68, 68, 0.15)' : loc.risk?.status === 'WARNING' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(34, 197, 94, 0.15)',
                        color: loc.risk?.status === 'CRITICAL' ? '#dc2626' : loc.risk?.status === 'WARNING' ? '#d97706' : '#16a34a'
                      }}>
                        {loc.risk?.status || 'SAFE'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Emergency Shelter Logistics Readiness */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px', color: 'var(--text-primary)' }}>
              3. Evacuation Shelter Logistics & Capacity
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {INITIAL_SHELTERS.map((sh, idx) => (
                <div key={idx} style={{ padding: '10px 14px', background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700 }}>{sh.name}</span>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: sh.status === 'OPEN' ? '#16a34a' : '#d97706' }}>
                      ● {sh.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {sh.address} • Hotline: {sh.contact}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-primary)', marginTop: '4px' }}>
                    Available Beds: <strong>{sh.capacityTotal - sh.capacityOccupied}</strong> / {sh.capacityTotal}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Stamp & Signoff */}
          <div style={{
            borderTop: '2px dashed var(--border)',
            paddingTop: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: '11px',
            color: 'var(--text-secondary)'
          }}>
            <div>
              <div><strong>DATA SOURCES:</strong> Open-Meteo GloFAS / ECMWF, IoT Edge Ultrasonic Grid</div>
              <div><strong>ANALYTICS ENGINE:</strong> Deterministic Multi-Factor Risk Matrix ($\Delta h/\Delta t$)</div>
              <div><strong>CLOUD BACKEND:</strong> Supabase PostgreSQL Realtime WebSocket Ingestion</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ borderBottom: '1px solid var(--text-tertiary)', width: '180px', marginBottom: '4px' }}></div>
              <div><strong>Authorized Officer Sign-off</strong></div>
              <div>FloodWatch Civil Defense System</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
