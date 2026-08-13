import React, { useState } from 'react';
import { Waves, Database, Lock, Sliders, Download, ShieldCheck, Cpu } from 'lucide-react';

export default function Navbar({ onOpenAuth, onOpenWeights, onExportReport, isAuthUser }) {
  return (
    <header style={{
      background: 'rgba(15, 23, 42, 0.95)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '16px 28px',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      marginBottom: '24px'
    }}>
      <div style={{ maxWidth: '1600px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand & System Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)',
            padding: '10px 14px',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.35)'
          }}>
            <Waves size={24} color="#fff" />
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
              FLOODWATCH
            </span>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#38BDF8', letterSpacing: '0.05em' }}>
                CLOUD FLOOD ANALYTICS & DECISION SUPPORT
              </span>
              <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '0.7rem' }}>
                ● SUPABASE ACTIVE
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '2px' }}>
              PostgreSQL • REST API • Edge Functions • IAM Security
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          {/* Risk Formula Weights Drawer Toggle */}
          <button 
            className="btn-secondary" 
            onClick={onOpenWeights}
            style={{ fontSize: '0.82rem', padding: '8px 14px', borderColor: 'rgba(6, 182, 212, 0.4)', color: '#38BDF8' }}
          >
            <Sliders size={14} /> Risk Engine Weights
          </button>

          {/* Export Report */}
          <button 
            className="btn-secondary" 
            onClick={onExportReport}
            style={{ fontSize: '0.82rem', padding: '8px 14px' }}
          >
            <Download size={14} /> Export Report (CSV)
          </button>

          {/* Supabase Auth Login */}
          <button 
            className={isAuthUser ? 'btn-primary' : 'btn-secondary'}
            onClick={onOpenAuth}
            style={{ fontSize: '0.82rem', padding: '8px 14px' }}
          >
            {isAuthUser ? <ShieldCheck size={14} /> : <Lock size={14} />}
            {isAuthUser ? 'Admin Session Active' : 'Supabase Auth Login'}
          </button>

        </div>

      </div>
    </header>
  );
}
