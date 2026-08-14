import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine
} from 'recharts';
import { Droplets, CloudRain, Wind, TrendingUp, Info, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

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

function getHistoryForRange(location, range) {
  const baseWater = location.currentReading?.water_level || 4.2;
  const baseRain = location.currentReading?.rainfall || 25;
  const crit = location.critical_level || 7.5;

  if (range === '7d') {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
    return days.map((day, idx) => {
      const wave = Math.sin((idx / 6) * Math.PI) * 1.5;
      const water = Math.max(1.2, parseFloat((baseWater * 0.72 + wave).toFixed(2)));
      const rain = Math.max(0, parseFloat((baseRain * 0.6 + (idx >= 4 ? baseRain * 0.5 : 8)).toFixed(1)));
      const flow = Math.max(120, Math.round(water * 125));
      const risk = Math.min(100, Math.round((water / crit) * 85 + (rain > 40 ? 10 : 0)));
      return { time: day, water_level: water, rainfall: rain, river_flow: flow, risk_score: risk };
    });
  }

  if (range === '30d') {
    const intervals = ['Day 1', 'Day 5', 'Day 10', 'Day 15', 'Day 20', 'Day 25', 'Today'];
    return intervals.map((w, idx) => {
      const stormSpike = (idx === 3 || idx === 4) ? 2.1 : (idx === 2 ? 0.9 : 0);
      const water = Math.max(1.0, parseFloat((baseWater * 0.65 + stormSpike).toFixed(2)));
      const rain = Math.max(0, parseFloat((baseRain * 0.4 + (stormSpike > 0 ? 58 : 12)).toFixed(1)));
      const flow = Math.max(100, Math.round(water * 130));
      const risk = Math.min(100, Math.round((water / crit) * 82 + (stormSpike > 0 ? 14 : 0)));
      return { time: w, water_level: water, rainfall: rain, river_flow: flow, risk_score: risk };
    });
  }

  // Default: 24h
  const times = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Live'];
  return times.map((t, idx) => {
    const factor = (idx + 1) / times.length;
    const water = Math.max(1.5, parseFloat((baseWater * (0.75 + factor * 0.25)).toFixed(2)));
    const rain = Math.max(0, parseFloat((baseRain * (0.5 + factor * 0.5)).toFixed(1)));
    const flow = Math.max(100, Math.round(water * 120));
    const risk = Math.min(100, Math.round((water / crit) * 88));
    return { time: t, water_level: water, rainfall: rain, river_flow: flow, risk_score: risk };
  });
}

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

export default function AnalyticsView({ processedLocations = [], selectedZone, onSelectZone }) {
  const [timeRange, setTimeRange] = useState('24h');
  const loc = selectedZone || processedLocations[0] || {};
  const risk = loc.risk || {};

  const chartData = useMemo(() => getHistoryForRange(loc, timeRange), [loc, timeRange]);

  const currentIndex = processedLocations.findIndex(l => l.id === loc.id);
  const handlePrev = () => {
    if (processedLocations.length === 0) return;
    const prev = (currentIndex - 1 + processedLocations.length) % processedLocations.length;
    if (onSelectZone) onSelectZone(processedLocations[prev]);
  };
  const handleNext = () => {
    if (processedLocations.length === 0) return;
    const next = (currentIndex + 1) % processedLocations.length;
    if (onSelectZone) onSelectZone(processedLocations[next]);
  };

  const startLevel = chartData[0]?.water_level || loc.currentReading?.water_level || 0;
  const endLevel = chartData[chartData.length - 1]?.water_level || loc.currentReading?.water_level || 0;
  const pctChange = startLevel > 0 ? (((endLevel - startLevel) / startLevel) * 100).toFixed(1) : '0.0';
  const surging = parseFloat(pctChange) > 0;
  const primaryFactor = loc.currentReading?.rainfall > 40 ? 'Heavy precipitation' : 'Upstream discharge';

  const rangeLabel = timeRange === '24h' ? '24 hours' : timeRange === '7d' ? '7 days' : '30 days';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Header bar with Contextual Zone Switcher */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          
          {/* Active Zone Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '2px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              background: 'var(--bg-overlay)',
              padding: '2px'
            }}>
              <button
                className="btn btn-default btn-sm"
                onClick={handlePrev}
                title="Previous Zone"
                style={{ padding: '4px 7px', border: 'none', background: 'transparent' }}
              >
                <ChevronLeft size={14} color="var(--text-tertiary)" />
              </button>

              <div style={{ padding: '0 8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={13} color="var(--accent)" />
                <select
                  value={loc.id || ''}
                  onChange={(e) => {
                    const found = processedLocations.find(l => l.id === e.target.value);
                    if (found && onSelectZone) onSelectZone(found);
                  }}
                  style={{
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'var(--font)',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {processedLocations.map(l => (
                    <option key={l.id} value={l.id} style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}>
                      {l.zone} — {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                className="btn btn-default btn-sm"
                onClick={handleNext}
                title="Next Zone"
                style={{ padding: '4px 7px', border: 'none', background: 'transparent' }}
              >
                <ChevronRight size={14} color="var(--text-tertiary)" />
              </button>
            </div>

            <span className={`badge ${risk.status === 'CRITICAL' ? 'badge-critical' : risk.status === 'WARNING' ? 'badge-warning' : 'badge-safe'}`}>
              {risk.status || 'NORMAL'}
            </span>
          </div>

          {/* Insight chip */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 14px', borderRadius: '8px',
            background: 'var(--accent-dim)', border: '1px solid rgba(34,211,238,0.15)',
            flex: 1, minWidth: '280px'
          }}>
            <Info size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Water levels shifted{' '}
              <strong style={{ color: surging ? 'var(--red)' : 'var(--green)' }}>
                {surging ? '+' : ''}{pctChange}%
              </strong>{' '}
              over the last <strong style={{ color: 'var(--text-primary)' }}>{rangeLabel}</strong>. <strong style={{ color: 'var(--text-primary)' }}>{primaryFactor}</strong> is the primary risk driver.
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
                  boxShadow: timeRange === r ? 'var(--card-shadow)' : 'none',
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
          subtitle={`Critical at ${loc.critical_level || 7.5}m (${rangeLabel})`}
          value={`${(chartData[chartData.length - 1]?.water_level || loc.currentReading?.water_level || 0).toFixed(2)} m`}
          icon={<Droplets size={15} color="var(--accent)" />}
          color="var(--accent)"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="time" {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <YAxis {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ stroke: 'var(--border-hover)' }} />
              <ReferenceLine y={loc.critical_level || 7.5} stroke="var(--red)" strokeDasharray="4 2"
                label={{ value: 'Critical', fill: 'var(--red)', fontSize: 10, position: 'insideTopRight' }} />
              <Line type="monotone" dataKey="water_level" stroke="var(--accent)"
                strokeWidth={2} dot={{ r: 3, fill: 'var(--accent)' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Rainfall rate"
          subtitle={`mm per hour (${rangeLabel})`}
          value={`${Math.round(chartData[chartData.length - 1]?.rainfall || loc.currentReading?.rainfall || 0)} mm/hr`}
          icon={<CloudRain size={15} color="#818cf8" />}
          color="#818cf8"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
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
          subtitle={`m³/s discharge (${rangeLabel})`}
          value={`${Math.round(chartData[chartData.length - 1]?.river_flow || loc.currentReading?.river_flow || 0)} m³/s`}
          icon={<Wind size={15} color="#60a5fa" />}
          color="#60a5fa"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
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
          subtitle={`0–100 composite score (${rangeLabel})`}
          value={`${chartData[chartData.length - 1]?.risk_score || risk.riskScore || 0} / 100`}
          icon={<TrendingUp size={15} color={risk.color || 'var(--accent)'} />}
          color={risk.color || 'var(--accent)'}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={risk.color || '#22d3ee'} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={risk.color || '#22d3ee'} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="time" {...AXIS_STYLE} tickLine={false} axisLine={false} />
              <YAxis {...AXIS_STYLE} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ stroke: 'var(--border-hover)' }} />
              <Area type="monotone" dataKey="risk_score" stroke={risk.color || '#22d3ee'} fill="url(#riskGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}
