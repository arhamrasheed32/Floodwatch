import React from 'react';
import { AlertOctagon, Bell, BellOff, Volume2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AlertsPanel({ stations, isSirenMuted, setIsSirenMuted }) {
  // Extract critical & warning alert stations
  const alertStations = stations.filter(s => s.status === 'critical' || s.status === 'warning');

  return (
    <div className="glass-panel" style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header & Siren Control */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertOctagon size={20} color="#EF4444" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
            Live Emergency Siren & Threshold Alerts
          </h3>
        </div>

        <button 
          className="btn-secondary" 
          onClick={() => setIsSirenMuted(!isSirenMuted)}
          style={{ fontSize: '0.78rem', padding: '6px 12px' }}
        >
          {isSirenMuted ? <BellOff size={14} color="#F87171" /> : <Volume2 size={14} color="#34D399" />}
          {isSirenMuted ? 'Muted' : 'Siren Audio ON'}
        </button>
      </div>

      {/* Alert Stream Feed */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '4px' }}>
        {alertStations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <CheckCircle2 size={36} color="#10B981" style={{ marginBottom: '8px' }} />
            <h4 style={{ color: '#fff', fontSize: '1rem' }}>All Channels Clear</h4>
            <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>No active flood warning or critical thresholds breached.</p>
          </div>
        ) : (
          alertStations.map(st => (
            <div 
              key={st.id} 
              className="glass-card" 
              style={{ 
                borderColor: st.status === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(245, 158, 11, 0.4)',
                background: st.status === 'critical' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(245, 158, 11, 0.08)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span className={`badge badge-${st.status}`}>
                  {st.status.toUpperCase()} SIREN
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  Just Now (Stream)
                </span>
              </div>

              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                {st.name} ({st.id})
              </h4>

              <p style={{ fontSize: '0.8rem', color: '#e2e8f0', marginBottom: '8px' }}>
                Water level breached limit at <strong>{st.waterLevel.toFixed(2)}m</strong> (Safe Limit: {st.maxSafeLevel}m). 
                Precipitation stream: {st.rainfallRate} mm/hr.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  className="btn-danger" 
                  onClick={() => alert(`Dispatched Emergency Barrier Team to ${st.name}`)}
                  style={{ fontSize: '0.75rem', padding: '5px 10px' }}
                >
                  <ShieldCheck size={12} /> Dispatch Emergency Squad
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
