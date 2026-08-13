import React from 'react';
import { Database, Server, Lock, Cloud, Cpu, Globe, CheckCircle2 } from 'lucide-react';

export default function CloudServicesSection() {
  const services = [
    {
      title: 'Supabase PostgreSQL',
      desc: 'Centralized cloud relational database storing locations, readings, risk history, and alerts with relational integrity.',
      icon: Database,
      badge: 'MANAGED DB',
      color: '#34D399'
    },
    {
      title: 'Supabase REST API',
      desc: 'Auto-generated PostgREST HTTP endpoints for sub-second data ingestion and querying.',
      icon: Server,
      badge: 'CLOUD REST API',
      color: '#38BDF8'
    },
    {
      title: 'Supabase Edge Functions',
      desc: 'Serverless Deno/JS runtime evaluating multi-variable weighted flood risk scores on telemetry stream ingest.',
      icon: Cpu,
      badge: 'SERVERLESS COMPUTING',
      color: '#FBBF24'
    },
    {
      title: 'Supabase Auth & RLS',
      desc: 'Identity & Access Management (IAM) enforcing Row Level Security policies across database tables.',
      icon: Lock,
      badge: 'SECURITY / IAM',
      color: '#F87171'
    },
    {
      title: 'Supabase Storage',
      desc: 'Object storage bucket for persistent disaster briefing reports and geospatial asset files.',
      icon: Cloud,
      badge: 'CLOUD STORAGE',
      color: '#C084FC'
    },
    {
      title: 'Vercel Deployment',
      desc: 'Global edge hosting with continuous deployment pipeline and automated SSL encryption.',
      icon: Globe,
      badge: 'HOSTING & CDN',
      color: '#60A5FA'
    }
  ];

  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      <div style={{ marginBottom: '18px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Cloud size={22} color="#38BDF8" /> SUPABASE CLOUD ARCHITECTURE & SERVICES INTEGRATION
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Explicit mapping of course syllabus cloud strategy concepts to production cloud infrastructure
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
        {services.map((svc, idx) => {
          const IconComponent = svc.icon;
          return (
            <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ background: `${svc.color}15`, padding: '8px', borderRadius: '10px' }}>
                    <IconComponent size={20} color={svc.color} />
                  </div>
                  <span className="badge" style={{ background: `${svc.color}15`, color: svc.color, border: `1px solid ${svc.color}30`, fontSize: '0.7rem' }}>
                    {svc.badge}
                  </span>
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
                  {svc.title}
                </h4>

                <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: '1.5' }}>
                  {svc.desc}
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '10px', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#34D399' }}>
                <CheckCircle2 size={14} /> Active Integration
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
