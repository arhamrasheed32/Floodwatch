import React from 'react';
import { AlertOctagon, BellRing, Info, X, MapPin } from 'lucide-react';

const SEVERITY_CONFIG = {
  CRITICAL: {
    borderColor: 'var(--red)',
    bg: 'rgba(239, 68, 68, 0.12)',
    badgeBg: 'var(--red-dim)',
    badgeColor: 'var(--red)',
    icon: AlertOctagon,
  },
  WARNING: {
    borderColor: 'var(--amber)',
    bg: 'rgba(245, 158, 11, 0.12)',
    badgeBg: 'rgba(245, 158, 11, 0.15)',
    badgeColor: 'var(--amber)',
    icon: BellRing,
  },
  WATCH: {
    borderColor: '#f97316',
    bg: 'rgba(249, 115, 22, 0.12)',
    badgeBg: 'rgba(249, 115, 22, 0.15)',
    badgeColor: '#f97316',
    icon: Info,
  },
};

export default function NotificationToast({ toasts = [], onDismiss, onNavigate }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '380px',
        width: 'calc(100vw - 40px)',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => {
        const config = SEVERITY_CONFIG[toast.severity] || SEVERITY_CONFIG.WATCH;
        const Icon = config.icon;

        return (
          <div
            key={toast.id}
            style={{
              pointerEvents: 'auto',
              background: 'rgba(18, 18, 18, 0.95)',
              backdropFilter: 'blur(16px)',
              border: `1px solid ${config.borderColor}`,
              borderLeft: `4px solid ${config.borderColor}`,
              borderRadius: '10px',
              padding: '14px 16px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
              color: 'var(--text-primary)',
              animation: 'slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Icon size={16} color={config.badgeColor} />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: config.badgeBg,
                    color: config.badgeColor,
                  }}
                >
                  {toast.severity}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
                  {toast.timestamp || 'Just now'}
                </span>
              </div>

              <button
                onClick={() => onDismiss(toast.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-tertiary)',
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '4px',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-tertiary)')}
              >
                <X size={15} />
              </button>
            </div>

            {/* Content */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>
                {toast.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {toast.message}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', marginTop: '2px' }}>
              {onNavigate && (
                <button
                  className="btn btn-default btn-sm"
                  onClick={() => {
                    onNavigate('map');
                    onDismiss(toast.id);
                  }}
                  style={{ fontSize: '11px', padding: '4px 8px', gap: '4px' }}
                >
                  <MapPin size={12} /> View Map
                </button>
              )}
              <button
                className="btn btn-sm"
                onClick={() => onDismiss(toast.id)}
                style={{
                  fontSize: '11px',
                  padding: '4px 10px',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border)',
                }}
              >
                Dismiss
              </button>
            </div>
          </div>
        );
      })}

      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
