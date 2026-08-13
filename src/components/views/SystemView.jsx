import React from 'react';
import { Database, Server, Cpu, Lock, Sun, CloudRain, TrendingDown } from 'lucide-react';
import confetti from 'canvas-confetti';

const SERVICES = [
  { name: 'PostgreSQL',    icon: Database, latency: '12ms', desc: 'Managed relational DB — locations, readings, alerts' },
  { name: 'REST API',      icon: Server,   latency: '8ms',  desc: 'PostgREST auto-generated HTTP endpoints' },
  { name: 'Edge Functions',icon: Cpu,      latency: '15ms', desc: 'Serverless flood risk scoring functions' },
  { name: 'Auth & IAM',    icon: Lock,     latency: '10ms', desc: 'Session management & Row Level Security' },
];

const MODES = [
  {
    id: 'normal',
    label: 'Normal flow',
    desc: 'Baseline micro-fluctuations',
    icon: Sun,
    color: 'var(--amber)',
  },
  {
    id: 'storm',
    label: 'Heavy storm',
    desc: 'Rapid surge (+0.25 m/tick)',
    icon: CloudRain,
    color: 'var(--red)',
    onSelect: () => confetti({ particleCount: 60, spread: 80, origin: { y: 0.8 } }),
  },
  {
    id: 'receding',
    label: 'Receding waters',
    desc: 'Levels drop, risk falls',
    icon: TrendingDown,
    color: 'var(--green)',
  },
];

export default function SystemView({ simulationMode, setSimulationMode, processedLocations }) {
  const totalReadings = processedLocations.reduce((a, l) => a + l.history.length, 0) * 12;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Cloud services */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Supabase cloud services</div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '1px' }}>All systems operational</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={i}
                style={{
                  padding: '18px',
                  borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none',
                  borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    background: 'var(--accent-dim)', border: '1px solid rgba(34,211,238,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Icon size={15} color="var(--accent)" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'block' }} />
                    <span style={{ fontSize: '11px', color: 'var(--green)', fontWeight: 600 }}>Operational</span>
                  </div>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '3px' }}>
                  {svc.name}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginBottom: '10px', lineHeight: 1.4 }}>
                  {svc.desc}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Latency</span>
                  <strong style={{ fontSize: '12px', color: 'var(--green)' }}>{svc.latency}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics strip */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {[
            { label: 'Last sync', value: 'Just now', sub: '4s polling interval' },
            { label: 'Readings processed', value: `${totalReadings}`, sub: 'Total ingested this session' },
            { label: 'Risk engine', value: '100%', sub: 'Edge function health' },
          ].map((m, i) => (
            <div
              key={i}
              style={{
                padding: '16px 20px',
                borderRight: i < 2 ? '1px solid var(--border)' : 'none'
              }}
            >
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginBottom: '4px' }}>{m.label}</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: '2px' }}>
                {m.value}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stream simulator */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Stream simulator</div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '1px' }}>
            Trigger environmental scenarios to test real-time risk escalation
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0', padding: '16px', gap: '10px' }}>
          {MODES.map(mode => {
            const Icon = mode.icon;
            const active = simulationMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => { setSimulationMode(mode.id); mode.onSelect?.(); }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  padding: '16px', borderRadius: '10px', cursor: 'pointer',
                  border: active ? `1px solid ${mode.color}` : '1px solid var(--border)',
                  background: active ? `rgba(${mode.color === 'var(--red)' ? '185,28,28' : mode.color === 'var(--green)' ? '21,128,61' : '180,83,9'},0.07)` : 'var(--bg-overlay)',
                  fontFamily: 'var(--font)', textAlign: 'left',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <Icon size={18} color={active ? mode.color : 'var(--text-tertiary)'} style={{ marginBottom: '10px' }} />
                <div style={{ fontSize: '13px', fontWeight: 600, color: active ? mode.color : 'var(--text-primary)', marginBottom: '3px' }}>
                  {mode.label}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', lineHeight: 1.4 }}>
                  {mode.desc}
                </div>
                {active && (
                  <div style={{
                    marginTop: '10px', fontSize: '10px', fontWeight: 700,
                    color: mode.color, letterSpacing: '0.05em',
                    padding: '2px 6px', borderRadius: '4px',
                    background: `rgba(${mode.color === 'var(--red)' ? '185,28,28' : mode.color === 'var(--green)' ? '21,128,61' : '180,83,9'},0.12)`
                  }}>
                    ACTIVE
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
