import React, { useState } from 'react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, 
  BarChart, Bar, Legend, ReferenceLine, AreaChart, Area 
} from 'recharts';
import { CloudRain, Activity, AlertTriangle, Cpu, CheckCircle } from 'lucide-react';
import { calculateRiskIndex } from '../services/analyticsEngine';

export default function AnalyticsCharts({ stations, selectedStation, setSelectedStation }) {
  const currentStation = selectedStation || stations[0];
  const riskInfo = calculateRiskIndex(currentStation.waterLevel, currentStation.maxSafeLevel, currentStation.criticalLevel, currentStation.rainfallRate);

  // Prepare station capacity comparison data
  const capacityData = stations.map(s => ({
    name: s.name.split(' ')[0] + ' ' + s.name.split(' ')[1],
    currentLevel: s.waterLevel,
    maxSafe: s.maxSafeLevel,
    critical: s.criticalLevel,
    capacityPct: Math.round((s.waterLevel / s.maxSafeLevel) * 100)
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Station Selector & AI Cloud Insights Banner */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <Cpu size={20} color="#06B6D4" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>
                Cloud Predictive Analytics & Telemetry Inspector
              </h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Real-time stream analysis powered by AWS Kinesis / Cloud Serverless telemetry pipeline model
            </p>
          </div>

          {/* Station Selector Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Select Station:</span>
            <select
              value={currentStation.id}
              onChange={(e) => {
                const found = stations.find(s => s.id === e.target.value);
                if (found) setSelectedStation(found);
              }}
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#fff',
                border: '1px solid var(--border-glass-hover)',
                padding: '8px 14px',
                borderRadius: '10px',
                fontSize: '0.88rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              {stations.map(st => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.status.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* AI Insight Card Banner */}
        <div style={{
          marginTop: '16px',
          background: riskInfo.status === 'critical' ? 'rgba(239, 68, 68, 0.12)' : riskInfo.status === 'warning' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(16, 185, 129, 0.12)',
          border: `1px solid ${riskInfo.status === 'critical' ? 'rgba(239, 68, 68, 0.3)' : riskInfo.status === 'warning' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px'
        }}>
          {riskInfo.status === 'critical' ? (
            <AlertTriangle size={24} color="#EF4444" />
          ) : riskInfo.status === 'warning' ? (
            <AlertTriangle size={24} color="#F59E0B" />
          ) : (
            <CheckCircle size={24} color="#10B981" />
          )}

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: riskInfo.status === 'critical' ? '#F87171' : riskInfo.status === 'warning' ? '#FBBF24' : '#34D399' }}>
                CLOUD PREDICTIVE RISK SCORE: {riskInfo.riskScore}% [{riskInfo.status.toUpperCase()}]
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-main)' }}>
              {riskInfo.recommendation}
            </p>
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '20px' }}>
        
        {/* Chart 1: Time-Series River Level vs Threshold Lines */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                🌊 Water Level Telemetry Trend ({currentStation.name})
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Real-time river height vs Max Safe Threshold line ({currentStation.maxSafeLevel}m)
              </p>
            </div>
            <span className={`badge badge-${currentStation.status}`}>
              {currentStation.waterLevel.toFixed(2)}m Depth
            </span>
          </div>

          <div style={{ height: '280px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentStation.history} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} domain={[0, 'dataMax + 2']} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                
                {/* Safe & Critical Reference Lines */}
                <ReferenceLine y={currentStation.maxSafeLevel} label={{ value: 'Safe Limit', fill: '#F59E0B', fontSize: 10 }} stroke="#F59E0B" strokeDasharray="4 4" />
                <ReferenceLine y={currentStation.criticalLevel} label={{ value: 'Critical Danger', fill: '#EF4444', fontSize: 10 }} stroke="#EF4444" strokeDasharray="3 3" />

                <Line 
                  type="monotone" 
                  dataKey="level" 
                  name="Water Level (m)" 
                  stroke="#06B6D4" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#06B6D4' }} 
                  activeDot={{ r: 7 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Rainfall Intensity vs Water Level Correlation */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                🌧️ Rainfall Intensity Correlation
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Precipitation volume (mm/hr) stream vs surge response
              </p>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#A855F7', fontWeight: 700 }}>
              {currentStation.rainfallRate} mm/hr
            </span>
          </div>

          <div style={{ height: '280px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentStation.history} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area 
                  type="monotone" 
                  dataKey="rainfall" 
                  name="Rainfall (mm/hr)" 
                  stroke="#A855F7" 
                  fillOpacity={1} 
                  fill="url(#rainGrad)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Chart 3: Regional Station Capacity Comparison Bar Chart */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
            📊 Regional Basin Sensor Capacity & Risk Comparison
          </h4>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Comparing current water level against max safe thresholds across all 6 river sensor nodes
          </p>
        </div>

        <div style={{ height: '260px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={capacityData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} unit="m" />
              <Tooltip 
                contentStyle={{ background: '#0f172a', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="currentLevel" name="Current Depth (m)" fill="#06B6D4" radius={[6, 6, 0, 0]} />
              <Bar dataKey="maxSafe" name="Max Safe Limit (m)" fill="#F59E0B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
