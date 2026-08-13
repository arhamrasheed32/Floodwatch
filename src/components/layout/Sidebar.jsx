import React from 'react';
import {
  LayoutDashboard, Map, BarChart2, Bell, ShieldCheck,
  Radio, Settings, Lock, Waves, X, Cloud
} from 'lucide-react';

const NAV = [
  { id: 'overview',   label: 'Overview',    icon: LayoutDashboard },
  { id: 'map',        label: 'Live Map',    icon: Map },
  { id: 'analytics',  label: 'Analytics',   icon: BarChart2 },
  { id: 'alerts',     label: 'Alerts',      icon: Bell,        dot: 'red' },
  { id: 'risk',       label: 'Risk',         icon: ShieldCheck },
  { id: 'locations',  label: 'Locations',   icon: Radio },
  { id: 'system',     label: 'System',      icon: Settings,    dot: 'green' },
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
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'rgba(34, 211, 238, 0.1)',
              border: '1px solid rgba(34, 211, 238, 0.2)',
              borderRadius: '7px',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Waves size={15} color="#22d3ee" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#ededed', letterSpacing: '-0.02em' }}>
                FloodWatch
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontWeight: 500 }}>
                Flood Intelligence
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="hamburger"
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '8px', overflow: 'auto' }}>
          {NAV.map(({ id, label, icon: Icon, dot }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                onClick={() => { setActiveView(id); setIsMobileOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  width: '100%', padding: '7px 10px', borderRadius: '7px',
                  border: 'none', marginBottom: '1px',
                  background: active ? 'rgba(255,255,255,0.07)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font)', fontSize: '13px',
                  fontWeight: active ? 500 : 400,
                  cursor: 'pointer', transition: 'all 0.1s ease', textAlign: 'left'
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text-primary)'; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; } }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <Icon size={15} strokeWidth={active ? 2 : 1.75} color={active ? 'var(--text-primary)' : 'var(--text-tertiary)'} />
                  <span>{label}</span>
                </div>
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
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: '10px', borderTop: '1px solid var(--border)' }}>
          {/* Supabase status */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 10px', borderRadius: '7px',
            background: 'var(--bg-overlay)', marginBottom: '6px'
          }}>
            <Cloud size={13} color="var(--text-tertiary)" />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', flex: 1 }}>Supabase</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'block' }} />
              <span style={{ fontSize: '11px', color: 'var(--green)', fontWeight: 600 }}>Live</span>
            </div>
          </div>

          {/* Auth button */}
          <button
            onClick={onOpenAuth}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              width: '100%', padding: '8px 10px', borderRadius: '7px',
              border: '1px solid var(--border)', background: 'transparent',
              color: 'var(--text-secondary)', fontFamily: 'var(--font)',
              fontSize: '12px', fontWeight: 400, cursor: 'pointer',
              transition: 'all 0.1s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >
            <Lock size={13} strokeWidth={1.75} />
            <span>{isAuthUser ? 'Signed in as Admin' : 'Sign in'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
