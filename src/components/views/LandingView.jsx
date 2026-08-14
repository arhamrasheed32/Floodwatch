import React, { useState, useEffect } from 'react';
import {
  Waves,
  ArrowRight,
  ShieldAlert,
  Activity,
  Cpu,
  MapPin,
  Radio,
  Bell,
  Sparkles,
  Zap,
  CheckCircle2,
  ChevronRight,
  Layers,
  Database,
  BarChart3,
  Globe,
  Sliders,
  Volume2,
  Play,
  Pause,
  AlertTriangle,
  Server,
  CloudLightning,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { playAlertSound } from '../../services/notificationService';

function LiveFlowingHydrographCanvas({ avgWater = '5.81' }) {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let phase1 = 0;
    let phase2 = 0;
    let pulseT = 0;

    // Drifting current particles
    const particles = Array.from({ length: 32 }, () => ({
      x: Math.random() * 800,
      y: 50 + Math.random() * 90,
      speed: 0.9 + Math.random() * 1.6,
      size: 1 + Math.random() * 2.2,
      opacity: 0.25 + Math.random() * 0.6
    }));

    const render = () => {
      const width = (canvas.width = canvas.offsetWidth);
      const height = (canvas.height = canvas.offsetHeight);

      ctx.clearRect(0, 0, width, height);

      // Background radial depth gradient
      const bgGrad = ctx.createRadialGradient(width / 2, height * 0.85, 10, width / 2, height / 2, width * 0.8);
      bgGrad.addColorStop(0, 'rgba(6, 182, 212, 0.14)');
      bgGrad.addColorStop(0.5, 'rgba(4, 10, 22, 0.92)');
      bgGrad.addColorStop(1, 'rgba(2, 6, 14, 0.99)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // ─── 1. Grid Reference Lines ────────────────────────
      // Critical Limit (Red dashed)
      const critY = height * 0.22;
      ctx.beginPath();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
      ctx.lineWidth = 1;
      ctx.moveTo(0, critY);
      ctx.lineTo(width, critY);
      ctx.stroke();

      // Warning Limit (Amber dashed)
      const warnY = height * 0.46;
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
      ctx.moveTo(0, warnY);
      ctx.lineTo(width, warnY);
      ctx.stroke();

      // Nominal Base (Faint Cyan dashed)
      const nomY = height * 0.72;
      ctx.beginPath();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.moveTo(0, nomY);
      ctx.lineTo(width, nomY);
      ctx.stroke();
      ctx.setLineDash([]); // Reset dash

      // ─── 2. Drifting Water Current Particles ─────────────
      particles.forEach(p => {
        p.x += p.speed;
        if (p.x > width + 10) {
          p.x = -10;
          p.y = 40 + Math.random() * (height - 50);
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${p.opacity * 0.7})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#38bdf8';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // ─── 3. Wave 1: Deep Indigo/Purple Secondary Flow ───
      const wave1Y = (x) => {
        return height * 0.64 +
          Math.sin(x * 0.007 + phase1) * 22 +
          Math.cos(x * 0.003 + phase1 * 0.6) * 12;
      };

      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 4) {
        ctx.lineTo(x, wave1Y(x));
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const wave1Grad = ctx.createLinearGradient(0, height * 0.3, 0, height);
      wave1Grad.addColorStop(0, 'rgba(129, 140, 248, 0.35)');
      wave1Grad.addColorStop(1, 'rgba(49, 46, 129, 0.02)');
      ctx.fillStyle = wave1Grad;
      ctx.fill();

      // Wave 1 outline
      ctx.beginPath();
      for (let x = 0; x <= width; x += 4) {
        if (x === 0) ctx.moveTo(x, wave1Y(x));
        else ctx.lineTo(x, wave1Y(x));
      }
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.75)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // ─── 4. Wave 2: Primary Dynamic Cyan-Emerald Surge ──
      const wave2Y = (x) => {
        return height * 0.54 +
          Math.sin(x * 0.008 + phase2) * 26 +
          Math.sin(x * 0.004 + phase2 * 1.3) * 14;
      };

      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 3) {
        ctx.lineTo(x, wave2Y(x));
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const wave2Grad = ctx.createLinearGradient(0, height * 0.1, 0, height);
      wave2Grad.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
      wave2Grad.addColorStop(0.45, 'rgba(16, 185, 129, 0.25)');
      wave2Grad.addColorStop(1, 'rgba(2, 6, 23, 0.05)');
      ctx.fillStyle = wave2Grad;
      ctx.fill();

      // Wave 2 glowing crest
      ctx.beginPath();
      for (let x = 0; x <= width; x += 3) {
        if (x === 0) ctx.moveTo(x, wave2Y(x));
        else ctx.lineTo(x, wave2Y(x));
      }
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.8;
      ctx.shadowBlur = 14;
      ctx.shadowColor = '#38bdf8';
      ctx.stroke();
      ctx.shadowBlur = 0;

      // ─── 5. Floating Sensor Buoy Nodes ──────────────────
      const nodes = [
        { x: width * 0.22, color: '#34d399', label: 'BUOY 01' },
        { x: width * 0.58, color: '#38bdf8', label: 'RADAR 02' },
        { x: width * 0.88, color: '#f43f5e', label: 'ESTUARY 03' }
      ];

      nodes.forEach((node) => {
        const ny = wave2Y(node.x);

        // Expanding radar beacon ring
        const ringRadius = 6 + (pulseT % 22);
        const ringOpacity = Math.max(0, 1 - ringRadius / 28);
        ctx.beginPath();
        ctx.arc(node.x, ny, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = node.color;
        ctx.globalAlpha = ringOpacity;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.globalAlpha = 1.0;

        // Solid center core
        ctx.beginPath();
        ctx.arc(node.x, ny, 5, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = node.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Inner white nucleus
        ctx.beginPath();
        ctx.arc(node.x, ny, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      });

      // Flow speed animation
      phase1 += 0.024;
      phase2 += 0.038;
      pulseT += 0.45;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      height: '170px',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      marginBottom: '20px',
      border: '1px solid rgba(56, 189, 248, 0.25)',
      boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.7)'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block'
        }}
      />

      {/* Threshold Badges */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '16px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 12px',
        borderRadius: '999px',
        background: 'rgba(239, 68, 68, 0.2)',
        border: '1px solid rgba(239, 68, 68, 0.45)',
        backdropFilter: 'blur(8px)'
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 6px #ef4444' }} className="pulse-dot" />
        <span style={{ fontSize: '11px', color: '#fca5a5', fontWeight: 700, fontFamily: 'monospace' }}>
          7.80m CRITICAL CREST THRESHOLD
        </span>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '16px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 14px',
        borderRadius: '999px',
        background: 'rgba(6, 182, 212, 0.2)',
        border: '1px solid rgba(6, 182, 212, 0.45)',
        backdropFilter: 'blur(8px)'
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 6px #38bdf8' }} />
        <span style={{ fontSize: '11px', color: '#7dd3fc', fontWeight: 700, fontFamily: 'monospace' }}>
          LIVE MEAN: {avgWater}m (FLOWING)
        </span>
      </div>
    </div>
  );
}

export default function LandingView({ onNavigate, processedLocations = [], alerts = [] }) {
  const [activeTab, setActiveTab] = useState('first-responders');
  
  // Compute live overview numbers first
  const totalSensors = processedLocations.length || 6;
  const criticalCount = processedLocations.filter(l => l.risk?.status === 'CRITICAL').length;
  const avgWater = processedLocations.length > 0
    ? (processedLocations.reduce((acc, l) => acc + (l.currentReading?.water_level || 0), 0) / processedLocations.length).toFixed(2)
    : '4.20';

  // Interactive Simulator Slider in Bento Card 1
  const [simWaterLevel, setSimWaterLevel] = useState(4.35);
  const [isPlayingSiren, setIsPlayingSiren] = useState(false);
  const [activePipelineStep, setActivePipelineStep] = useState(1);
  const [openFaq, setOpenFaq] = useState(null);

  // Auto-cycle pipeline step for dynamic feel
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePipelineStep((prev) => (prev % 4) + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Live WebSocket Ingestion Log Simulation
  const [streamLogIndex, setStreamLogIndex] = useState(0);
  const streamLogs = [
    { zone: 'Zone A — Estuary Dam', level: `${avgWater}m`, flow: '542 m³/s', status: 'INGESTING', latency: '38ms' },
    { zone: 'Zone B — Highland Tributary', level: '6.85m', flow: '780 m³/s', status: 'HIGH SURGE', latency: '42ms' },
    { zone: 'Zone C — Central Basin', level: '3.10m', flow: '340 m³/s', status: 'NOMINAL', latency: '29ms' },
    { zone: 'Zone D — West Catchment', level: '5.80m', flow: '610 m³/s', status: 'WATCH', latency: '35ms' }
  ];

  useEffect(() => {
    const streamTimer = setInterval(() => {
      setStreamLogIndex((prev) => (prev + 1) % 4);
    }, 2200);
    return () => clearInterval(streamTimer);
  }, []);

  // Compute dynamic risk score from simulator slider
  const simCriticalLimit = 7.5;
  const simRatio = Math.min(1, simWaterLevel / simCriticalLimit);
  const simScore = Math.min(100, Math.round(simRatio * 92 + (simWaterLevel > 6 ? 12 : 0)));
  const simStatus = simScore >= 75 ? 'CRITICAL' : simScore >= 45 ? 'WARNING' : 'SAFE';

  const handleTriggerSiren = () => {
    setIsPlayingSiren(true);
    playAlertSound('CRITICAL', 0.6);
    setTimeout(() => setIsPlayingSiren(false), 2400);
  };

  const roleHighlights = {
    'first-responders': {
      title: 'For Emergency & Rescue Teams',
      subtitle: 'Real-time flood data and map locations to quickly plan and execute rescue operations.',
      tags: ['Live Flood Map', 'Instant Alerts', 'Safe Routes'],
      points: [
        'Live water height and flood severity at every river zone.',
        'Safe route guidance to reach shelters without driving through flooded roads.',
        'Instant emergency siren audio and alert management.'
      ]
    },
    'civil-defense': {
      title: 'For City Officials & Disaster Authorities',
      subtitle: 'Cloud analytics dashboard for monitoring rising rivers and issuing proactive warnings.',
      tags: ['Cloud Analytics', 'PDF Reports', 'Supabase Sync'],
      points: [
        'Automated flood risk scoring combining water height, rainfall, and river flow.',
        'Downloadable flood incident reports and executive briefings.',
        'Cloud-synced telemetry via Supabase with offline backup.'
      ]
    },
    'citizens': {
      title: 'For Citizens & Communities',
      subtitle: 'Simple, easy-to-understand flood alerts and nearby evacuation shelter information.',
      tags: ['Early Warning', 'Shelter Capacity', 'Public Safety'],
      points: [
        'Early warning notifications before riverbanks overflow.',
        'Find safe evacuation shelters with open bed capacity.',
        'View live water levels across your local neighborhood.'
      ]
    }
  };

  const pipelineSteps = [
    {
      num: 1,
      title: 'IoT River Sensors',
      desc: 'Ultrasonic and water level sensors measure river height and rainfall in real time.',
      icon: Radio,
      badge: 'Sensor Data'
    },
    {
      num: 2,
      title: 'Cloud Ingestion',
      desc: 'Sensor readings are securely transmitted to Supabase Cloud via WebSockets.',
      icon: Database,
      badge: 'Supabase Cloud'
    },
    {
      num: 3,
      title: 'Cloud Analytics',
      desc: 'Automated algorithms analyze water height, surge velocity, and flood danger levels.',
      icon: Cpu,
      badge: 'Risk Analysis'
    },
    {
      num: 4,
      title: 'Early Warning Alerts',
      desc: 'Instant sirens, visual warnings, and evacuation routes sent to authorities & citizens.',
      icon: Bell,
      badge: 'Instant Alert'
    }
  ];

  const faqs = [
    {
      q: 'How does this Flood Monitoring System work?',
      a: 'IoT sensors placed along river basins continuously measure water levels and rainfall. This data is transmitted in real time to the Supabase Cloud backend, where cloud analytics evaluate risk thresholds and trigger early warnings when water rises.'
    },
    {
      q: 'What cloud analytics are performed on the incoming sensor data?',
      a: 'The cloud analytics engine evaluates water levels, rainfall accumulation rates, and river discharge speed. It calculates composite risk scores from 0 to 100 to classify zones into Safe, Warning, or Critical danger status.'
    },
    {
      q: 'How are early warning alarms and sirens delivered?',
      a: 'When any river zone reaches a critical flood threshold, the system immediately sounds emergency audio sirens, broadcasts notifications, and marks the danger area on the live interactive map.'
    }
  ];

  return (
    <div className="landing-blue-container">
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
      
      {/* ─── 1. Apple Hero Section ──────────────────────── */}
      <section style={{
        textAlign: 'center',
        padding: '30px 20px 30px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        
        {/* Multilayer Ambient Aura Glow */}
        <div 
          className="aura-float-anim"
          style={{
            position: 'absolute',
            top: '-20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '750px',
            height: '340px',
            background: 'radial-gradient(circle at 50% 40%, rgba(56, 189, 248, 0.22) 0%, rgba(129, 140, 248, 0.12) 40%, transparent 75%)',
            filter: 'blur(70px)',
            zIndex: 0,
            pointerEvents: 'none'
          }} 
        />

        {/* Floating Pill Tag with Brand Logo */}
        <div 
          className="wave-float"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '7px 20px',
            borderRadius: '999px',
            background: 'rgba(23, 49, 86, 0.85)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '26px',
            position: 'relative',
            zIndex: 1,
            backdropFilter: 'blur(16px)'
          }}
        >
          <img
            src="/logo.jpg"
            alt="FloodWatch"
            style={{ width: '18px', height: '18px', borderRadius: '4px', objectFit: 'contain', background: '#fff' }}
          />
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>FloodWatch</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>•</span>
          <span style={{ color: '#cbd5e1' }}>Flood Monitoring System using Cloud Analytics</span>
        </div>

        {/* Main Headline with Apple Shimmer */}
        <h1 style={{
          fontSize: 'clamp(34px, 5.8vw, 62px)',
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1.08,
          color: '#ffffff',
          maxWidth: '920px',
          marginBottom: '20px',
          position: 'relative',
          zIndex: 1
        }}>
          Flood Monitoring System. <br />
          <span className="text-gradient-shimmer">
            Powered by Cloud Analytics.
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(15px, 1.8vw, 19px)',
          lineHeight: 1.6,
          color: '#cbd5e1',
          maxWidth: '720px',
          marginBottom: '36px',
          position: 'relative',
          zIndex: 1
        }}>
          Real-time river water level tracking, Supabase cloud data ingestion, 
          and automated early warning alerts to keep communities safe.
        </p>

        {/* Hero Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
          marginBottom: '40px'
        }}>
          <button
            onClick={() => onNavigate('overview')}
            className="btn btn-primary btn-lg"
            style={{
              padding: '13px 30px',
              fontSize: '15px',
              fontWeight: 700,
              borderRadius: '999px',
              background: '#38bdf8',
              color: '#030712',
              border: 'none',
              boxShadow: '0 8px 24px rgba(56,189,248,0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
          >
            Open Live Dashboard
            <ArrowRight size={17} />
          </button>

          <button
            onClick={() => onNavigate('map')}
            className="btn btn-default btn-lg"
            style={{
              padding: '13px 28px',
              fontSize: '15px',
              fontWeight: 600,
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.12)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Globe size={16} color="#38bdf8" />
            <span>View Flood Map</span>
          </button>
        </div>

        {/* ─── Cinematic Hero Water Immersion Banner ────────── */}
        <div className="glass-panel" style={{
          width: '100%',
          maxWidth: '1020px',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '28px',
          border: '1px solid var(--border)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)'
        }}>
          <div style={{ position: 'relative', height: '340px', width: '100%' }}>
            <img
              src="/hero-bg.png"
              alt="River Hydrometric Monitoring"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 40%',
                filter: 'brightness(0.85) contrast(1.1)'
              }}
            />
            {/* Dark & Accent Gradient Overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.7) 70%, var(--bg-surface) 100%)'
            }} />

            {/* Overlaid Badges and Live Telemetry Bar */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              right: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(10,10,10,0.75)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 600
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }} className="pulse-dot" />
                <span>CLOUD TELEMETRY ACTIVE</span>
              </div>

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(10,10,10,0.75)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#ededed',
                fontSize: '12px'
              }}>
                <span>IoT Sensor Grid <strong>ONLINE</strong></span>
                <span style={{ opacity: 0.4 }}>|</span>
                <span>Supabase Sync: <strong>38ms</strong></span>
              </div>
            </div>

            {/* Bottom Caption inside image */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '24px',
              right: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '14px'
            }}>
              <div>
                <div style={{ fontSize: '20px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                  Real-Time River Basin Monitoring
                </div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', textShadow: '0 1px 4px rgba(0,0,0,0.8)', marginTop: '2px' }}>
                  Ultrasonic and water level sensors transmitting data 24/7 to the cloud.
                </div>
              </div>

              <button
                onClick={() => onNavigate('map')}
                className="btn btn-primary btn-sm"
                style={{ borderRadius: '999px', padding: '7px 16px', gap: '6px' }}
              >
                View Sensor Pins <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* ─── Hero Interactive Hydrograph Canvas Preview ─── */}
        <div style={{
          width: '100%',
          maxWidth: '1020px',
          padding: '24px',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          zIndex: 1,
          textAlign: 'left',
          background: 'linear-gradient(180deg, rgba(8, 14, 26, 0.92) 0%, rgba(5, 10, 20, 0.96) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.28)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(6, 182, 212, 0.08)',
          backdropFilter: 'blur(20px)'
        }}>
          {/* Top Iridescent Glow Accent Bar */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: '30px',
            right: '30px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #38bdf8 25%, #818cf8 50%, #34d399 75%, transparent 100%)',
            borderRadius: '2px'
          }} />

          {/* Glass Header Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '14px',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)' }} />
              <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f59e0b', boxShadow: '0 0 8px rgba(245, 158, 11, 0.6)' }} />
              <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px rgba(16, 185, 129, 0.6)' }} />
              <span style={{ fontSize: '12px', color: '#94a3b8', marginLeft: '10px', fontFamily: 'monospace' }}>
                live-telemetry.floodwatch.cloud • <span style={{ color: '#34d399' }}>6 sensors online</span>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#34d399',
                fontSize: '11px',
                fontWeight: 700
              }}>
                <Zap size={11} color="#34d399" /> 4.0s Ingestion Loop
              </span>
              <button 
                onClick={() => onNavigate('overview')}
                className="btn btn-default btn-sm"
                style={{
                  fontSize: '11px',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                Dashboard <ChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* 60fps Real Flowing Hydrograph Wave Visualizer */}
          <LiveFlowingHydrographCanvas avgWater={avgWater} />

          {/* 3 Distinct High-Contrast Multi-Color Metric Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px'
          }}>
            {/* Card 1: Emerald Sensor Array */}
            <div style={{
              padding: '16px 18px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.08) 0%, rgba(6, 14, 24, 0.85) 100%)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: '#86efac', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Hydrographic Nodes
                </span>
                <span style={{
                  fontSize: '10px', fontWeight: 700, color: '#22c55e',
                  padding: '2px 8px', borderRadius: '999px',
                  background: 'rgba(34, 197, 94, 0.18)', border: '1px solid rgba(34, 197, 94, 0.3)'
                }}>
                  ● LIVE
                </span>
              </div>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', marginTop: '6px' }}>
                {totalSensors} <span style={{ fontSize: '13px', fontWeight: 600, color: '#4ade80' }}>Active Nodes</span>
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
                Ultrasonic & Doppler telemetry grid
              </div>
            </div>

            {/* Card 2: Electric Cyan Flow Rate */}
            <div style={{
              padding: '16px 18px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(6, 14, 24, 0.85) 100%)',
              border: '1px solid rgba(6, 182, 212, 0.25)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: '#7dd3fc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  River Flow Rate
                </span>
                <span style={{
                  fontSize: '10px', fontWeight: 700, color: '#38bdf8',
                  padding: '2px 8px', borderRadius: '999px',
                  background: 'rgba(56, 189, 248, 0.18)', border: '1px solid rgba(56, 189, 248, 0.3)'
                }}>
                  FLOW SPEED
                </span>
              </div>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#38bdf8', marginTop: '6px' }}>
                542 <span style={{ fontSize: '14px', fontWeight: 600, color: '#cbd5e1' }}>m³/s</span>
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
                Mean discharge velocity across basin
              </div>
            </div>

            {/* Card 3: Alert Crimson Early Warning Sirens */}
            <div style={{
              padding: '16px 18px',
              borderRadius: 'var(--radius-lg)',
              background: criticalCount > 0 
                ? 'linear-gradient(180deg, rgba(239, 68, 68, 0.15) 0%, rgba(6, 14, 24, 0.85) 100%)'
                : 'linear-gradient(180deg, rgba(245, 158, 11, 0.08) 0%, rgba(6, 14, 24, 0.85) 100%)',
              border: criticalCount > 0 ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(245, 158, 11, 0.25)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '11px',
                  color: criticalCount > 0 ? '#fca5a5' : '#fcd34d',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Early Warning Sirens
                </span>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  color: criticalCount > 0 ? '#ef4444' : '#f59e0b',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: criticalCount > 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.15)',
                  border: criticalCount > 0 ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(245, 158, 11, 0.3)'
                }}>
                  {criticalCount > 0 ? 'CRITICAL' : 'STANDBY'}
                </span>
              </div>
              <div style={{
                fontSize: '26px',
                fontWeight: 800,
                color: criticalCount > 0 ? '#f43f5e' : '#fbbf24',
                marginTop: '6px'
              }}>
                {criticalCount > 0 ? `${criticalCount} Active Alarm` : '0 Active (Armed)'}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
                Sub-second Web Audio dispatch
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ─── 2. Interactive End-to-End Pipeline ─────────── */}
      <section style={{ marginTop: '70px', padding: '0 10px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            System Architecture
          </span>
          <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 36px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#ffffff', marginTop: '6px' }}>
            From river gauge to civilian alarm in milliseconds.
          </h2>
        </div>

        {/* 4 Pipeline Step Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '14px'
        }}>
          {pipelineSteps.map((step) => {
            const isActive = activePipelineStep === step.num;
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                onClick={() => setActivePipelineStep(step.num)}
                className="card"
                style={{
                  padding: '24px 20px',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  borderColor: isActive ? 'var(--accent)' : 'rgba(56, 189, 248, 0.2)',
                  background: isActive ? 'rgba(23, 49, 86, 0.9)' : 'rgba(15, 31, 56, 0.75)',
                  boxShadow: isActive ? '0 8px 24px var(--accent-dim)' : 'none',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{
                    width: '36px', height: '36px',
                    borderRadius: '9px',
                    background: isActive ? 'var(--accent)' : 'var(--accent-dim)',
                    color: isActive ? '#fff' : 'var(--accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}>
                    <Icon size={18} />
                  </div>
                  <span className={`badge ${isActive ? 'badge-safe' : 'badge-muted'}`}>
                    {step.badge}
                  </span>
                </div>

                <div style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 700, marginBottom: '2px' }}>
                  STEP 0{step.num}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
                  {step.title}
                </div>
                <div style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.5 }}>
                  {step.desc}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 3. Bento Grid with Interactive Micro-Apps ──── */}
      <section style={{ marginTop: '70px', padding: '0 10px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Core Capabilities
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#ffffff', marginTop: '6px' }}>
            Everything needed for real-time flood monitoring.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '16px'
        }}>
          
          {/* Bento 1: Interactive Live Risk Calculator Widget (7 columns) */}
          <div className="interactive-bento-card" style={{
            gridColumn: 'span 7',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'var(--accent-dim)', border: '1px solid var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Cpu size={20} color="var(--accent)" />
                </div>
                <span className={`badge ${simStatus === 'CRITICAL' ? 'badge-critical' : simStatus === 'WARNING' ? 'badge-warning' : 'badge-safe'}`}>
                  Simulation: {simStatus} ({simScore}/100)
                </span>
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Cloud Risk Analytics
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.55, color: '#cbd5e1', marginBottom: '22px' }}>
                Calculates real-time flood risk scores from river levels, rainfall, and discharge velocity. Drag the slider below to simulate:
              </p>

              {/* Interactive Live Slider */}
              <div className="card-inner" style={{ padding: '16px', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#ffffff', marginBottom: '8px' }}>
                  <span>Simulated River Water Height</span>
                  <span style={{ color: 'var(--accent)' }}>{simWaterLevel.toFixed(2)} meters</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="9.0"
                  step="0.05"
                  value={simWaterLevel}
                  onChange={(e) => setSimWaterLevel(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: simStatus === 'CRITICAL' ? '#ef4444' : simStatus === 'WARNING' ? '#f59e0b' : 'var(--accent)', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#94a3b8', marginTop: '4px' }}>
                  <span>1.0m (Normal)</span>
                  <span>7.5m (Danger Threshold)</span>
                  <span>9.0m (Severe Flood)</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '22px', paddingTop: '16px', borderTop: '1px solid rgba(56,189,248,0.2)' }}>
              <button onClick={() => onNavigate('risk')} className="btn btn-default btn-sm" style={{ gap: '6px' }}>
                <Sliders size={13} /> View Risk Model
              </button>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                Automated risk scoring based on live thresholds
              </span>
            </div>
          </div>

          {/* Bento 2: Audio Distress Sirens Test (5 columns) */}
          <div className="interactive-bento-card" style={{
            gridColumn: 'span 5',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'var(--red-dim)', border: '1px solid var(--red)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Bell size={20} color="var(--red)" />
                </div>
                <span className="badge badge-critical">Early Warning</span>
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Early Warning Sirens
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.55, color: '#cbd5e1', marginBottom: '20px' }}>
                Plays instant emergency siren alerts and broadcasts warnings when water levels reach critical danger marks.
              </p>

              {/* Sound Equalizer & Play Button */}
              <div className="card-inner" style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '24px', width: '32px' }}>
                    <div className="eq-bar-1" style={{ width: '4px', background: isPlayingSiren ? 'var(--red)' : '#64748b', borderRadius: '2px' }} />
                    <div className="eq-bar-2" style={{ width: '4px', background: isPlayingSiren ? 'var(--red)' : '#64748b', borderRadius: '2px' }} />
                    <div className="eq-bar-3" style={{ width: '4px', background: isPlayingSiren ? 'var(--red)' : '#64748b', borderRadius: '2px' }} />
                    <div className="eq-bar-4" style={{ width: '4px', background: isPlayingSiren ? 'var(--red)' : '#64748b', borderRadius: '2px' }} />
                    <div className="eq-bar-5" style={{ width: '4px', background: isPlayingSiren ? 'var(--red)' : '#64748b', borderRadius: '2px' }} />
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: isPlayingSiren ? 'var(--red)' : '#cbd5e1' }}>
                    {isPlayingSiren ? '🚨 Siren Broadcasting...' : 'Standby Mode'}
                  </span>
                </div>

                <button
                  onClick={handleTriggerSiren}
                  className="btn btn-danger btn-sm"
                  style={{ borderRadius: '999px', padding: '5px 14px', gap: '6px' }}
                >
                  <Volume2 size={13} /> Test Siren
                </button>
              </div>
            </div>

            <div style={{ marginTop: '22px', paddingTop: '16px', borderTop: '1px solid rgba(56,189,248,0.2)' }}>
              <button onClick={() => onNavigate('alerts')} className="btn btn-default btn-sm">
                Open Alerts View <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Bento 3: Live GIS Spatial Inundation (5 columns) */}
          <div className="interactive-bento-card" style={{
            gridColumn: 'span 5',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'var(--green-dim)', border: '1px solid var(--green)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <MapPin size={20} color="var(--green)" />
                </div>
                <span className="badge badge-safe">Interactive Map</span>
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Interactive Flood Map
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.55, color: '#cbd5e1' }}>
                GIS map showing IoT sensor locations, river flood zones, and verified evacuation shelters with live capacity.
              </p>
            </div>

            <div style={{ marginTop: '22px', paddingTop: '16px', borderTop: '1px solid rgba(56,189,248,0.2)' }}>
              <button onClick={() => onNavigate('map')} className="btn btn-default btn-sm">
                Open Flood Map <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Bento 4: Supabase Cloud Telemetry Stream (7 columns) */}
          <div className="interactive-bento-card" style={{
            gridColumn: 'span 7',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'var(--accent-dim)', border: '1px solid var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Database size={20} color="var(--accent)" />
                </div>
                <span className="badge badge-watch">Supabase Cloud Feed</span>
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Real-Time Cloud Streaming
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.55, color: '#cbd5e1', marginBottom: '16px' }}>
                Live WebSocket connection streaming sensor data from the river directly to your Supabase cloud dashboard.
              </p>

              {/* Live Streaming Terminal / Event Feed */}
              <div 
                className="card-inner" 
                style={{ 
                  padding: '14px 16px', 
                  fontFamily: 'monospace', 
                  fontSize: '11px', 
                  color: '#cbd5e1',
                  background: 'rgba(2, 6, 18, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'inset 0 0 16px rgba(0,0,0,0.5)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} className="pulse-dot" />
                    <span style={{ color: '#38bdf8', fontWeight: 700 }}>WEBSOCKET INGESTION</span>
                  </div>
                  <span style={{ color: '#94a3b8', fontSize: '10px' }}>LATENCY: {streamLogs[streamLogIndex].latency}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  <span style={{ color: '#4ade80', fontWeight: 700 }}>[STREAM_EVENT]</span>
                  <span style={{ color: '#f8fafc' }}>
                    {`{ "zone": "${streamLogs[streamLogIndex].zone}", "level": "${streamLogs[streamLogIndex].level}", "flow": "${streamLogs[streamLogIndex].flow}", "status": "${streamLogs[streamLogIndex].status}" }`}
                  </span>
                  <span className="cursor-blink" />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '22px', paddingTop: '16px', borderTop: '1px solid rgba(56,189,248,0.2)' }}>
              <button onClick={() => onNavigate('system')} className="btn btn-default btn-sm" style={{ gap: '6px' }}>
                <Activity size={13} /> System Health & Telemetry
              </button>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                Cloud Connection: Online (Supabase)
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 4. Interactive Role Showcase ───────────────── */}
      <section style={{ marginTop: '70px', padding: '0 10px' }}>
        <div className="glass-panel" style={{ padding: '36px', borderRadius: 'var(--radius-xl)' }}>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '26px',
            borderBottom: '1px solid rgba(56,189,248,0.2)',
            paddingBottom: '20px'
          }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Operational Workflows
              </span>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>
                Purpose-built for every layer of civil defense.
              </h3>
            </div>

            {/* Segmented Switcher */}
            <div style={{
              display: 'flex',
              padding: '4px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(12, 28, 52, 0.8)',
              border: '1px solid rgba(56,189,248,0.2)',
              gap: '4px'
            }}>
              {[
                { id: 'first-responders', label: 'First Responders' },
                { id: 'civil-defense', label: 'Disaster Authorities' },
                { id: 'citizens', label: 'Citizens & Public' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '7px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: activeTab === tab.id ? 600 : 500,
                    cursor: 'pointer',
                    background: activeTab === tab.id ? 'var(--accent)' : 'transparent',
                    color: activeTab === tab.id ? '#ffffff' : '#94a3b8',
                    boxShadow: activeTab === tab.id ? '0 2px 8px var(--accent-dim)' : 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Tab Details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '12px', flexWrap: 'wrap' }}>
                {roleHighlights[activeTab].tags.map((t, idx) => (
                  <span key={idx} className="badge badge-safe" style={{ fontSize: '10px' }}>
                    {t}
                  </span>
                ))}
              </div>

              <h4 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                {roleHighlights[activeTab].title}
              </h4>
              <p style={{ fontSize: '14px', color: '#cbd5e1', marginBottom: '20px', lineHeight: 1.6 }}>
                {roleHighlights[activeTab].subtitle}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {roleHighlights[activeTab].points.map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={16} color="var(--green)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', color: '#f1f5f9', lineHeight: 1.5 }}>
                      {pt}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-inner" style={{
              padding: '28px',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <div style={{
                width: '50px', height: '50px', borderRadius: '50%',
                background: 'var(--accent-dim)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '14px'
              }}>
                <Sparkles size={24} color="var(--accent)" />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
                Launch Live Operations
              </div>
              <p style={{ fontSize: '13px', color: '#cbd5e1', maxWidth: '280px', marginBottom: '18px' }}>
                Access full operational metrics, GIS layers, and realtime telemetry instantly.
              </p>
              <button 
                onClick={() => onNavigate('overview')}
                className="btn btn-primary"
                style={{ padding: '10px 22px', borderRadius: '999px', fontSize: '13px' }}
              >
                Open Dashboard <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 5. Apple-Style Deep-Dive FAQ Accordion ─────── */}
      <section style={{ marginTop: '70px', padding: '0 10px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Frequently Asked Questions
          </span>
          <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 34px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#ffffff', marginTop: '6px' }}>
            Answers to common operational questions.
          </h2>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div 
                key={i}
                className="card"
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  transition: 'all 0.2s ease'
                }}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    fontFamily: 'var(--font)',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    color="#94a3b8"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease', flexShrink: 0 }}
                  />
                </button>

                {isOpen && (
                  <div style={{ padding: '0 20px 16px', fontSize: '13px', lineHeight: 1.6, color: '#cbd5e1' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 6. Apple Minimal Footer Banner ─────────────── */}
      <section style={{
        marginTop: '70px',
        textAlign: 'center',
        padding: '50px 20px',
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(180deg, rgba(23, 49, 86, 0.9) 0%, rgba(12, 28, 52, 0.95) 100%)',
        border: '1px solid rgba(56,189,248,0.24)',
        boxShadow: '0 16px 40px rgba(0,0,0,0.4)'
      }}>
        <img
          src="/logo.jpg"
          alt="FloodWatch"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            objectFit: 'contain',
            background: '#ffffff',
            padding: '3px',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
            marginBottom: '16px',
            display: 'inline-block'
          }}
        />

        <h3 style={{ fontSize: '30px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.03em', marginBottom: '10px' }}>
          Ready to safeguard communities?
        </h3>
        <p style={{ fontSize: '15px', color: '#cbd5e1', maxWidth: '540px', margin: '0 auto 26px', lineHeight: 1.5 }}>
          Launch the live hydrometric console, explore GIS spatial layers, or configure customized alert sirens.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <button
            onClick={() => onNavigate('overview')}
            className="btn btn-primary btn-lg"
            style={{ padding: '12px 28px', borderRadius: '999px', fontWeight: 600 }}
          >
            Launch Command Dashboard
          </button>
          <button
            onClick={() => onNavigate('map')}
            className="btn btn-default btn-lg"
            style={{ padding: '12px 22px', borderRadius: '999px', color: '#ffffff' }}
          >
            <Globe size={15} />
            Explore Live GIS Map
          </button>
        </div>
      </section>

      </div>
    </div>
  );
}
