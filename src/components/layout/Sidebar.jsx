import React from 'react';
import {
  LayoutDashboard, Map, BarChart2, Bell, ShieldCheck,
  Radio, Settings, Lock, Waves, X, Cloud, Sparkles
} from 'lucide-react';

const NAV = [
  { id: 'welcome',    label: 'About & Intro', icon: Sparkles },
  { id: 'overview',   label: 'Overview',      icon: LayoutDashboard },
  { id: 'map',        label: 'Live Map',      icon: Map },
  { id: 'analytics',  label: 'Analytics',     icon: BarChart2 },
  { id: 'alerts',     label: 'Alerts',        icon: Bell,        dot: 'red' },
  { id: 'risk',       label: 'Risk',          icon: ShieldCheck },
  { id: 'locations',  label: 'Locations',     icon: Radio },
  { id: 'system',     label: 'System',        icon: Settings,    dot: 'green' },
];

export default function Sidebar({ activeView, setActiveView, isMobileOpen, setIsMobileOpen, isAuthUser, onOpenAuth }) {
  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1400 }}
        />
      )}

      <aside className={`sidebar${isMobileOpen ? ' mobile-open' : ''}`}>
        {/* Logo */}
        <div 
          onClick={() => { setActiveView('welcome'); setIsMobileOpen(false); }}
          style={{ 
            padding: '16px', 
            borderBottom: '1px solid var(--border)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            cursor: 'pointer'
          }}
          title="Click to view About page"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src="/logo.jpg"
              alt="FloodWatch"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                objectFit: 'contain',
                background: '#ffffff',
                padding: '2px',
                border: '1px solid var(--border)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
            />
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
                FloodWatch
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 500, letterSpacing: '0.01em' }}>
                Flood Intelligence
              </div>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setIsMobileOpen(false); }}
            className="hamburger"
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '10px 8px', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {NAV.map(({ id, label, icon: Icon, dot }, index) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                onClick={() => { setActiveView(id); setIsMobileOpen(false); }}
                className={`sidebar-nav-btn ${active ? 'active' : ''}`}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-md)',
                  border: 'none',
                  background: active ? 'var(--accent-dim)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font)', fontSize: '13px',
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer', transition: 'all 0.15s ease', textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} strokeWidth={active ? 2.2 : 1.75} color={active ? 'var(--accent)' : 'var(--text-tertiary)'} />
                  <span style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{label}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <kbd style={{ fontSize: '9px', opacity: active ? 1 : 0.6 }}>{index + 1}</kbd>
                  {dot && (
                    <span
                      className={dot === 'red' ? 'pulse-dot' : ''}
                      style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: dot === 'red' ? 'var(--red)' : 'var(--green)',
                        flexShrink: 0
                      }}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
          {/* Supabase status */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 10px', borderRadius: 'var(--radius-md)',
            background: 'var(--bg-overlay)', marginBottom: '8px',
            border: '1px solid var(--border)'
          }}>
            <Cloud size={13} color="var(--text-tertiary)" />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', flex: 1, fontWeight: 500 }}>Supabase</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'block' }} />
              <span style={{ fontSize: '11px', color: 'var(--green)', fontWeight: 600 }}>Live</span>
            </div>
          </div>

          {/* Auth button */}
          <button
            onClick={onOpenAuth}
            className="btn btn-default"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-md)',
              fontSize: '12px', fontWeight: 500, cursor: 'pointer',
              justifyContent: 'flex-start'
            }}
          >
            <Lock size={13} strokeWidth={1.75} />
            <span>{isAuthUser ? 'Signed in as Admin' : 'Sign in'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
