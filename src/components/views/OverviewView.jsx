import React from 'react';
import { ArrowRight, Droplets, CloudRain, Wind, Bell, TrendingUp, TrendingDown, Minus, ChevronRight, FileText } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

function StatusBadge({ status }) {
  const map = {
    CRITICAL: 'badge-critical',
    WARNING:  'badge-warning',
    WATCH:    'badge-watch',
    SAFE:     'badge-safe',
  };
  const labels = { CRITICAL: 'Critical', WARNING: 'Warning', WATCH: 'Watch', SAFE: 'Safe' };
  return <span className={`badge ${map[status] || 'badge-muted'}`}>{labels[status] || status}</span>;
}

function TrendIcon({ trend }) {
  if (trend === 'RISING') return <TrendingUp size={13} color="var(--red)" />;
  if (trend === 'FALLING') return <TrendingDown size={13} color="var(--green)" />;
  return <Minus size={13} color="var(--text-tertiary)" />;
}

const ALERT_COLOR = { CRITICAL: 'var(--red)', WARNING: 'var(--amber)', WATCH: '#f97316', SAFE: 'var(--green)' };

export default function OverviewView({ processedLocations = [], alerts = [], onNavigate, onExportReport }) {
  const sorted = [...processedLocations].sort((a, b) => (b.risk?.riskScore || 0) - (a.risk?.riskScore || 0));
  const top = sorted[0];
  const reading = top?.currentReading;
  const urgent = alerts.slice(0, 3);
  const criticalCount = processedLocations.filter(l => l.risk?.status === 'CRITICAL').length;

  const statusColor = {
    CRITICAL: 'var(--red)',
    WARNING:  'var(--amber)',
    WATCH:    '#f97316',
    SAFE:     'var(--green)',
  }[top?.risk?.status] || 'var(--text-secondary)';

  const chartData = top?.history || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* ── Situation banner ─────────────────────────── */}
      <div className="card" style={{ padding: '20px 24px', borderLeft: `3px solid ${statusColor}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <StatusBadge status={top?.risk?.status} />
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
                Last updated {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', letterSpacing: '-0.03em' }}>
              {top?.risk?.status === 'CRITICAL'
                ? `${top.zone} — Immediate evacuation required`
                : top?.risk?.status === 'WARNING'
                ? `${top.zone} — Approaching critical threshold`
                : 'All monitored basins within safe limits'}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
              Highest impact zone: <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{top?.name}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {onExportReport && (
              <button 
                onClick={onExportReport}
                className="btn btn-default btn-sm"
                style={{ borderRadius: '999px', gap: '6px', padding: '6px 14px' }}
                title="Generate Official SITREP Briefing PDF"
              >
                <FileText size={13} color="var(--accent)" />
                <span>Export SITREP</span>
              </button>
            )}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Risk score</div>
              <div style={{ fontSize: '28px', fontWeight: 700, color: statusColor, letterSpacing: '-0.04em', lineHeight: 1 }}>
                {top?.risk?.riskScore ?? 0}
                <span style={{ fontSize: '14px', color: 'var(--text-tertiary)', fontWeight: 400 }}>/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI row ──────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>

        {[
          {
            label: 'Water level',
            value: reading?.water_level?.toFixed(2),
            unit: 'm',
            sub: `Critical at ${top?.critical_level}m`,
            icon: <Droplets size={15} color="var(--accent)" />,
            accent: 'var(--accent)',
          },
          {
            label: 'Rainfall rate',
            value: Math.round(reading?.rainfall),
            unit: 'mm/hr',
            sub: '24h accumulation',
            icon: <CloudRain size={15} color="#818cf8" />,
            accent: '#818cf8',
          },
          {
            label: 'River flow',
            value: Math.round(reading?.river_flow),
            unit: 'm³/s',
            sub: 'Discharge volume',
            icon: <Wind size={15} color="#60a5fa" />,
            accent: '#60a5fa',
          },
          {
            label: 'Active alerts',
            value: alerts.length,
            unit: '',
            sub: criticalCount > 0 ? `${criticalCount} critical` : 'All clear',
            icon: <Bell size={15} color={alerts.length > 0 ? 'var(--red)' : 'var(--green)'} />,
            accent: alerts.length > 0 ? 'var(--red)' : 'var(--green)',
          },
        ].map(({ label, value, unit, sub, icon, accent }) => (
          <div key={label} className="card" style={{ padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
              {icon}
            </div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '4px' }}>
              {value}<span style={{ fontSize: '13px', color: 'var(--text-tertiary)', fontWeight: 400, marginLeft: '3px' }}>{unit}</span>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{sub}</div>
          </div>
        ))}

      </div>

      {/* ── Main grid ────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '12px' }}>

        {/* Zone cards */}
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Monitored zones</span>
            <button className="btn btn-default btn-sm" onClick={() => onNavigate('map')} style={{ gap: '4px' }}>
              View map <ArrowRight size={12} />
            </button>
          </div>

          <div>
            {processedLocations.map((loc, i) => (
              <div
                key={loc.id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 18px',
                  borderBottom: i < processedLocations.length - 1 ? '1px solid var(--border)' : 'none',
                  cursor: 'pointer', transition: 'background 0.1s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0,
                    background: loc.risk.color
                  }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '1px' }}>
                      {loc.zone}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {loc.name}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {loc.currentReading.water_level.toFixed(2)}m
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
                      {Math.round(loc.currentReading.rainfall)} mm/hr
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <TrendIcon trend={loc.risk.trend} />
                    <StatusBadge status={loc.risk.status} />
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: loc.risk.color, width: '28px', textAlign: 'right' }}>
                    {loc.risk.riskScore}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts panel */}
        <div className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Recent alerts</span>
            <button className="btn btn-default btn-sm" onClick={() => onNavigate('alerts')} style={{ gap: '4px' }}>
              View all <ChevronRight size={12} />
            </button>
          </div>

          <div style={{ flex: 1, overflow: 'auto' }}>
            {urgent.length === 0 ? (
              <div style={{ padding: '24px 18px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '13px' }}>
                No active alerts
              </div>
            ) : urgent.map((alt, i) => (
              <div
                key={alt.id}
                style={{
                  padding: '12px 18px',
                  borderBottom: i < urgent.length - 1 ? '1px solid var(--border)' : 'none',
                  borderLeft: `2px solid ${ALERT_COLOR[alt.severity] || 'var(--text-tertiary)'}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: ALERT_COLOR[alt.severity] }}>
                    {alt.severity}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{alt.triggeredAt}</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '2px' }}>
                  {alt.locationName || alt.title.replace(/[^\w\s—]/g, '').trim()}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {alt.message.slice(0, 90)}{alt.message.length > 90 ? '…' : ''}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Risk trend chart ──────────────────────────── */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Risk trajectory</span>
            <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginLeft: '8px' }}>24h — {top?.name}</span>
          </div>
          <button className="btn btn-default btn-sm" onClick={() => onNavigate('analytics')} style={{ gap: '4px' }}>
            Analytics <ArrowRight size={12} />
          </button>
        </div>

        <div style={{ height: '160px', padding: '12px 8px 4px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 16, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={statusColor} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={statusColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" stroke="var(--text-tertiary)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-tertiary)" fontSize={10} domain={[0, 100]} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: '7px', fontSize: '12px', color: 'var(--text-primary)' }}
                cursor={{ stroke: 'var(--border-hover)', strokeDasharray: '3 3' }}
              />
              <Area type="monotone" dataKey="risk_score" stroke={statusColor} fill="url(#grad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
