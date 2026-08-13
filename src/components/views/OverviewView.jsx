import React from 'react';
import { 
  AlertOctagon, ArrowRight, Droplets, CloudRain, Wind, ShieldAlert, 
  MapPin, Activity, TrendingUp, TrendingDown, Minus 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';

export default function OverviewView({ 
  processedLocations, 
  alerts, 
  onNavigate 
}) {
  // Find highest risk zone
  const sortedByRisk = [...processedLocations].sort((a, b) => b.risk.riskScore - a.risk.riskScore);
  const highestRiskZone = sortedByRisk[0];
  const overallRiskScore = highestRiskZone ? highestRiskZone.risk.riskScore : 0;
  const overallStatus = highestRiskZone ? highestRiskZone.risk.status : 'SAFE';
  const overallColor = highestRiskZone ? highestRiskZone.risk.color : '#10B981';

  // 4 Primary KPIs
  const selected = highestRiskZone || processedLocations[0];
  const reading = selected.currentReading;

  // Most urgent 2-3 alerts
  const urgentAlerts = alerts.slice(0, 3);

  // Recharts 24h mini-chart data
  const miniChartData = selected.history;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* 1. CURRENT SITUATION HERO CARD */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '24px 28px',
          borderColor: `${overallColor}40`,
          background: `linear-gradient(135deg, rgba(15,23,42,0.95) 0%, ${overallColor}12 100%)`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', letterSpacing: '0.08em' }}>
                CURRENT FLOOD SITUATION OVERVIEW
              </span>
              <span className="badge" style={{ background: `${overallColor}20`, color: overallColor, border: `1px solid ${overallColor}40` }}>
                ● LIVE MONITORING
              </span>
            </div>

            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
              {overallStatus === 'CRITICAL' ? `🚨 ${highestRiskZone.zone} requires immediate evacuation & barrier team dispatch.` :
               overallStatus === 'WARNING' ? `⚠️ ${highestRiskZone.zone} approaching capacity thresholds.` :
               '🟢 All monitored river basins within safe flow limits.'}
            </h2>

            <p style={{ fontSize: '0.88rem', color: '#94A3B8', margin: 0 }}>
              Highest Impact Area: <strong>{highestRiskZone?.name}</strong> • Last Synced: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>

          {/* Hero Risk Score Badge */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: `1px solid ${overallColor}50`,
            borderRadius: '16px',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: '18px'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700, textAlign: 'right' }}>OVERALL RISK INDEX</div>
              <div style={{ fontSize: '2.4rem', fontWeight: 900, color: overallColor, lineHeight: 1 }}>
                {overallRiskScore} <span style={{ fontSize: '1.1rem', color: '#64748B' }}>/ 100</span>
              </div>
            </div>

            <div style={{
              background: `${overallColor}20`,
              color: overallColor,
              fontWeight: 900,
              fontSize: '0.9rem',
              padding: '8px 14px',
              borderRadius: '10px',
              border: `1px solid ${overallColor}40`,
              letterSpacing: '0.05em'
            }}>
              {overallStatus}
            </div>
          </div>
        </div>
      </div>

      {/* 2. COMPACT KPI ROW (Only 4 primary KPIs) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        
        {/* KPI 1: Water Level */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8' }}>WATER LEVEL</span>
            <Droplets size={16} color="#06B6D4" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{reading.water_level.toFixed(2)}</h3>
            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>m</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '4px' }}>Limit: {selected.critical_level}m</p>
        </div>

        {/* KPI 2: Rainfall */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8' }}>RAINFALL</span>
            <CloudRain size={16} color="#A855F7" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{Math.round(reading.rainfall)}</h3>
            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>mm/hr</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '4px' }}>24h Accumulation</p>
        </div>

        {/* KPI 3: River Flow */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8' }}>RIVER FLOW</span>
            <Wind size={16} color="#3B82F6" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{Math.round(reading.river_flow)}</h3>
            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>m³/s</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '4px' }}>Discharge Volume</p>
        </div>

        {/* KPI 4: Active Alerts */}
        <div className="glass-panel" style={{ padding: '18px', borderColor: alerts.length > 0 ? 'rgba(239, 68, 68, 0.4)' : 'var(--border-glass)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8' }}>ACTIVE ALERTS</span>
            <AlertOctagon size={16} color={alerts.length > 0 ? '#EF4444' : '#10B981'} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: alerts.length > 0 ? '#EF4444' : '#fff' }}>{alerts.length}</h3>
            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Triggered</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: alerts.length > 0 ? '#F87171' : '#64748B', marginTop: '4px' }}>
            {alerts.length > 0 ? 'Action Required' : 'All Clear'}
          </p>
        </div>

      </div>

      {/* 3. MAIN TWO-COLUMN CONTENT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '20px' }}>
        
        {/* LEFT COLUMN: Simplified GIS Map Preview */}
        <div className="glass-panel" style={{ gridColumn: 'span 7', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                  🗺️ Flood Risk Geographic Preview
                </h3>
                <p style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '2px' }}>
                  Simplified zone status overview across river basin
                </p>
              </div>

              <button 
                className="btn-secondary" 
                onClick={() => onNavigate('map')}
                style={{ fontSize: '0.78rem', padding: '6px 12px' }}
              >
                View Full Map <ArrowRight size={13} />
              </button>
            </div>

            {/* Simplified Zone List Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '10px' }}>
              {processedLocations.map(loc => (
                <div 
                  key={loc.id}
                  className="glass-card"
                  style={{ borderColor: `${loc.risk.color}40`, background: `${loc.risk.color}0D`, padding: '12px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <strong style={{ fontSize: '0.88rem', color: '#fff' }}>{loc.zone}</strong>
                    <span className="badge" style={{ background: `${loc.risk.color}20`, color: loc.risk.color, fontSize: '0.68rem' }}>
                      {loc.risk.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{loc.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.78rem' }}>
                    <span>Depth: <strong style={{ color: '#fff' }}>{loc.currentReading.water_level.toFixed(2)}m</strong></span>
                    <span style={{ color: loc.risk.color, fontWeight: 700 }}>Score: {loc.risk.riskScore}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Active Urgent Alerts (Max 3) */}
        <div className="glass-panel" style={{ gridColumn: 'span 5', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                  🚨 Primary Active Alerts
                </h3>
                <p style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '2px' }}>
                  Top priority threshold dispatches
                </p>
              </div>

              <button 
                className="btn-secondary" 
                onClick={() => onNavigate('alerts')}
                style={{ fontSize: '0.78rem', padding: '6px 12px' }}
              >
                View All Alerts <ArrowRight size={13} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {urgentAlerts.map(alt => (
                <div key={alt.id} className="glass-card" style={{ padding: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span className="badge badge-critical" style={{ fontSize: '0.68rem' }}>{alt.severity}</span>
                    <span style={{ fontSize: '0.72rem', color: '#64748B' }}>{alt.triggeredAt}</span>
                  </div>
                  <strong style={{ fontSize: '0.85rem', color: '#fff', display: 'block', marginBottom: '4px' }}>
                    {alt.title}
                  </strong>
                  <p style={{ fontSize: '0.78rem', color: '#94A3B8', margin: 0 }}>
                    {alt.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 4. BOTTOM: 24h RISK TREND MINI-CHART */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              📈 Regional 24h Risk Trajectory
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '2px' }}>
              Aggregate risk score climb trend for {highestRiskZone?.name}
            </p>
          </div>

          <button 
            className="btn-secondary" 
            onClick={() => onNavigate('analytics')}
            style={{ fontSize: '0.78rem', padding: '6px 12px' }}
          >
            View Analytics Workspace <ArrowRight size={13} />
          </button>
        </div>

        <div style={{ height: '180px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={miniChartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="ovRiskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={overallColor} stopOpacity={0.4}/>
                  <stop offset="95%" stopColor={overallColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
              <Area type="monotone" dataKey="risk_score" stroke={overallColor} fillOpacity={1} fill="url(#ovRiskGrad)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
