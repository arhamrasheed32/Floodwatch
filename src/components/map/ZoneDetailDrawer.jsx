import React from 'react';
import { X, Droplet, CloudRain, Wind, TrendingUp, TrendingDown, Minus, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ZoneDetailDrawer({ zone, onClose, onNavigate }) {
  if (!zone) return null;

  const reading = zone.currentReading;
  const risk = zone.risk;

  let TrendIcon = Minus;
  if (risk.trend === 'RISING') TrendIcon = TrendingUp;
  else if (risk.trend === 'FALLING') TrendIcon = TrendingDown;

  return (
    <div style={{
      position: 'absolute',
      top: '16px',
      right: '16px',
      bottom: '16px',
      width: '360px',
      background: 'rgba(11, 15, 25, 0.95)',
      backdropFilter: 'blur(16px)',
      border: `1px solid ${risk.color}50`,
      borderRadius: '16px',
      zIndex: 1000,
      padding: '22px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
    }}>
      <div>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94A3B8', letterSpacing: '0.08em' }}>
              MONITORED ZONE DETAILED INSPECTION
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#fff', margin: 0 }}>
              {zone.zone.toUpperCase()}
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', margin: 0 }}>{zone.name}</p>
          </div>

          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: '4px' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Risk Badge & Score Banner */}
        <div style={{
          background: `${risk.color}15`,
          border: `1px solid ${risk.color}40`,
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}>
          <div>
            <span className="badge" style={{ background: `${risk.color}30`, color: risk.color, fontWeight: 800 }}>
              {risk.status}
            </span>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendIcon size={14} color={risk.color} /> Trend: <strong>{risk.trend}</strong>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700 }}>RISK SCORE</div>
            <div style={{ fontSize: '2rem', fontWeight: 900, color: risk.color, lineHeight: 1 }}>
              {risk.riskScore} <span style={{ fontSize: '0.9rem', color: '#64748B' }}>/ 100</span>
            </div>
          </div>
        </div>

        {/* Telemetry Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Droplet size={18} color="#06B6D4" />
              <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Water Level</span>
            </div>
            <strong style={{ fontSize: '1.1rem', color: '#fff' }}>{reading.water_level.toFixed(2)} m</strong>
          </div>

          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CloudRain size={18} color="#A855F7" />
              <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Rainfall Rate</span>
            </div>
            <strong style={{ fontSize: '1.1rem', color: '#fff' }}>{Math.round(reading.rainfall)} mm/hr</strong>
          </div>

          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Wind size={18} color="#3B82F6" />
              <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>River Flow Rate</span>
            </div>
            <strong style={{ fontSize: '1.1rem', color: '#fff' }}>{Math.round(reading.river_flow)} m³/s</strong>
          </div>

        </div>

        <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '16px' }}>
          Last Updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <button 
          className="btn-secondary" 
          onClick={() => onNavigate('analytics')}
          style={{ flex: 1, fontSize: '0.78rem', padding: '10px' }}
        >
          View Analytics
        </button>
        <button 
          className="btn-primary" 
          onClick={() => onNavigate('alerts')}
          style={{ flex: 1, fontSize: '0.78rem', padding: '10px' }}
        >
          View Alerts <ArrowRight size={14} />
        </button>
      </div>

    </div>
  );
}
