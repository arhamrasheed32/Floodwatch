import React, { useState } from 'react';
import { 
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area, 
  XAxis, YAxis, Tooltip, CartesianGrid, Legend, ReferenceLine 
} from 'recharts';
import { Cpu, TrendingUp, CloudRain, Droplets, Wind, Sparkles } from 'lucide-react';

export default function AnalyticsView({ processedLocations, selectedZone }) {
  const [timeRange, setTimeRange] = useState('24h');
  const currentLoc = selectedZone || processedLocations[0];
  const history = currentLoc.history;
  const risk = currentLoc.risk;

  // Calculate analytical insights from real telemetry data
  const startLevel = history[0]?.water_level || currentLoc.currentReading.water_level;
  const endLevel = currentLoc.currentReading.water_level;
  const levelPctChange = (((endLevel - startLevel) / startLevel) * 100).toFixed(1);
  const isSurging = levelPctChange > 0;

  const primaryFactor = currentLoc.currentReading.rainfall > 40 ? 'Heavy Precipitation Stream' : 'Upstream Discharge Volume';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      
      {/* Analytics Workspace Header & Time Controls */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <Cpu size={22} color="#06B6D4" />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                Cloud Predictive Analytics Workspace
              </h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', margin: 0 }}>
              Deep-dive telemetry time-series analysis for {currentLoc.name} ({currentLoc.zone})
            </p>
          </div>

          {/* Time Range Selector */}
          <div style={{ display: 'flex', gap: '6px', background: 'rgba(15,23,42,0.8)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
            {['24h', '7d', '30d'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                style={{
                  background: timeRange === range ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                  color: timeRange === range ? '#06B6D4' : '#94A3B8',
                  border: timeRange === range ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid transparent',
                  borderRadius: '6px',
                  padding: '6px 14px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {range === '24h' ? '24 Hours' : range === '7d' ? '7 Days' : '30 Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Intelligent Analytics Insights Panel */}
        <div style={{
          marginTop: '16px',
          background: 'rgba(6, 182, 212, 0.08)',
          border: '1px solid rgba(6, 182, 212, 0.25)',
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px'
        }}>
          <Sparkles size={24} color="#06B6D4" />
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#38BDF8', marginBottom: '2px' }}>
              AUTOMATED ANALYTICAL INSIGHT
            </div>
            <p style={{ fontSize: '0.82rem', color: '#F8FAFC', margin: 0 }}>
              Water levels changed by <strong>{isSurging ? `+${levelPctChange}%` : `${levelPctChange}%`}</strong> over the monitored period. 
              <strong> {primaryFactor}</strong> is identified as the primary contributing factor to current risk probability.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of 4 Core Visualizers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: '20px' }}>
        
        {/* 1. Water Level Trend */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Droplets size={18} color="#06B6D4" />
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', margin: 0 }}>Water Level Trend (m)</h4>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#06B6D4', fontWeight: 700 }}>
              Current: {currentLoc.currentReading.water_level.toFixed(2)}m
            </span>
          </div>

          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                <ReferenceLine y={currentLoc.critical_level} label={{ value: 'Critical', fill: '#EF4444', fontSize: 10 }} stroke="#EF4444" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="water_level" stroke="#06B6D4" strokeWidth={3} dot={{ r: 4, fill: '#06B6D4' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Rainfall Volume Trend */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CloudRain size={18} color="#A855F7" />
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', margin: 0 }}>Rainfall Rate & Accumulation</h4>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#A855F7', fontWeight: 700 }}>
              {Math.round(currentLoc.currentReading.rainfall)} mm/hr
            </span>
          </div>

          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="anRainGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                <Area type="monotone" dataKey="rainfall" stroke="#A855F7" fillOpacity={1} fill="url(#anRainGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. River Flow Bar Chart */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Wind size={18} color="#3B82F6" />
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', margin: 0 }}>River Discharge Flow Rate</h4>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#3B82F6', fontWeight: 700 }}>
              {Math.round(currentLoc.currentReading.river_flow)} m³/s
            </span>
          </div>

          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="river_flow" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. Risk Trajectory */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} color={risk.color} />
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', margin: 0 }}>Risk Trajectory Score</h4>
            </div>
            <span style={{ fontSize: '0.8rem', color: risk.color, fontWeight: 700 }}>
              Score: {risk.riskScore} / 100
            </span>
          </div>

          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="anRiskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={risk.color} stopOpacity={0.5}/>
                    <stop offset="95%" stopColor={risk.color} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                <Area type="monotone" dataKey="risk_score" stroke={risk.color} fillOpacity={1} fill="url(#anRiskGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
