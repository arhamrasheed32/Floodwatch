import React, { useState } from 'react';
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine
} from 'recharts';
import { Droplets, CloudRain, Wind, TrendingUp, Info } from 'lucide-react';

const TOOLTIP_STYLE = {
  background: 'var(--bg-overlay)',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  fontSize: '12px',
  color: 'var(--text-primary)',
  boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
};

const GRID_STROKE = 'var(--border)';
const AXIS_STYLE = { stroke: 'var(--text-tertiary)', fontSize: 11 };

function ChartCard({ title, subtitle, value, icon, color, children }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px', borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icon}
          <div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{title}</div>
            {subtitle && <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{subtitle}</div>}
          </div>
        </div>
        {value && (
          <span style={{ fontSize: '13px', fontWeight: 700, color }}>
            {value}
          </span>
        )}
      </div>
      <div style={{ padding: '8px 4px 4px', height: '220px' }}>
        {children}
      </div>
    </div>
  );
}

export default function AnalyticsView({ processedLocations, selectedZone }) {
  const [timeRange, setTimeRange] = useState('24h');
  const loc = selectedZone || processedLocations[0];
  const history = loc.history;
  const risk = loc.risk;

  const startLevel = history[0]?.water_level || loc.currentReading.water_level;
  const endLevel = loc.currentReading.water_level;
  const pctChange = (((endLevel - startLevel) / startLevel) * 100).toFixed(1);
  const surging = parseFloat(pctChange) > 0;
  const primaryFactor = loc.currentReading.rainfall > 40 ? 'Heavy precipitation' : 'Upstream discharge';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Header bar */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>
              Analytics
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
              {loc.name} · {loc.zone}
            </div>
          </div>

          {/* Insight chip */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 14px', borderRadius: '8px',
            background: 'var(--accent-dim)', border: '1px solid rgba(34,211,238,0.15)',
            flex: 1, maxWidth: '500px'
          }}>
            <Info size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Water levels changed{' '}
              <strong style={{ color: surging ? 'var(--red)' : 'var(--green)' }}>
                {surging ? '+' : ''}{pctChange}%
              </strong>{' '}
              over 24h. <strong style={{ color: 'var(--text-primary)' }}>{primaryFactor}</strong> is the primary risk factor.
            </span>
          </div>

          {/* Time range */}
          <div style={{ display: 'flex', gap: '4px', padding: '3px', borderRadius: '8px', background: 'var(--bg-overlay)', border: '1px solid var(--border)' }}>
            {['24h', '7d', '30d'].map(r => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                style={{
                  padding: '4px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 500,
                  background: timeRange === r ? 'var(--bg-surface)' : 'transparent',
                  color: timeRange === r ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  boxShadow: timeRange === r ? '0 1px 3px rgba(0,0,0,0.15)' : 'none',
                  transition: 'all 0.1s ease'
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Charts grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '12px' }}>

        <ChartCard
          title="Water level"
          subtitle={`Critical at ${loc.critical_level}m`}
          value={`${loc.currentReading.water_level.toFixed(2)} m`}
          icon={<Droplets size={15} color="var(--accent)" />}
          color="var(--accent)"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="time" {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <YAxis {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ stroke: 'var(--border-hover)' }} />
              <ReferenceLine y={loc.critical_level} stroke="var(--red)" strokeDasharray="4 2"
                label={{ value: 'Critical', fill: 'var(--red)', fontSize: 10, position: 'insideTopRight' }} />
              <Line type="monotone" dataKey="water_level" stroke="var(--accent)"
                strokeWidth={2} dot={{ r: 3, fill: 'var(--accent)' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Rainfall rate"
          subtitle="mm per hour"
          value={`${Math.round(loc.currentReading.rainfall)} mm/hr`}
          icon={<CloudRain size={15} color="#818cf8" />}
          color="#818cf8"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="time" {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <YAxis {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ stroke: 'var(--border-hover)' }} />
              <Area type="monotone" dataKey="rainfall" stroke="#818cf8" fill="url(#rainGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="River flow"
          subtitle="m³/s discharge"
          value={`${Math.round(loc.currentReading.river_flow)} m³/s`}
          icon={<Wind size={15} color="#60a5fa" />}
          color="#60a5fa"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={history} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="time" {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <YAxis {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="river_flow" fill="#60a5fa" fillOpacity={0.85} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Risk trajectory"
          subtitle="0–100 composite score"
          value={`${risk.riskScore} / 100`}
          icon={<TrendingUp size={15} color={risk.color} />}
          color={risk.color}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={risk.color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={risk.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="time" {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <YAxis {...AXIS_STYLE} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ stroke: 'var(--border-hover)' }} />
              <Area type="monotone" dataKey="risk_score" stroke={risk.color} fill="url(#riskGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}
