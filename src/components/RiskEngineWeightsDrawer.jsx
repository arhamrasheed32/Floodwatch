import React from 'react';
import { Sliders, X, RotateCcw, Check } from 'lucide-react';
import { DEFAULT_RISK_WEIGHTS } from '../services/riskEngine';

export default function RiskEngineWeightsDrawer({ isOpen, onClose, weights, setWeights }) {
  if (!isOpen) return null;

  const handleReset = () => {
    setWeights(DEFAULT_RISK_WEIGHTS);
  };

  const updateWeight = (key, value) => {
    setWeights(prev => ({
      ...prev,
      [key]: parseInt(value, 10)
    }));
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '520px', padding: '24px', background: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sliders size={22} color="#06B6D4" />
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                Cloud Risk Engine Configurator
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Adjust multi-variable weights for flood probability score
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Sliders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '24px' }}>
          
          {/* Slider 1: Water Level */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#06B6D4' }}>💧 Water Level Weight (w₁)</span>
              <strong style={{ color: '#fff' }}>{weights.waterLevel}%</strong>
            </div>
            <input 
              type="range" 
              min="10" 
              max="70" 
              value={weights.waterLevel} 
              onChange={(e) => updateWeight('waterLevel', e.target.value)}
              style={{ width: '100%', accentColor: '#06B6D4', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 2: Rainfall */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#A855F7' }}>🌧️ Rainfall Volume Weight (w₂)</span>
              <strong style={{ color: '#fff' }}>{weights.rainfall}%</strong>
            </div>
            <input 
              type="range" 
              min="10" 
              max="70" 
              value={weights.rainfall} 
              onChange={(e) => updateWeight('rainfall', e.target.value)}
              style={{ width: '100%', accentColor: '#A855F7', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 3: River Flow */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#3B82F6' }}>🌊 River Flow Rate Weight (w₃)</span>
              <strong style={{ color: '#fff' }}>{weights.riverFlow}%</strong>
            </div>
            <input 
              type="range" 
              min="5" 
              max="50" 
              value={weights.riverFlow} 
              onChange={(e) => updateWeight('riverFlow', e.target.value)}
              style={{ width: '100%', accentColor: '#3B82F6', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 4: Trend */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 600 }}>
              <span style={{ color: '#F59E0B' }}>📈 Rate of Climb Trend Weight (w₄)</span>
              <strong style={{ color: '#fff' }}>{weights.trend}%</strong>
            </div>
            <input 
              type="range" 
              min="5" 
              max="40" 
              value={weights.trend} 
              onChange={(e) => updateWeight('trend', e.target.value)}
              style={{ width: '100%', accentColor: '#F59E0B', cursor: 'pointer' }}
            />
          </div>

        </div>

        {/* Formula Math Box */}
        <div style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', marginBottom: '20px', fontSize: '0.78rem', color: '#94A3B8' }}>
          <strong>Formula:</strong> RiskScore = (WaterLevel × {weights.waterLevel}% + Rainfall × {weights.rainfall}% + Flow × {weights.riverFlow}% + Trend × {weights.trend}%) / 100
        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button className="btn-secondary" onClick={handleReset} style={{ fontSize: '0.8rem' }}>
            <RotateCcw size={14} /> Reset Defaults
          </button>
          <button className="btn-primary" onClick={onClose} style={{ fontSize: '0.8rem' }}>
            <Check size={14} /> Apply Risk Engine Weights
          </button>
        </div>

      </div>
    </div>
  );
}
