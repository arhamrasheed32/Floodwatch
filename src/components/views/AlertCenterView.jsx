import React, { useState } from 'react';
import { Bell, CheckCircle, MapPin, Eye, Volume2, VolumeX, Send } from 'lucide-react';
import { getNotificationPermission, requestNotificationPermission } from '../../services/notificationService';

const SEV_COLOR = {
  CRITICAL: 'var(--red)',
  WARNING:  'var(--amber)',
  WATCH:    '#f97316',
  SAFE:     'var(--green)',
};

const TABS = ['All', 'Critical', 'Warning', 'Watch', 'Resolved'];

export default function AlertCenterView({ 
  alerts, 
  onNavigate,
  notificationSettings = {},
  onUpdateNotificationSettings,
  onTestNotification
}) {
  const [tab, setTab] = useState('All');
  const [acked, setAcked] = useState(new Set());
  const permStatus = getNotificationPermission();

  const filtered = alerts.filter(a => {
    if (tab === 'Resolved') return acked.has(a.id);
    if (tab === 'All') return true;
    return a.severity === tab.toUpperCase() && !acked.has(a.id);
  });

  const counts = {
    Critical: alerts.filter(a => a.severity === 'CRITICAL' && !acked.has(a.id)).length,
    Warning:  alerts.filter(a => a.severity === 'WARNING'  && !acked.has(a.id)).length,
    Watch:    alerts.filter(a => a.severity === 'WATCH'    && !acked.has(a.id)).length,
    Resolved: acked.size,
    All: alerts.length,
  };

  const handleRequestPerm = async () => {
    const res = await requestNotificationPermission();
    if (res === 'granted' && onUpdateNotificationSettings) {
      onUpdateNotificationSettings({ ...notificationSettings, browserEnabled: true });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Header + tabs */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>
              Alert center
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
              Automated threshold dispatches from Supabase edge triggers
            </div>
          </div>

          {/* Quick Notification Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {permStatus !== 'granted' && (
              <button className="btn btn-sm" onClick={handleRequestPerm} style={{ background: '#22d3ee', color: '#000', fontWeight: 600, fontSize: '11px' }}>
                Enable Desktop Alerts
              </button>
            )}

            {onUpdateNotificationSettings && (
              <button 
                className="btn btn-default btn-sm"
                onClick={() => onUpdateNotificationSettings({ ...notificationSettings, audioEnabled: !notificationSettings.audioEnabled })}
                title="Toggle Emergency Siren Audio"
              >
                {notificationSettings.audioEnabled ? <Volume2 size={13} color="var(--green)" /> : <VolumeX size={13} color="var(--text-tertiary)" />}
                {notificationSettings.audioEnabled ? 'Siren Audio ON' : 'Audio Muted'}
              </button>
            )}

            {onTestNotification && (
              <button className="btn btn-primary btn-sm" onClick={onTestNotification} style={{ gap: '4px', fontSize: '11px' }}>
                <Send size={12} /> Send Test Alert
              </button>
            )}
          </div>
        </div>

        {/* Tab strip */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--border)' }}>
          {TABS.map(t => {
            const active = tab === t;
            const count = counts[t];
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: '10px 18px', border: 'none', background: 'transparent', cursor: 'pointer',
                  fontFamily: 'var(--font)', fontSize: '13px', fontWeight: active ? 600 : 400,
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  borderBottom: active ? '2px solid var(--text-primary)' : '2px solid transparent',
                  marginBottom: '-1px', transition: 'all 0.1s ease', display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                {t}
                {count > 0 && (
                  <span style={{
                    background: t === 'Critical' ? 'var(--red-dim)' : t === 'Resolved' ? 'var(--green-dim)' : 'var(--bg-overlay)',
                    color: t === 'Critical' ? 'var(--red)' : t === 'Resolved' ? 'var(--green)' : 'var(--text-secondary)',
                    fontSize: '11px', fontWeight: 600, padding: '1px 6px', borderRadius: '99px'
                  }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Alert list */}
        <div>
          {filtered.length === 0 ? (
            <div style={{ padding: '48px 20px', textAlign: 'center' }}>
              <CheckCircle size={28} color="var(--green)" style={{ marginBottom: '10px' }} />
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
                No alerts in this view
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                All channels operating within normal limits
              </div>
            </div>
          ) : filtered.map((a, i) => {
            const isAcked = acked.has(a.id);
            const color = isAcked ? 'var(--green)' : SEV_COLOR[a.severity] || 'var(--text-tertiary)';

            return (
              <div
                key={a.id}
                style={{
                  display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                  padding: '16px 20px', gap: '16px',
                  borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                  borderLeft: `3px solid ${color}`,
                  transition: 'background 0.1s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(128,128,128,0.03)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {isAcked ? 'Resolved' : a.severity}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{a.triggeredAt}</span>
                    {a.locationName && (
                      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>· {a.locationName}</span>
                    )}
                  </div>

                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '3px' }}>
                    {a.title.replace(/[^\w\s—\-.,!]/g, '').trim()}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {a.message}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexShrink: 0, alignItems: 'center', marginTop: '2px' }}>
                  <button className="btn btn-default btn-sm" onClick={() => onNavigate('map')} style={{ gap: '4px' }}>
                    <MapPin size={12} /> Map
                  </button>
                  {!isAcked && (
                    <button
                      className="btn btn-sm"
                      onClick={() => setAcked(p => new Set([...p, a.id]))}
                      style={{
                        background: 'var(--green-dim)', color: 'var(--green)',
                        border: '1px solid rgba(21,128,61,0.2)', gap: '4px'
                      }}
                    >
                      <CheckCircle size={12} /> Acknowledge
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
