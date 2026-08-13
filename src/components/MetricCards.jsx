import React from 'react';
import { Activity, AlertOctagon, Droplets, CloudLightning, ShieldCheck } from 'lucide-react';
import { getRegionalOverviewStats } from '../services/analyticsEngine';

export default function MetricCards({ stations }) {
  const stats = getRegionalOverviewStats(stations);
  
  // Calculate regional risk index score average
  const avgCapacityPct = Math.round(
    stations.reduce((acc, s) => acc + (s.waterLevel / s.maxSafeLevel * 100), 0) / stations.length
  );

  let regionalStatus = 'SAFE';
  let statusColor = '#10B981';
  if (stats.criticalCount > 0) {
    regionalStatus = 'CRITICAL FLOOD RISK';
    statusColor = '#EF4444';
  } else if (stats.warningCount > 0 || avgCapacityPct >= 75) {
    regionalStatus = 'HIGH WATCH / WARNING';
    statusColor = '#F59E0B';
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
      
      {/* Card 1: Active Sensor Nodes */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>IoT SENSOR STATIONS</span>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '8px', borderRadius: '10px' }}>
            <Activity size={20} color="#06B6D4" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>{stats.total}</h2>
          <span style={{ fontSize: '0.85rem', color: '#10B981', fontWeight: 600 }}>100% Online</span>
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '6px' }}>
          Continuous 5s telemetry ping across basin
        </p>
      </div>

      {/* Card 2: Critical Flood Warnings */}
      <div className="glass-panel" style={{ padding: '20px', borderColor: stats.criticalCount > 0 ? 'rgba(239, 68, 68, 0.4)' : 'var(--border-glass)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>CRITICAL SIREN ALERTS</span>
          <div style={{ background: stats.criticalCount > 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.15)', padding: '8px', borderRadius: '10px' }}>
            <AlertOctagon size={20} color={stats.criticalCount > 0 ? '#EF4444' : '#10B981'} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: stats.criticalCount > 0 ? '#EF4444' : '#fff' }}>
            {stats.criticalCount}
          </h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            ({stats.warningCount} Warning)
          </span>
        </div>
        <p style={{ fontSize: '0.78rem', color: stats.criticalCount > 0 ? '#F87171' : 'var(--text-dim)', marginTop: '6px' }}>
          {stats.criticalCount > 0 ? 'Emergency flood gates activated' : 'All channels within threshold limits'}
        </p>
      </div>

      {/* Card 3: Avg River Capacity */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>AVG RIVER CAPACITY</span>
          <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '8px', borderRadius: '10px' }}>
            <Droplets size={20} color="#3B82F6" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>{avgCapacityPct}%</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stats.avgWaterLevel}m Avg Depth</span>
        </div>
        {/* Progress Bar */}
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '10px', overflow: 'hidden' }}>
          <div style={{
            width: `${Math.min(100, avgCapacityPct)}%`,
            height: '100%',
            background: avgCapacityPct > 85 ? '#EF4444' : avgCapacityPct > 65 ? '#F59E0B' : '#06B6D4',
            transition: 'width 0.4s ease'
          }} />
        </div>
      </div>

      {/* Card 4: Max Rainfall Volume */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>MAX RAINFALL INTENSITY</span>
          <div style={{ background: 'rgba(168, 85, 247, 0.15)', padding: '8px', borderRadius: '10px' }}>
            <CloudLightning size={20} color="#A855F7" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>{stats.maxRainfall}</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>mm/hr</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
          <ShieldCheck size={14} color={statusColor} />
          <span style={{ fontSize: '0.78rem', color: statusColor, fontWeight: 700 }}>
            {regionalStatus}
          </span>
        </div>
      </div>

    </div>
  );
}
