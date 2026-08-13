import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { calculateRiskIndex } from '../services/analyticsEngine';
import { ShieldAlert, Home, AlertCircle, Droplet, ArrowUpRight } from 'lucide-react';

// Custom SVG HTML Icons for Leaflet Markers
const createStationIcon = (status) => {
  let color = '#10B981';
  let shadow = 'rgba(16, 185, 129, 0.4)';
  if (status === 'critical') {
    color = '#EF4444';
    shadow = 'rgba(239, 68, 68, 0.7)';
  } else if (status === 'warning') {
    color = '#F59E0B';
    shadow = 'rgba(245, 158, 11, 0.5)';
  }

  return L.divIcon({
    className: 'custom-station-pin',
    html: `
      <div style="
        background: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid #0f172a;
        box-shadow: 0 0 16px ${shadow};
        color: white;
        font-weight: 800;
        font-size: 12px;
      ">
        🌊
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
};

const shelterIcon = L.divIcon({
  className: 'custom-shelter-pin',
  html: `
    <div style="
      background: #3B82F6;
      width: 28px;
      height: 28px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #fff;
      box-shadow: 0 0 12px rgba(59, 130, 246, 0.5);
      color: white;
      font-size: 14px;
    ">
      🏠
    </div>
  `,
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

const reportIcon = L.divIcon({
  className: 'custom-report-pin',
  html: `
    <div style="
      background: #A855F7;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #fff;
      box-shadow: 0 0 10px rgba(168, 85, 247, 0.6);
      color: white;
      font-size: 12px;
    ">
      ⚠️
    </div>
  `,
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

export default function FloodMap({ stations, shelters, citizenReports, onSelectStation }) {
  // Center map on river basin coordinates (London / Grand Basin coordinates)
  const centerLat = 51.5050;
  const centerLng = -0.1300;

  return (
    <div className="glass-panel" style={{ padding: '16px', height: '600px', display: 'flex', flexDirection: 'column' }}>
      
      {/* Map Header Controls / Legend */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={18} color="#06B6D4" /> Interactive Flood Danger & Sensor GIS Map
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Real-time geospatial river monitoring, danger radiuses, and emergency shelters
          </p>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(15,23,42,0.6)', padding: '6px 14px', borderRadius: '10px', fontSize: '0.78rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }}></span> Safe
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }}></span> Warning
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }}></span> Critical
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '4px', background: '#3B82F6' }}></span> Shelter
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#A855F7' }}></span> Incident
          </div>
        </div>
      </div>

      {/* Map Body */}
      <div style={{ flex: 1, borderRadius: '14px', overflow: 'hidden' }}>
        <MapContainer center={[centerLat, centerLng]} zoom={12} scrollWheelZoom={true}>
          {/* Dark Matter Map Tile Layer for ultra-sleek aesthetic */}
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {/* Render IoT Sensor Station Pins & Danger Radiuses */}
          {stations.map(station => {
            const riskInfo = calculateRiskIndex(station.waterLevel, station.maxSafeLevel, station.criticalLevel, station.rainfallRate);
            
            // Circle color and radius based on risk
            let circleColor = '#10B981';
            let circleRadius = 400;
            if (station.status === 'critical') {
              circleColor = '#EF4444';
              circleRadius = 1200;
            } else if (station.status === 'warning') {
              circleColor = '#F59E0B';
              circleRadius = 750;
            }

            return (
              <React.Fragment key={station.id}>
                {/* Danger Radius Circle Overlay */}
                <Circle
                  center={[station.lat, station.lng]}
                  radius={circleRadius}
                  pathOptions={{
                    color: circleColor,
                    fillColor: circleColor,
                    fillOpacity: 0.18,
                    weight: 1.5,
                    dashArray: station.status === 'critical' ? '4, 4' : null
                  }}
                />

                {/* Station Marker */}
                <Marker 
                  position={[station.lat, station.lng]} 
                  icon={createStationIcon(station.status)}
                >
                  <Popup>
                    <div style={{ minWidth: '220px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <strong style={{ fontSize: '0.95rem', color: '#fff' }}>{station.name}</strong>
                        <span className={`badge badge-${station.status}`}>{station.status}</span>
                      </div>
                      
                      <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: '1.6', marginBottom: '10px' }}>
                        <div>💧 <strong>Water Level:</strong> {station.waterLevel.toFixed(2)}m / {station.maxSafeLevel}m</div>
                        <div>🌧️ <strong>Rainfall:</strong> {station.rainfallRate} mm/hr</div>
                        <div>🌊 <strong>Flow Rate:</strong> {station.flowRate} m³/s</div>
                        <div>⚡ <strong>Risk Index:</strong> {riskInfo.riskScore}%</div>
                      </div>

                      <button 
                        onClick={() => onSelectStation && onSelectStation(station)}
                        className="btn-primary" 
                        style={{ width: '100%', fontSize: '0.78rem', padding: '6px 10px' }}
                      >
                        Detailed Telemetry <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            );
          })}

          {/* Render Emergency Shelters */}
          {shelters && shelters.map(shelter => (
            <Marker key={shelter.id} position={[shelter.lat, shelter.lng]} icon={shelterIcon}>
              <Popup>
                <div style={{ minWidth: '200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <Home size={16} color="#3B82F6" />
                    <strong style={{ color: '#fff' }}>{shelter.name}</strong>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '8px' }}>
                    <div>📍 {shelter.address}</div>
                    <div>👥 Capacity: <strong>{shelter.capacityOccupied} / {shelter.capacityTotal}</strong></div>
                    <div>📞 {shelter.contact}</div>
                  </div>
                  <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60A5FA', border: '1px solid rgba(59, 130, 246, 0.4)' }}>
                    STATUS: {shelter.status}
                  </span>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Render Citizen Reports */}
          {citizenReports && citizenReports.map(report => (
            <Marker key={report.id} position={[report.lat, report.lng]} icon={reportIcon}>
              <Popup>
                <div style={{ minWidth: '210px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <AlertCircle size={16} color="#A855F7" />
                    <strong style={{ color: '#fff' }}>{report.title}</strong>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                    <p style={{ marginBottom: '6px' }}>"{report.description}"</p>
                    <div>👤 Reported by: {report.reporterName} ({report.timestamp})</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

        </MapContainer>
      </div>

    </div>
  );
}
