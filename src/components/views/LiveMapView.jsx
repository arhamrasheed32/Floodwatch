import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import ZoneDetailDrawer from '../map/ZoneDetailDrawer';
import { Filter, RefreshCw, Layers, ShieldCheck } from 'lucide-react';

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
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid #0f172a;
        box-shadow: 0 0 20px ${shadow};
        color: white;
        font-weight: 900;
        font-size: 12px;
        cursor: pointer;
      ">
        ${zone.replace('Zone ', '')}
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

export default function LiveMapView({ processedLocations, onNavigate }) {
  const [selectedZone, setSelectedZone] = useState(processedLocations[0]);
  const [filterRisk, setFilterRisk] = useState('ALL');

  const centerLat = 51.5050;
  const centerLng = -0.1300;

  // Filter locations by risk level
  const filteredLocations = processedLocations.filter(loc => {
    if (filterRisk === 'ALL') return true;
    return loc.risk.status === filterRisk;
  });

  return (
    <div style={{ position: 'relative', height: 'calc(100vh - 112px)', width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
      
      {/* Top Map Filter Control Overlay */}
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        zIndex: 1000,
        background: 'rgba(11, 15, 25, 0.9)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '12px',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#94A3B8', fontWeight: 700 }}>
          <Filter size={14} color="#06B6D4" /> Filter Risk:
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {['ALL', 'CRITICAL', 'WARNING', 'WATCH', 'SAFE'].map(r => (
            <button
              key={r}
              onClick={() => setFilterRisk(r)}
              style={{
                background: filterRisk === r ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                color: filterRisk === r ? '#06B6D4' : '#94A3B8',
                border: filterRisk === r ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid transparent',
                borderRadius: '6px',
                padding: '4px 10px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Core Leaflet GIS Map */}
      <MapContainer center={[centerLat, centerLng]} zoom={12} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {filteredLocations.map(loc => {
          const risk = loc.risk;
          const circleColor = risk.color;
          const circleRadius = risk.status === 'CRITICAL' ? 1500 : risk.status === 'WARNING' ? 950 : 550;

          return (
            <React.Fragment key={loc.id}>
              <Circle
                center={[loc.lat, loc.lng]}
                radius={circleRadius}
                pathOptions={{
                  color: circleColor,
                  fillColor: circleColor,
                  fillOpacity: 0.18,
                  weight: 2,
                  dashArray: risk.status === 'CRITICAL' ? '4, 4' : null
                }}
              />

              <Marker
                position={[loc.lat, loc.lng]}
                icon={createZoneIcon(risk.status, loc.zone)}
                eventHandlers={{
                  click: () => setSelectedZone(loc)
                }}
              />
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Right-Side Slide-Out Zone Inspection Drawer */}
      <ZoneDetailDrawer 
        zone={selectedZone}
        onClose={() => setSelectedZone(null)}
        onNavigate={onNavigate}
      />

    </div>
  );
}
