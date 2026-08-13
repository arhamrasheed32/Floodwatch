import React from 'react';
import { Home, Users, PhoneCall, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

export default function SheltersList({ shelters }) {
  return (
    <div className="glass-panel" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Home size={20} color="#3B82F6" /> Regional Evacuation Shelters Directory
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Real-time occupancy tracking and disaster relief center status
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {shelters.map(shelter => {
          const occPct = Math.round((shelter.capacityOccupied / shelter.capacityTotal) * 100);
          
          let badgeClass = 'badge-safe';
          if (shelter.status === 'FULL') badgeClass = 'badge-critical';
          else if (shelter.status === 'NEAR_FULL' || occPct > 85) badgeClass = 'badge-warning';

          return (
            <div key={shelter.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span className={`badge ${badgeClass}`}>{shelter.status.replace('_', ' ')}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>{shelter.id}</span>
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                  {shelter.name}
                </h4>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                  <MapPin size={12} color="#3B82F6" /> {shelter.address}
                </p>
              </div>

              <div>
                {/* Occupancy Progress */}
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Users size={12} /> Live Occupancy
                    </span>
                    <strong style={{ color: '#fff' }}>{shelter.capacityOccupied} / {shelter.capacityTotal} ({occPct}%)</strong>
                  </div>

                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${occPct}%`,
                      height: '100%',
                      background: occPct >= 100 ? '#EF4444' : occPct > 85 ? '#F59E0B' : '#3B82F6',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '10px' }}>
                  <span style={{ fontSize: '0.78rem', color: '#60A5FA', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <PhoneCall size={12} /> {shelter.contact}
                  </span>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${shelter.lat},${shelter.lng}`}
                    target="_blank" 
                    rel="noreferrer"
                    style={{ fontSize: '0.75rem', color: 'var(--primary-cyan)', textDecoration: 'none', fontWeight: 600 }}
                  >
                    Directions →
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
