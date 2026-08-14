import React, { useRef, useEffect } from 'react';
import { Bell, BellOff, Volume2, VolumeX, CheckCircle, Trash2, Send, ShieldAlert, ChevronRight, X } from 'lucide-react';
import { 
  getNotificationPermission, 
  requestNotificationPermission 
} from '../services/notificationService';

export default function NotificationCenterPopover({
  isOpen,
  onClose,
  notifications = [],
  unreadCount = 0,
  onMarkAllAsRead,
  onClearAll,
  onMarkAsRead,
  settings,
  onUpdateSettings,
  onTestNotification,
  onNavigate,
}) {
  const popoverRef = useRef(null);
  const permissionStatus = getNotificationPermission();

  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleEnableBrowserNotifications = async () => {
    const res = await requestNotificationPermission();
    if (res === 'granted') {
      onUpdateSettings({ ...settings, browserEnabled: true });
    }
  };

  return (
    <div
      ref={popoverRef}
      style={{
        position: 'absolute',
        top: 'calc(var(--header-h) - 4px)',
        right: '20px',
        width: '380px',
        maxWidth: 'calc(100vw - 32px)',
        background: 'rgba(18, 18, 18, 0.96)',
        backdropFilter: 'blur(16px)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '82vh',
        overflow: 'hidden',
        animation: 'popoverFadeIn 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Popover Header */}
      <div
        style={{
          padding: '14px 16px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={16} color="var(--accent)" />
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
            Notifications
          </span>
          {unreadCount > 0 && (
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                padding: '1px 6px',
                borderRadius: '99px',
                background: 'var(--red-dim)',
                color: 'var(--red)',
              }}
            >
              {unreadCount} new
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {notifications.length > 0 && (
            <>
              <button
                className="btn btn-default btn-sm"
                onClick={onMarkAllAsRead}
                title="Mark all as read"
                style={{ padding: '4px 8px', fontSize: '11px' }}
              >
                <CheckCircle size={12} /> Read
              </button>
              <button
                className="btn btn-default btn-sm"
                onClick={onClearAll}
                title="Clear notifications"
                style={{ padding: '4px 8px', fontSize: '11px' }}
              >
                <Trash2 size={12} />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Permission & Settings Bar */}
      <div
        style={{
          padding: '10px 14px',
          background: 'var(--bg-overlay)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* Permission Request Prompt if not granted */}
        {permissionStatus !== 'granted' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justify: 'space-between',
              padding: '8px 10px',
              background: 'rgba(34, 211, 238, 0.08)',
              border: '1px solid rgba(34, 211, 238, 0.2)',
              borderRadius: '7px',
              fontSize: '11px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>
              Enable browser popups for emergency flood alerts
            </span>
            <button
              className="btn btn-sm"
              onClick={handleEnableBrowserNotifications}
              style={{
                background: '#22d3ee',
                color: '#000',
                fontWeight: 600,
                fontSize: '11px',
                padding: '3px 8px',
                border: 'none',
              }}
            >
              Allow
            </button>
          </div>
        )}

        {/* Quick Toggles & Volume Slider */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => onUpdateSettings({ ...settings, audioEnabled: !settings.audioEnabled })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'transparent',
                  border: 'none',
                  color: settings.audioEnabled ? 'var(--green)' : 'var(--text-tertiary)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 500,
                }}
                title="Toggle audio siren chime"
              >
                {settings.audioEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                <span>{settings.audioEnabled ? 'Audio Sound ON' : 'Audio Muted'}</span>
              </button>

              <button
                onClick={() => onUpdateSettings({ ...settings, browserEnabled: !settings.browserEnabled })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'transparent',
                  border: 'none',
                  color: settings.browserEnabled && permissionStatus === 'granted' ? 'var(--accent)' : 'var(--text-tertiary)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 500,
                }}
                title="Toggle browser popups"
              >
                {settings.browserEnabled ? <Bell size={13} /> : <BellOff size={13} />}
                <span>{settings.browserEnabled ? 'Popups ON' : 'Popups OFF'}</span>
              </button>
            </div>

            <button
              className="btn btn-default btn-sm"
              onClick={onTestNotification}
              style={{ padding: '3px 7px', fontSize: '11px', gap: '4px' }}
            >
              <Send size={11} /> Test
            </button>
          </div>

          {/* Volume Slider */}
          {settings.audioEnabled && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '2px 4px' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>Volume:</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.volume ?? 0.8}
                onChange={(e) => onUpdateSettings({ ...settings, volume: parseFloat(e.target.value) })}
                style={{ flex: 1, accentColor: 'var(--accent)', cursor: 'pointer', height: '4px' }}
              />
              <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums', width: '28px' }}>
                {Math.round((settings.volume ?? 0.8) * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0' }}>
        {notifications.length === 0 ? (
          <div style={{ padding: '32px 16px', textAlign: 'center' }}>
            <ShieldAlert size={26} color="var(--text-tertiary)" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '2px' }}>
              No notification alerts
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
              Real-time monitoring triggers will pop up here
            </div>
          </div>
        ) : (
          notifications.map((n) => {
            const isUnread = !n.read;
            const color = n.severity === 'CRITICAL' ? 'var(--red)' : n.severity === 'WARNING' ? 'var(--amber)' : '#f97316';

            return (
              <div
                key={n.id}
                onClick={() => {
                  if (isUnread && onMarkAsRead) onMarkAsRead(n.id);
                }}
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  background: isUnread ? 'rgba(255, 255, 255, 0.03)' : 'transparent',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                  cursor: 'pointer',
                  transition: 'background 0.12s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = isUnread ? 'rgba(255, 255, 255, 0.03)' : 'transparent')}
              >
                {/* Status Dot */}
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: color,
                    marginTop: '4px',
                    flexShrink: 0,
                    boxShadow: isUnread ? `0 0 8px ${color}` : 'none',
                  }}
                />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color, textTransform: 'uppercase' }}>
                      {n.severity}
                    </span>
                    <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>{n.triggeredAt}</span>
                  </div>

                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>
                    {n.title}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                    {n.message}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '10px 14px',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
          fontSize: '12px',
        }}
      >
        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
          Supabase Telemetry Stream
        </span>
        <button
          onClick={() => {
            if (onNavigate) onNavigate('alerts');
            onClose();
          }}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--accent)',
            fontSize: '11px',
            fontWeight: 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '3px',
          }}
        >
          View Alert Center <ChevronRight size={12} />
        </button>
      </div>

      <style>{`
        @keyframes popoverFadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
