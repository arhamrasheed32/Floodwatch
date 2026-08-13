import React from 'react';
import { Droplet, CloudRain, Wind, AlertOctagon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KPIHeaderCards({ selectedLocation }) {
  const current = selectedLocation.currentReading;
  const risk = selectedLocation.risk;

  // Trend icon indicator
  let TrendIcon = Minus;
  let trendColor = '#94A3B8';
  if (risk.trend === 'RISING') {
    TrendIcon = TrendingUp;
    trendColor = '#EF4444';
  } else if (risk.trend === 'FALLING') {
    TrendIcon = TrendingDown;
    trendColor = '#10B981';
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '16px', marginBottom: '24px' }}>
      
      {/* 1. Water Level Card */}
      <div className="glass-panel" style={{ gridColumn: 'span 3', padding: '20px', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            WATER LEVEL
          </span>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '6px', borderRadius: '8px' }}>
            <Droplet size={18} color="#06B6D4" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff' }}>
            {current.water_level.toFixed(2)}
          </h2>
          <span style={{ fontSize: '1rem', color: '#94A3B8', fontWeight: 600 }}>m</span>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          Critical Threshold: <strong>{selectedLocation.critical_level}m</strong>
        </div>
      </div>

      {/* 2. Rainfall Card */}
      <div className="glass-panel" style={{ gridColumn: 'span 3', padding: '20px', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            RAINFALL
          </span>
          <div style={{ background: 'rgba(168, 85, 247, 0.15)', padding: '6px', borderRadius: '8px' }}>
            <CloudRain size={18} color="#A855F7" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff' }}>
            {Math.round(current.rainfall)}
          </h2>
          <span style={{ fontSize: '1rem', color: '#94A3B8', fontWeight: 600 }}>mm/hr</span>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          24h Accumulation Stream
        </div>
      </div>

      {/* 3. River Flow Card */}
      <div className="glass-panel" style={{ gridColumn: 'span 3', padding: '20px', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            RIVER FLOW
          </span>
          <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '6px', borderRadius: '8px' }}>
            <Wind size={18} color="#3B82F6" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff' }}>
            {Math.round(current.river_flow)}
          </h2>
          <span style={{ fontSize: '1rem', color: '#94A3B8', fontWeight: 600 }}>m³/s</span>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          Channel Discharge Capacity
        </div>
      </div>

      {/* 4. FLOOD RISK ENGINE SCORE CARD */}
      <div 
        className="glass-panel" 
        style={{ 
          gridColumn: 'span 3', 
          padding: '20px', 
          borderColor: risk.color,
          background: `linear-gradient(135deg, rgba(15,23,42,0.9) 0%, ${risk.color}15 100%)`,
          minWidth: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fff', letterSpacing: '0.05em' }}>
            FLOOD RISK SCORE
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: trendColor, fontSize: '0.75rem', fontWeight: 700 }}>
            <TrendIcon size={14} /> {risk.trend}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: risk.color }}>
            {risk.riskScore}
          </h2>
          <span style={{ fontSize: '1.1rem', color: '#94A3B8', fontWeight: 700 }}>/ 100</span>
        </div>

        <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span 
            className="badge" 
            style={{ 
              background: `${risk.color}25`, 
              color: risk.color, 
              border: `1px solid ${risk.color}50`,
              fontWeight: 800,
              fontSize: '0.78rem'
            }}
          >
            {risk.alertBadge}
          </span>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{selectedLocation.zone}</span>
        </div>
      </div>

    </div>
  );
}
