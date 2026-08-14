import React from 'react';
import { LayoutDashboard, Map, BarChart2, Bell, ShieldCheck, Radio, Settings } from 'lucide-react';

const ITEMS = [
  { id: 'overview',  label: 'Overview', icon: LayoutDashboard },
  { id: 'map',       label: 'Map',      icon: Map },
  { id: 'analytics', label: 'Analytics',icon: BarChart2 },
  { id: 'alerts',    label: 'Alerts',   icon: Bell },
  { id: 'risk',      label: 'Risk',     icon: ShieldCheck },
  { id: 'system',    label: 'System',   icon: Settings },
];

export default function MobileBottomNav({ activeView, setActiveView }) {
  return (
    <nav className="mobile-bottom-nav">
      {ITEMS.map(({ id, label, icon: Icon }) => {
        const active = activeView === id;
        return (
          <button
            key={id}
            onClick={() => setActiveView(id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justify: 'center',
              gap: '3px',
              flex: 1,
              height: '100%',
              background: 'transparent',
              border: 'none',
              color: active ? 'var(--accent)' : 'var(--text-tertiary)',
              cursor: 'pointer',
              fontSize: '10px',
              fontWeight: active ? 600 : 400,
              fontFamily: 'var(--font)',
              transition: 'color 0.15s ease',
            }}
          >
            <Icon size={18} strokeWidth={active ? 2.2 : 1.75} color={active ? 'var(--accent)' : 'var(--text-tertiary)'} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
