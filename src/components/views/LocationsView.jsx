import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';

function Sparkline({ history = [], color = 'var(--accent)' }) {
  if (!history || history.length === 0) return null;
  const values = history.map(h => h.water_level);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const width = 64;
  const height = 20;
  const points = values.map((val, idx) => {
    const x = (idx / (values.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 4) - 2;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

function TrendIcon({ trend }) {
  if (trend === 'RISING')  return <TrendingUp  size={12} color="var(--red)"   />;
  if (trend === 'FALLING') return <TrendingDown size={12} color="var(--green)" />;
  return <Minus size={12} color="var(--text-tertiary)" />;
}

const STATUS_OPTIONS = ['All', 'Critical', 'Warning', 'Watch', 'Safe'];
const SORT_OPTIONS   = [
  { value: 'riskScore',   label: 'Risk score'   },
  { value: 'waterLevel',  label: 'Water level'  },
  { value: 'name',        label: 'Name'          },
];

export default function LocationsView({ processedLocations, onSelectLocation, onNavigate }) {
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatus] = useState('All');
  const [sortBy, setSort]         = useState('riskScore');

  const filtered = processedLocations
    .filter(loc => {
      const matchSearch = loc.name.toLowerCase().includes(search.toLowerCase()) ||
                          loc.zone.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'All' ||
                          loc.risk.status === statusFilter.toUpperCase();
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'riskScore')  return b.risk.riskScore - a.risk.riskScore;
      if (sortBy === 'waterLevel') return b.currentReading.water_level - a.currentReading.water_level;
      return a.name.localeCompare(b.name);
    });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Controls */}
      <div className="card" style={{ padding: '14px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Search */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '7px 12px', borderRadius: '8px',
            border: '1px solid var(--border)', background: 'var(--bg-overlay)',
            flex: 1, minWidth: '180px', maxWidth: '280px'
          }}>
            <Search size={13} color="var(--text-tertiary)" />
            <input
              type="text"
              placeholder="Search zone or location…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                background: 'transparent', border: 'none', outline: 'none',
                fontFamily: 'var(--font)', fontSize: '13px',
                color: 'var(--text-primary)', width: '100%'
              }}
            />
          </div>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={e => setStatus(e.target.value)}
            style={{
              padding: '7px 10px', borderRadius: '8px', border: '1px solid var(--border)',
              background: 'var(--bg-overlay)', color: 'var(--text-primary)',
              fontFamily: 'var(--font)', fontSize: '13px', outline: 'none', cursor: 'pointer'
            }}
          >
            {STATUS_OPTIONS.map(o => <option key={o} value={o}>{o === 'All' ? 'All statuses' : o}</option>)}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSort(e.target.value)}
            style={{
              padding: '7px 10px', borderRadius: '8px', border: '1px solid var(--border)',
              background: 'var(--bg-overlay)', color: 'var(--text-primary)',
              fontFamily: 'var(--font)', fontSize: '13px', outline: 'none', cursor: 'pointer'
            }}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>Sort: {o.label}</option>)}
          </select>

          <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginLeft: 'auto' }}>
            {filtered.length} zone{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Zone', 'Water level', 'Trajectory (6h)', 'Rainfall', 'River flow', 'Risk score', 'Trend', 'Status', ''].map(h => (
                  <th
                    key={h}
                    style={{
                      padding: '11px 16px', textAlign: 'left',
                      fontSize: '11px', fontWeight: 600, color: 'var(--text-tertiary)',
                      letterSpacing: '0.03em', background: 'var(--bg-overlay)',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((loc, i) => {
                const r = loc.currentReading;
                const risk = loc.risk;
                return (
                  <tr
                    key={loc.id}
                    style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none', transition: 'background 0.1s ease' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(128,128,128,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '13px 16px', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: risk.color, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{loc.zone}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{loc.name}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                      {r.water_level.toFixed(2)} m
                      <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 400 }}>
                        Limit {loc.critical_level} m
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px', verticalAlign: 'middle' }}>
                      <Sparkline history={loc.history} color={risk.color} />
                    </td>
                    <td style={{ padding: '13px 16px', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                      {Math.round(r.rainfall)} mm/hr
                    </td>
                    <td style={{ padding: '13px 16px', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                      {Math.round(r.river_flow)} m³/s
                    </td>
                    <td style={{ padding: '13px 16px', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '48px', height: '4px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
                          <div style={{ width: `${risk.riskScore}%`, height: '100%', background: risk.color, borderRadius: '99px' }} />
                        </div>
                        <strong style={{ color: risk.color }}>{risk.riskScore}</strong>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendIcon trend={risk.trend} />
                        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{risk.trend}</span>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span className={`badge badge-${risk.status.toLowerCase()}`}>{risk.status}</span>
                    </td>
                    <td style={{ padding: '13px 16px', textAlign: 'right' }}>
                      <button
                        className="btn btn-default btn-sm"
                        onClick={() => { if (onSelectLocation) onSelectLocation(loc); onNavigate('map'); }}
                        style={{ gap: '4px' }}
                      >
                        Map <ArrowRight size={11} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
