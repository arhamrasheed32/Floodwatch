import React from 'react';
import { TrendingUp, TrendingDown, Minus, RotateCcw, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { DEFAULT_RISK_WEIGHTS } from '../../services/riskEngine';

const FACTORS = [
  { key: 'waterLevel',  label: 'Water level capacity',  weightKey: 'waterLevel',  scoreKey: 'waterScore',    color: 'var(--accent)',   min: 10, max: 70 },
  { key: 'rainfall',   label: 'Precipitation intensity', weightKey: 'rainfall',   scoreKey: 'rainfallScore', color: '#818cf8',         min: 10, max: 70 },
  { key: 'riverFlow',  label: 'River discharge flow',    weightKey: 'riverFlow',  scoreKey: 'flowScore',     color: '#60a5fa',         min: 5,  max: 50 },
  { key: 'trend',      label: 'Rate of climb trend',     weightKey: 'trend',      scoreKey: 'trendScore',    color: 'var(--amber)',    min: 5,  max: 40 },
];

export default function RiskIntelligenceView({ processedLocations = [], riskWeights, setRiskWeights, selectedZone, onSelectZone }) {
  const loc = selectedZone || processedLocations[0] || {};
  const risk = loc.risk || {};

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

  const TrendIcon = risk.trend === 'RISING' ? TrendingUp : risk.trend === 'FALLING' ? TrendingDown : Minus;
  const trendColor = risk.trend === 'RISING' ? 'var(--red)' : risk.trend === 'FALLING' ? 'var(--green)' : 'var(--text-tertiary)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Risk summary with contextual zone selector */}
      <div className="card" style={{ padding: '20px', borderLeft: `3px solid ${risk.color || 'var(--accent)'}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            {/* Top row: Zone selector + badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
              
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

              <span className={`badge badge-${(risk.status || 'NORMAL').toLowerCase()}`}>{risk.status || 'NORMAL'}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <TrendIcon size={13} color={trendColor} />
                <span style={{ fontSize: '12px', color: trendColor, fontWeight: 500 }}>
                  {risk.trend || 'STABLE'}
                </span>
              </div>
            </div>

            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              {loc.name} — {loc.zone}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', maxWidth: '520px' }}>
              {risk.trajectoryText}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Composite score</div>
            <div style={{ fontSize: '32px', fontWeight: 700, color: risk.color, letterSpacing: '-0.04em', lineHeight: 1 }}>
              {risk.riskScore}
              <span style={{ fontSize: '16px', color: 'var(--text-tertiary)', fontWeight: 400 }}>/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two columns: factors + weights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>

        {/* Factors breakdown */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Contributing factors</div>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '1px' }}>Score breakdown by variable</div>
          </div>
          <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {FACTORS.map(f => {
              const score = risk[f.scoreKey] ?? 0;
              return (
                <div key={f.key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: f.color }} />
                      <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                        {f.label}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '12px' }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>w: {riskWeights[f.weightKey]}%</span>
                      <strong style={{ color: f.color, minWidth: '40px', textAlign: 'right' }}>{score}/100</strong>
                    </div>
                  </div>
                  <div style={{ height: '5px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${score}%`, height: '100%', background: f.color,
                      borderRadius: '99px', transition: 'width 0.4s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weight configurator */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Model weights</div>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '1px' }}>Adjust risk formula parameters</div>
            </div>
            <button className="btn btn-default btn-sm" onClick={() => setRiskWeights(DEFAULT_RISK_WEIGHTS)} style={{ gap: '4px' }}>
              <RotateCcw size={12} /> Reset
            </button>
          </div>
          <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {FACTORS.map(f => (
              <div key={f.key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)' }}>{f.label}</span>
                  <strong style={{ fontSize: '12px', color: f.color }}>{riskWeights[f.weightKey]}%</strong>
                </div>
                <input
                  type="range"
                  min={f.min} max={f.max}
                  value={riskWeights[f.weightKey]}
                  onChange={e => setRiskWeights(p => ({ ...p, [f.weightKey]: parseInt(e.target.value) }))}
                  style={{ width: '100%', accentColor: f.color, cursor: 'pointer' }}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* All zones risk table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>All zones</div>
        </div>
        {processedLocations.map((l, i) => (
          <div
            key={l.id}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 18px',
              borderBottom: i < processedLocations.length - 1 ? '1px solid var(--border)' : 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: l.risk.color }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{l.zone}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{l.name}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '100px', height: '4px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{ width: `${l.risk.riskScore}%`, height: '100%', background: l.risk.color, borderRadius: '99px' }} />
              </div>
              <span className={`badge badge-${l.risk.status.toLowerCase()}`}>{l.risk.status}</span>
              <strong style={{ fontSize: '14px', color: l.risk.color, width: '30px', textAlign: 'right' }}>
                {l.risk.riskScore}
              </strong>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
