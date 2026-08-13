import React from 'react';
import { 
  ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ReferenceLine, AreaChart, Area 
} from 'recharts';
import { TrendingUp, Activity, CloudRain, ShieldAlert } from 'lucide-react';

export default function AnalyticsChartsSection({ selectedLocation }) {
  const history = selectedLocation.history;
  const risk = selectedLocation.risk;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Risk Trajectory Banner */}
      <div className="glass-panel" style={{ padding: '18px 24px', borderColor: `${risk.color}50` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span style={{ fontSize: '0.78rem', color: '#94A3B8', fontWeight: 700, letterSpacing: '0.05em' }}>
              SUPABASE RISK TRAJECTORY ANALYSIS — {selectedLocation.name.toUpperCase()}
            </span>
            <p style={{ fontSize: '0.92rem', fontWeight: 700, color: '#fff', marginTop: '2px' }}>
              {risk.trajectoryText}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'rgba(15,23,42,0.8)', padding: '8px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>RATE OF CLIMB (Δ): </span>
              <strong style={{ fontSize: '0.9rem', color: risk.trend === 'RISING' ? '#EF4444' : '#34D399' }}>
                {risk.delta > 0 ? `+${risk.delta}m` : `${risk.delta}m`} ({risk.trend})
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: '20px' }}>
        
        {/* Chart 1: Water Level Time-Series vs Thresholds */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>
                🌊 Water Level Trend (m)
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Comparing current depth against Warning ({selectedLocation.warning_level}m) & Critical ({selectedLocation.critical_level}m)
              </p>
            </div>
          </div>

          <div style={{ height: '260px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} domain={[0, 'dataMax + 1.5']} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                
                <ReferenceLine y={selectedLocation.warning_level} label={{ value: 'Warning', fill: '#F59E0B', fontSize: 10 }} stroke="#F59E0B" strokeDasharray="4 4" />
                <ReferenceLine y={selectedLocation.critical_level} label={{ value: 'Critical', fill: '#EF4444', fontSize: 10 }} stroke="#EF4444" strokeDasharray="3 3" />

                <Line type="monotone" dataKey="water_level" name="Water Level (m)" stroke="#06B6D4" strokeWidth={3} dot={{ r: 4, fill: '#06B6D4' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Risk Score Progression */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>
                📈 Computed Risk Score Trajectory (0 - 100)
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Multi-variable cloud risk algorithm score progression over time
              </p>
            </div>
          </div>

          <div style={{ height: '260px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={risk.color} stopOpacity={0.5}/>
                    <stop offset="95%" stopColor={risk.color} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                
                <Area type="monotone" dataKey="risk_score" name="Risk Score" stroke={risk.color} fillOpacity={1} fill="url(#riskGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
