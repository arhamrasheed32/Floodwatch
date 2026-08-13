import React from 'react';
import { Database, Server, Cpu, Lock, Cloud, CheckCircle2, Play, Sun, CloudRain, Zap, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SystemView({ simulationMode, setSimulationMode, processedLocations }) {
  const cloudServices = [
    { name: 'Supabase PostgreSQL Database', status: 'OPERATIONAL', icon: Database, latency: '12ms', info: 'Managed relational table instance (locations, readings, alerts)' },
    { name: 'Supabase PostgREST API Engine', status: 'OPERATIONAL', icon: Server, latency: '8ms', info: 'Auto-generated RESTful HTTP ingestion endpoints' },
    { name: 'Supabase Edge Functions', status: 'OPERATIONAL', icon: Cpu, latency: '15ms', info: 'Serverless weighted flood risk algorithm computing scores' },
    { name: 'Supabase Auth & IAM', status: 'OPERATIONAL', icon: Lock, latency: '10ms', info: 'User session authentication & Row Level Security (RLS)' },
  ];

  const totalReadingsProcessed = processedLocations.reduce((acc, l) => acc + l.history.length, 0) * 12;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      
      {/* Header */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <Cloud size={22} color="#06B6D4" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', margin: 0 }}>
            Supabase Cloud Infrastructure & Stream Simulator
          </h3>
        </div>
        <p style={{ fontSize: '0.82rem', color: '#94A3B8', margin: 0 }}>
          Real-time system operational status diagnostics & telemetry stream control engine
        </p>
      </div>

      {/* Cloud Services Status Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {cloudServices.map((svc, idx) => {
          const IconComp = svc.icon;
          return (
            <div key={idx} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '8px', borderRadius: '10px' }}>
                    <IconComp size={20} color="#06B6D4" />
                  </div>
                  <span className="badge badge-safe" style={{ fontSize: '0.7rem' }}>
                    ● {svc.status}
                  </span>
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
                  {svc.name}
                </h4>

                <p style={{ fontSize: '0.78rem', color: '#94A3B8', margin: 0 }}>
                  {svc.info}
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '10px', marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748B' }}>
                <span>Latency: <strong style={{ color: '#34D399' }}>{svc.latency}</strong></span>
                <span>HTTP 200 OK</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stream Metrics Banner */}
      <div className="glass-panel" style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>LAST SYNCHRONIZATION</span>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginTop: '2px' }}>Just now (4s loop)</h4>
        </div>
        <div>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>RECORDS PROCESSED</span>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#06B6D4', marginTop: '2px' }}>{totalReadingsProcessed} Readings</h4>
        </div>
        <div>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>EDGE RISK ENGINE STATUS</span>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#34D399', marginTop: '2px' }}>Active (100% Health)</h4>
        </div>
      </div>

      {/* STREAM SIMULATOR CONTROL PANEL */}
      <div className="glass-panel" style={{ padding: '24px', border: '1px solid rgba(6, 182, 212, 0.4)', background: 'rgba(15, 23, 42, 0.85)' }}>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Play size={20} color="#06B6D4" /> Telemetry Stream Simulation Engine
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginTop: '2px' }}>
            Trigger environmental scenarios to test real-time cloud risk escalation & alert generation
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
          
          <button 
            className={`btn-secondary ${simulationMode === 'normal' ? 'active' : ''}`}
            onClick={() => setSimulationMode('normal')}
            style={{ padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', textAlign: 'center' }}
          >
            <Sun size={24} color="#FBBF24" />
            <strong style={{ fontSize: '0.95rem' }}>Normal Water Flow</strong>
            <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Micro fluctuations around baseline limits</span>
          </button>

          <button 
            className={`btn-danger ${simulationMode === 'storm' ? 'active' : ''}`}
            onClick={() => {
              setSimulationMode('storm');
              confetti({ particleCount: 60, spread: 80, origin: { y: 0.8 } });
            }}
            style={{ padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', textAlign: 'center' }}
          >
            <CloudRain size={24} color="#fff" />
            <strong style={{ fontSize: '0.95rem' }}>TRIGGER HEAVY STORM</strong>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>Rapid surge (+0.25m/tick) & sirens</span>
          </button>

          <button 
            className={`btn-secondary ${simulationMode === 'receding' ? 'active' : ''}`}
            onClick={() => setSimulationMode('receding')}
            style={{ padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', textAlign: 'center' }}
          >
            <Zap size={24} color="#06B6D4" />
            <strong style={{ fontSize: '0.95rem' }}>Receding Waters</strong>
            <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Water levels drop & risk recedes</span>
          </button>

        </div>
      </div>

    </div>
  );
}
