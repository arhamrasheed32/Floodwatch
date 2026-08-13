import React, { useState } from 'react';
import { Search, Filter, ArrowUpDown, MapPin, ArrowRight } from 'lucide-react';

export default function LocationsView({ processedLocations, onSelectLocation, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('riskScore'); // riskScore, waterLevel, name

  // Filter & Search logic
  const filtered = processedLocations.filter(loc => {
    const matchesSearch = loc.name.toLowerCase().includes(searchTerm.toLowerCase()) || loc.zone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || loc.risk.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort logic
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'riskScore') return b.risk.riskScore - a.risk.riskScore;
    if (sortBy === 'waterLevel') return b.currentReading.water_level - a.currentReading.water_level;
    return a.name.localeCompare(b.name);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header & Controls */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              📍 Monitored River Basin Locations Directory
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginTop: '2px' }}>
              Real-time telemetry tabular breakdown across all monitored river channels
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(15, 23, 42, 0.8)', padding: '6px 12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Search size={14} color="#94A3B8" />
              <input 
                type="text" 
                placeholder="Search location or zone..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem', width: '180px' }}
              />
            </div>

            {/* Filter Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ background: 'rgba(15, 23, 42, 0.8)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', padding: '6px 12px', borderRadius: '10px', fontSize: '0.82rem', outline: 'none' }}
            >
              <option value="ALL">All Risk Levels</option>
              <option value="CRITICAL">Critical Only</option>
              <option value="WARNING">Warning Only</option>
              <option value="WATCH">Watch Only</option>
              <option value="SAFE">Safe Only</option>
            </select>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ background: 'rgba(15, 23, 42, 0.8)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', padding: '6px 12px', borderRadius: '10px', fontSize: '0.82rem', outline: 'none' }}
            >
              <option value="riskScore">Sort by Risk Score</option>
              <option value="waterLevel">Sort by Water Level</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Locations Data Table */}
      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: 'rgba(15, 23, 42, 0.8)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', color: '#94A3B8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '14px 20px' }}>Location & Zone</th>
                <th style={{ padding: '14px 20px' }}>Water Level (m)</th>
                <th style={{ padding: '14px 20px' }}>Rainfall (mm/hr)</th>
                <th style={{ padding: '14px 20px' }}>River Flow (m³/s)</th>
                <th style={{ padding: '14px 20px' }}>Risk Score</th>
                <th style={{ padding: '14px 20px' }}>Trend</th>
                <th style={{ padding: '14px 20px' }}>Status</th>
                <th style={{ padding: '14px 20px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(loc => {
                const reading = loc.currentReading;
                const risk = loc.risk;

                return (
                  <tr key={loc.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)', transition: 'background 0.2s ease' }} className="table-row-hover">
                    <td style={{ padding: '16px 20px' }}>
                      <strong style={{ color: '#fff', display: 'block', fontSize: '0.92rem' }}>{loc.zone}</strong>
                      <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{loc.name}</span>
                    </td>
                    <td style={{ padding: '16px 20px', fontWeight: 700, color: '#fff' }}>
                      {reading.water_level.toFixed(2)} m <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 400 }}>(Safe: {loc.warning_level}m)</span>
                    </td>
                    <td style={{ padding: '16px 20px', color: '#A855F7', fontWeight: 700 }}>
                      {Math.round(reading.rainfall)} mm/hr
                    </td>
                    <td style={{ padding: '16px 20px', color: '#3B82F6', fontWeight: 700 }}>
                      {Math.round(reading.river_flow)} m³/s
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <strong style={{ fontSize: '1.1rem', color: risk.color }}>{risk.riskScore}</strong> / 100
                    </td>
                    <td style={{ padding: '16px 20px', fontWeight: 700, color: risk.trend === 'RISING' ? '#EF4444' : '#10B981' }}>
                      {risk.trend === 'RISING' ? '↑ RISING' : risk.trend === 'FALLING' ? '↓ FALLING' : '→ STABLE'}
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span className="badge" style={{ background: `${risk.color}20`, color: risk.color, border: `1px solid ${risk.color}40` }}>
                        {risk.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                      <button 
                        className="btn-secondary" 
                        onClick={() => {
                          if (onSelectLocation) onSelectLocation(loc);
                          onNavigate('map');
                        }}
                        style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                      >
                        Inspect on Map <ArrowRight size={12} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
