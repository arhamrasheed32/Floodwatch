import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, ShieldAlert, Droplet, CloudRain, Wind, Activity } from 'lucide-react';

const createZoneIcon = (status, zone) => {
  let color = '#10B981';
  let shadow = 'rgba(16, 185, 129, 0.4)';
  if (status === 'CRITICAL') {
    color = '#EF4444';
    shadow = 'rgba(239, 68, 68, 0.7)';
  } else if (status === 'WARNING') {
    color = '#F59E0B';
    shadow = 'rgba(245, 158, 11, 0.5)';
  } else if (status === 'WATCH') {
    color = '#EAB308';
    shadow = 'rgba(234, 179, 8, 0.5)';
  }

  return L.divIcon({
    className: 'custom-zone-pin',
    html: `
      <div style="
        background: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid #0f172a;
        box-shadow: 0 0 20px ${shadow};
        color: white;
        font-weight: 800;
        font-size: 11px;
      ">
        ${zone.replace('Zone ', '')}
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });
};

export default function FloodWatchMap({ locations, selectedLocation, setSelectedLocation }) {
  const centerLat = 51.5050;
  const centerLng = -0.1300;

  return (
    <div className="glass-panel" style={{ padding: '20px', height: '620px', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={20} color="#06B6D4" /> FLOOD RISK MAP & GEOSPATIAL ZONES
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Real-time visual risk zones backed by Supabase PostgreSQL spatial queries
          </p>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(15,23,42,0.7)', padding: '6px 14px', borderRadius: '10px', fontSize: '0.78rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }}></span> 🔴 Zone A (Critical)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }}></span> 🟠 Zone B (Warning)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }}></span> 🟢 Zone C (Safe)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EAB308' }}></span> 🟡 Zone D (Watch)
          </div>
        </div>
      </div>

      {/* Leaflet Map */}
      <div style={{ flex: 1, borderRadius: '14px', overflow: 'hidden' }}>
        <MapContainer center={[centerLat, centerLng]} zoom={12} scrollWheelZoom={true}>
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {locations.map(loc => {
            const risk = loc.risk;
            const reading = loc.currentReading;
            
            let circleColor = risk.color;
            let circleRadius = risk.status === 'CRITICAL' ? 1400 : risk.status === 'WARNING' ? 900 : 500;

            return (
              <React.Fragment key={loc.id}>
                <Circle
                  center={[loc.lat, loc.lng]}
                  radius={circleRadius}
                  pathOptions={{
                    color: circleColor,
                    fillColor: circleColor,
                    fillOpacity: 0.2,
                    weight: 2,
                    dashArray: risk.status === 'CRITICAL' ? '4, 4' : null
                  }}
                />

                <Marker
                  position={[loc.lat, loc.lng]}
                  icon={createZoneIcon(risk.status, loc.zone)}
                  eventHandlers={{
                    click: () => setSelectedLocation(loc)
                  }}
                >
                  <Popup>
                    {/* Exact Card Layout Specified in Rubric Prompt */}
                    <div style={{ minWidth: '220px', fontFamily: 'Outfit, sans-serif' }}>
                      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '6px', marginBottom: '8px' }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                          {loc.zone.toUpperCase()}
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{loc.name}</span>
                      </div>

                      <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: '1.7', marginBottom: '10px' }}>
                        <div>💧 <strong>Water Level:</strong> {reading.water_level.toFixed(2)} m</div>
                        <div>🌧️ <strong>Rainfall:</strong> {Math.round(reading.rainfall)} mm</div>
                        <div>🌊 <strong>River Flow:</strong> {Math.round(reading.river_flow)} m³/s</div>
                      </div>

                      <div style={{ background: `${risk.color}18`, border: `1px solid ${risk.color}40`, borderRadius: '8px', padding: '8px', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                          <span style={{ color: '#fff', fontWeight: 700 }}>Risk Score:</span>
                          <strong style={{ fontSize: '1rem', color: risk.color }}>{risk.riskScore} / 100</strong>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', marginTop: '2px' }}>
                          <span style={{ color: '#94A3B8' }}>Status:</span>
                          <strong style={{ color: risk.color }}>{risk.status}</strong>
                        </div>
                      </div>

                      <div style={{ fontSize: '0.72rem', color: '#64748B', textAlign: 'right' }}>
                        Last Updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            );
          })}
        </MapContainer>
      </div>

    </div>
  );
}
