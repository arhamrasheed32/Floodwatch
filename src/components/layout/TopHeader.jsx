import React, { useState, useEffect } from 'react';
import { Menu, Download, Sun, Moon, Bell, Globe } from 'lucide-react';
import NotificationCenterPopover from '../NotificationCenterPopover';

const TITLES = {
  welcome:    'About FloodWatch',
  overview:   'Overview',
  map:        'Live Map',
  analytics:  'Analytics',
  alerts:     'Alerts',
  risk:       'Risk',
  locations:  'Locations',
  system:     'System',
};

export default function TopHeader({ 
  activeView, 
  setIsMobileOpen, 
  onExportReport, 
  processedLocations, 
  theme, 
  toggleTheme,
  notifications = [],
  unreadCount = 0,
  onMarkAllAsRead,
  onClearAll,
  onMarkAsRead,
  notificationSettings = {},
  onUpdateNotificationSettings,
  onTestNotification,
  onNavigate,
  selectedBasinKey = 'indus',
  onSelectBasin,
  isLoadingBasin = false
}) {
  const [time, setTime] = useState('');
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const hasCriticalAlerts = processedLocations?.some((loc) => loc.risk?.status === 'CRITICAL');

  return (
    <header 
      className={hasCriticalAlerts ? 'header-critical-glow' : ''}
      style={{
        height: 'var(--header-h)',
        background: 'var(--bg-subtle)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', gap: '12px',
        transition: 'all 0.3s ease'
      }}
    >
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
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
        
        {/* Real-World River Basin Switcher Dropdown */}
        {onSelectBasin && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '3px 8px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-overlay)',
            border: '1px solid var(--border)',
            marginRight: '4px'
          }}>
            <Globe size={13} color="var(--accent)" />
            <select
              value={selectedBasinKey}
              onChange={(e) => onSelectBasin(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '12px',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              <option value="indus" style={{ background: '#0f172a', color: '#fff' }}>🌊 Indus Basin (South Asia / PK)</option>
              <option value="ganges" style={{ background: '#0f172a', color: '#fff' }}>🌊 Ganges & Yamuna (India)</option>
              <option value="texas" style={{ background: '#0f172a', color: '#fff' }}>🌊 Texas Gulf Coast (USA)</option>
              <option value="thames" style={{ background: '#0f172a', color: '#fff' }}>🌊 Thames & Severn (UK)</option>
            </select>
            {isLoadingBasin ? (
              <span style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 700 }}>
                SYNCING...
              </span>
            ) : (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '10px',
                fontWeight: 700,
                color: '#34d399',
                padding: '2px 6px',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}>
                ● LIVE API
              </span>
            )}
          </div>
        )}

        {/* Notification Bell */}
        <button
          className="btn btn-default btn-sm"
          onClick={() => setIsPopoverOpen(!isPopoverOpen)}
          title="Notifications"
          style={{ padding: '5px 9px', position: 'relative' }}
        >
          <Bell size={14} color={unreadCount > 0 ? 'var(--accent)' : 'var(--text-secondary)'} />
          {unreadCount > 0 && (
            <span
              className="pulse-dot"
              style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: 'var(--red)',
                border: '1.5px solid var(--bg-surface)'
              }}
            />
          )}
        </button>

        {/* Notification Popover Dropdown */}
        <NotificationCenterPopover
          isOpen={isPopoverOpen}
          onClose={() => setIsPopoverOpen(false)}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAllAsRead={onMarkAllAsRead}
          onClearAll={onClearAll}
          onMarkAsRead={onMarkAsRead}
          settings={notificationSettings}
          onUpdateSettings={onUpdateNotificationSettings}
          onTestNotification={onTestNotification}
          onNavigate={onNavigate}
        />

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

        {/* Export SITREP Button */}
        <button 
          id="btn-export-sitrep"
          className="btn btn-default btn-sm" 
          onClick={onExportReport}
          title="Open Disaster Situation Report (SITREP) Briefing"
          style={{ gap: '6px', fontWeight: 600, padding: '5px 12px' }}
        >
          <Download size={13} />
          <span>SITREP Report</span>
        </button>
      </div>
    </header>
  );
}


