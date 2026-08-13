import React from 'react';
import { Sliders, Cpu, RotateCcw, Check, TrendingUp, TrendingDown, Minus, ShieldAlert } from 'lucide-react';
import { DEFAULT_RISK_WEIGHTS } from '../../services/riskEngine';

export default function RiskIntelligenceView({ processedLocations, riskWeights, setRiskWeights, selectedZone }) {
  const currentLoc = selectedZone || processedLocations[0];
  const risk = currentLoc.risk;

  const handleReset = () => {
    setRiskWeights(DEFAULT_RISK_WEIGHTS);
  };

  const updateWeight = (key, value) => {
    setRiskWeights(prev => ({
      ...prev,
      [key]: parseInt(value, 10)
    }));
  };

  let TrendIcon = Minus;
  if (risk.trend === 'RISING') TrendIcon = TrendingUp;
  else if (risk.trend === 'FALLING') TrendIcon = TrendingDown;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      
      {/* 1. CURRENT RISK INTELLIGENCE SUMMARY HERO */}
      <div className="glass-panel" style={{ padding: '24px', borderColor: `${risk.color}50`, background: `linear-gradient(135deg, rgba(15,23,42,0.95) 0%, ${risk.color}15 100%)` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Cpu size={20} color="#06B6D4" />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#38BDF8', letterSpacing: '0.08em' }}>
                CLOUD PREDICTIVE RISK ENGINE — {currentLoc.zone.toUpperCase()} ({currentLoc.name})
              </span>
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff', margin: 0, marginBottom: '6px' }}>
              Current Risk Assessment: {risk.status}
            </h2>

            <p style={{ fontSize: '0.88rem', color: '#94A3B8', margin: 0, maxWidth: '700px' }}>
              {risk.trajectoryText}
            </p>
          </div>

          <div style={{ background: 'rgba(15,23,42,0.85)', border: `1px solid ${risk.color}50`, borderRadius: '16px', padding: '16px 24px', textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>COMPOSITE RISK SCORE</div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: risk.color, lineHeight: 1 }}>
              {risk.riskScore} <span style={{ fontSize: '1.1rem', color: '#64748B' }}>/ 100</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
              <TrendIcon size={14} color={risk.color} /> Trend: <strong>{risk.trend}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. RISK CONTRIBUTING FACTORS BREAKDOWN */}
      <div className="glass-panel" style={{ padding: '22px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>
          📊 Multi-Variable Risk Contributing Factors
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Factor 1: Water Level */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span style={{ color: '#06B6D4', fontWeight: 700 }}>💧 Water Level Capacity Ratio (Weight: {riskWeights.waterLevel}%)</span>
              <strong style={{ color: '#fff' }}>Score: {risk.waterScore}/100</strong>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${risk.waterScore}%`, height: '100%', background: '#06B6D4', transition: 'width 0.3s ease' }} />
            </div>
          </div>

          {/* Factor 2: Rainfall */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span style={{ color: '#A855F7', fontWeight: 700 }}>🌧️ Precipitation Intensity (Weight: {riskWeights.rainfall}%)</span>
              <strong style={{ color: '#fff' }}>Score: {risk.rainfallScore}/100</strong>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${risk.rainfallScore}%`, height: '100%', background: '#A855F7', transition: 'width 0.3s ease' }} />
            </div>
          </div>

          {/* Factor 3: River Flow */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span style={{ color: '#3B82F6', fontWeight: 700 }}>🌊 River Discharge Flow Rate (Weight: {riskWeights.riverFlow}%)</span>
              <strong style={{ color: '#fff' }}>Score: {risk.flowScore}/100</strong>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${risk.flowScore}%`, height: '100%', background: '#3B82F6', transition: 'width 0.3s ease' }} />
            </div>
          </div>

          {/* Factor 4: Trend */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span style={{ color: '#F59E0B', fontWeight: 700 }}>📈 Rate of Climb Historical Trend (Weight: {riskWeights.trend}%)</span>
              <strong style={{ color: '#fff' }}>Score: {risk.trendScore}/100</strong>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${risk.trendScore}%`, height: '100%', background: '#F59E0B', transition: 'width 0.3s ease' }} />
            </div>
          </div>

        </div>
      </div>

      {/* 3. CONFIGURE RISK MODEL SECTION */}
      <div className="glass-panel" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              ⚙️ Configure Risk Model Weights
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '2px' }}>
              Adjust factor weightings to re-calibrate cloud predictive risk scoring live
            </p>
          </div>

          <button className="btn-secondary" onClick={handleReset} style={{ fontSize: '0.78rem', padding: '6px 12px' }}>
            <RotateCcw size={13} /> Reset Defaults
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#06B6D4' }}>Water Level Weight (w₁)</span>
              <strong style={{ color: '#fff' }}>{riskWeights.waterLevel}%</strong>
            </div>
            <input type="range" min="10" max="70" value={riskWeights.waterLevel} onChange={(e) => updateWeight('waterLevel', e.target.value)} style={{ width: '100%', accentColor: '#06B6D4' }} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#A855F7' }}>Rainfall Volume Weight (w₂)</span>
              <strong style={{ color: '#fff' }}>{riskWeights.rainfall}%</strong>
            </div>
            <input type="range" min="10" max="70" value={riskWeights.rainfall} onChange={(e) => updateWeight('rainfall', e.target.value)} style={{ width: '100%', accentColor: '#A855F7' }} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#3B82F6' }}>River Flow Rate Weight (w₃)</span>
              <strong style={{ color: '#fff' }}>{riskWeights.riverFlow}%</strong>
            </div>
            <input type="range" min="5" max="50" value={riskWeights.riverFlow} onChange={(e) => updateWeight('riverFlow', e.target.value)} style={{ width: '100%', accentColor: '#3B82F6' }} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#F59E0B' }}>Rate of Climb Weight (w₄)</span>
              <strong style={{ color: '#fff' }}>{riskWeights.trend}%</strong>
            </div>
            <input type="range" min="5" max="40" value={riskWeights.trend} onChange={(e) => updateWeight('trend', e.target.value)} style={{ width: '100%', accentColor: '#F59E0B' }} />
          </div>

        </div>
      </div>

    </div>
  );
}
