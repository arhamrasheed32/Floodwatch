import React from 'react';
import { AlertOctagon, BellRing, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function AlertsSection({ alerts }) {
  return (
    <div className="glass-panel" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BellRing size={20} color="#EF4444" />
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
            AUTOMATED FLOOD ALERTS STREAM
          </h3>
        </div>
        <span className="badge badge-critical" style={{ fontSize: '0.75rem' }}>
          {alerts.length} ACTIVE ALERTS
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
        {alerts.length === 0 ? (
          <div style={{ padding: '30px', textAlign: 'center', color: '#94A3B8' }}>
            <CheckCircle2 size={32} color="#10B981" style={{ marginBottom: '6px' }} />
            <p>All zones within safe parameters.</p>
          </div>
        ) : (
          alerts.map(alt => {
            let borderColor = 'rgba(239, 68, 68, 0.4)';
            let bgColor = 'rgba(239, 68, 68, 0.08)';
            let badgeClass = 'badge-critical';

            if (alt.severity === 'WARNING') {
              borderColor = 'rgba(245, 158, 11, 0.4)';
              bgColor = 'rgba(245, 158, 11, 0.08)';
              badgeClass = 'badge-warning';
            } else if (alt.severity === 'WATCH') {
              borderColor = 'rgba(234, 179, 8, 0.4)';
              bgColor = 'rgba(234, 179, 8, 0.08)';
              badgeClass = 'badge-safe';
            }

            return (
              <div 
                key={alt.id} 
                className="glass-card"
                style={{ borderColor, background: bgColor, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span className={`badge ${badgeClass}`}>{alt.severity}</span>
                    <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{alt.triggeredAt}</span>
                  </div>

                  <h4 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
                    {alt.title}
                  </h4>

                  <p style={{ fontSize: '0.82rem', color: '#cbd5e1', marginBottom: '12px' }}>
                    {alt.message}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Zone: {alt.locationName}</span>
                  <span style={{ fontSize: '0.75rem', color: '#06B6D4', fontWeight: 700 }}>Supabase Trigger ✓</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
