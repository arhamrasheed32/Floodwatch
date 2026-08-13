import React from 'react';
import { 
  Activity, MapPin, BarChart3, AlertOctagon, Sliders, Database, 
  Settings, Lock, ShieldCheck, Waves, Menu, X, ChevronRight 
} from 'lucide-react';

export default function Sidebar({ 
  activeView, 
  setActiveView, 
  isMobileOpen, 
  setIsMobileOpen,
  isAuthUser,
  onOpenAuth
}) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity, badge: null },
    { id: 'map', label: 'Live Map', icon: MapPin, badge: null },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, badge: null },
    { id: 'alerts', label: 'Alert Center', icon: AlertOctagon, badge: 'CRITICAL' },
    { id: 'risk', label: 'Risk Intelligence', icon: Sliders, badge: null },
    { id: 'locations', label: 'Locations', icon: Database, badge: null },
    { id: 'system', label: 'System & Cloud', icon: Settings, badge: 'ONLINE' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 1400
          }}
        />
      )}

      {/* Main Persistent Sidebar */}
      <aside style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        width: '260px',
        background: '#090D16',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        zIndex: 1500,
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isMobileOpen ? 'translateX(0)' : 'translateX(0)', // Default visible on desktop
      }} className="sidebar-container">
        
        <div>
          {/* Brand Header */}
          <div style={{ padding: '20px 22px', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  background: 'linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)',
                  padding: '8px',
                  borderRadius: '10px',
                  display: 'flex'
                }}>
                  <Waves size={20} color="#fff" />
                </div>
                <div>
                  <h1 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', margin: 0 }}>
                    FLOODWATCH
                  </h1>
                  <span style={{ fontSize: '0.68rem', color: '#38BDF8', fontWeight: 700, letterSpacing: '0.05em' }}>
                    DECISION SUPPORT PLATFORM
                  </span>
                </div>
              </div>

              {/* Close Mobile */}
              <button 
                className="mobile-only-btn"
                onClick={() => setIsMobileOpen(false)}
                style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'none' }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Navigation Menu Links */}
          <nav style={{ padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navItems.map(item => {
              const IconComp = item.icon;
              const isActive = activeView === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    setIsMobileOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: 'none',
                    background: isActive ? 'rgba(6, 182, 212, 0.12)' : 'transparent',
                    color: isActive ? '#06B6D4' : '#94A3B8',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.color = '#F8FAFC';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#94A3B8';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <IconComp size={18} color={isActive ? '#06B6D4' : '#64748B'} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span style={{
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: item.badge === 'CRITICAL' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: item.badge === 'CRITICAL' ? '#F87171' : '#34D399',
                      border: `1px solid ${item.badge === 'CRITICAL' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)'}`
                    }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer System Status & Auth */}
        <div style={{ padding: '16px 14px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
          {/* Supabase Status Pill */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '10px',
            padding: '10px 12px',
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }}></span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#E2E8F0' }}>Supabase Cloud</span>
            </div>
            <span style={{ fontSize: '0.68rem', color: '#34D399', fontWeight: 600 }}>ONLINE</span>
          </div>

          {/* User Profile / Auth Button */}
          <button 
            onClick={onOpenAuth}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              background: 'rgba(255, 255, 255, 0.03)',
              color: '#F8FAFC',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {isAuthUser ? <ShieldCheck size={16} color="#34D399" /> : <Lock size={16} color="#94A3B8" />}
              <span>{isAuthUser ? 'Emergency Admin' : 'Admin Auth'}</span>
            </div>
            <ChevronRight size={14} color="#64748B" />
          </button>
        </div>

      </aside>
    </>
  );
}
