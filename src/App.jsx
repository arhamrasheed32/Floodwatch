import React, { useState, useEffect, useCallback } from 'react';
import AppLayout from './components/layout/AppLayout';

import OverviewView from './components/views/OverviewView';
import LiveMapView from './components/views/LiveMapView';
import AnalyticsView from './components/views/AnalyticsView';
import AlertCenterView from './components/views/AlertCenterView';
import RiskIntelligenceView from './components/views/RiskIntelligenceView';
import LocationsView from './components/views/LocationsView';
import SystemView from './components/views/SystemView';

import SupabaseAuthModal from './components/SupabaseAuthModal';
import RiskEngineWeightsDrawer from './components/RiskEngineWeightsDrawer';

import { 
  INITIAL_LOCATIONS, 
  processSupabaseFloodData,
  fetchLocationsFromSupabase,
  pushReadingToSupabase
} from './services/supabaseDataService';
import { DEFAULT_RISK_WEIGHTS } from './services/riskEngine';

export default function App() {
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);
  const [riskWeights, setRiskWeights] = useState(DEFAULT_RISK_WEIGHTS);
  
  const [activeView, setActiveView] = useState('overview');
  const [selectedZoneId, setSelectedZoneId] = useState('loc-zone-a');
  
  const [simulationMode, setSimulationMode] = useState('normal');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuthUser, setIsAuthUser] = useState(false);
  const [supabaseConnected, setSupabaseConnected] = useState(false);

  // Theme — persisted to localStorage
  const [theme, setTheme] = useState(() => localStorage.getItem('fw-theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fw-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  // Process data through Supabase Cloud Risk Analytics Engine
  const { processedLocations, alerts } = processSupabaseFloodData(locations, riskWeights);
  const selectedZone = processedLocations.find(l => l.id === selectedZoneId) || processedLocations[0];

  // Load real data from Supabase on startup
  useEffect(() => {
    async function loadFromSupabase() {
      try {
        const cloudLocations = await fetchLocationsFromSupabase();
        if (cloudLocations && cloudLocations.length > 0) {
          setLocations(cloudLocations);
          setSelectedZoneId(cloudLocations[0].id);
          setSupabaseConnected(true);
          console.log('[FLOODWATCH] ✅ Loaded real data from Supabase Cloud:', cloudLocations.length, 'zones');
        }
      } catch (err) {
        console.warn('[FLOODWATCH] ⚠️ Could not load from Supabase, using local fallback:', err.message);
        setSupabaseConnected(false);
      }
    }
    loadFromSupabase();
  }, []);

  // Realtime Stream Loop simulating Supabase Telemetry Stream Ingestion
  useEffect(() => {
    const interval = setInterval(() => {
      setLocations(prevLocations => {
        return prevLocations.map(loc => {
          let waterDelta = 0;
          let rainDelta = 0;

          if (simulationMode === 'storm') {
            waterDelta = (Math.random() * 0.25) + 0.12;
            rainDelta = (Math.random() * 8) + 4;
          } else if (simulationMode === 'receding') {
            waterDelta = -((Math.random() * 0.15) + 0.05);
            rainDelta = -((Math.random() * 5) + 2);
          } else {
            waterDelta = (Math.random() * 0.08) - 0.04;
            rainDelta = (Math.random() * 2) - 1;
          }

          const newWater = Math.max(1.0, parseFloat((loc.currentReading.water_level + waterDelta).toFixed(2)));
          const newRain = Math.max(0, parseFloat((loc.currentReading.rainfall + rainDelta).toFixed(1)));
          const newFlow = Math.max(100, Math.round(newWater * 125));

          return {
            ...loc,
            previousWaterLevel: loc.currentReading.water_level,
            currentReading: {
              ...loc.currentReading,
              water_level: newWater,
              rainfall: newRain,
              river_flow: newFlow,
              recorded_at: new Date().toISOString()
            }
          };
        });
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [simulationMode]);

  // Export Executive Briefing CSV Report
  const handleExportReport = () => {
    const csvRows = [];
    csvRows.push(['Zone', 'Location Name', 'Water Level (m)', 'Critical Limit (m)', 'Rainfall (mm/hr)', 'River Flow (m3/s)', 'Risk Score', 'Status']);

    processedLocations.forEach(loc => {
      csvRows.push([
        loc.zone,
        `"${loc.name}"`,
        loc.currentReading.water_level.toFixed(2),
        loc.critical_level,
        loc.currentReading.rainfall,
        loc.currentReading.river_flow,
        loc.risk.riskScore,
        loc.risk.status
      ]);
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FLOODWATCH-Briefing-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppLayout
      activeView={activeView}
      setActiveView={setActiveView}
      onExportReport={handleExportReport}
      isAuthUser={isAuthUser}
      onOpenAuth={() => setIsAuthModalOpen(true)}
      selectedZone={selectedZone}
      setSelectedZone={(loc) => setSelectedZoneId(loc.id)}
      processedLocations={processedLocations}
      theme={theme}
      toggleTheme={toggleTheme}
    >
      {/* 1. Overview Page */}
      {activeView === 'overview' && (
        <OverviewView 
          processedLocations={processedLocations}
          alerts={alerts}
          onNavigate={setActiveView}
        />
      )}

      {/* 2. Live GIS Map Page */}
      {activeView === 'map' && (
        <LiveMapView 
          processedLocations={processedLocations}
          onNavigate={setActiveView}
        />
      )}

      {/* 3. Cloud Analytics Workspace Page */}
      {activeView === 'analytics' && (
        <AnalyticsView 
          processedLocations={processedLocations}
          selectedZone={selectedZone}
        />
      )}

      {/* 4. Alert Management Center Page */}
      {activeView === 'alerts' && (
        <AlertCenterView 
          alerts={alerts}
          onNavigate={setActiveView}
        />
      )}

      {/* 5. Risk Intelligence Matrix Page */}
      {activeView === 'risk' && (
        <RiskIntelligenceView 
          processedLocations={processedLocations}
          riskWeights={riskWeights}
          setRiskWeights={setRiskWeights}
          selectedZone={selectedZone}
        />
      )}

      {/* 6. Monitored Locations Directory Page */}
      {activeView === 'locations' && (
        <LocationsView 
          processedLocations={processedLocations}
          onSelectLocation={(loc) => setSelectedZoneId(loc.id)}
          onNavigate={setActiveView}
        />
      )}

      {/* 7. System Health & Stream Simulator Page */}
      {activeView === 'system' && (
        <SystemView 
          simulationMode={simulationMode}
          setSimulationMode={setSimulationMode}
          processedLocations={processedLocations}
        />
      )}

      {/* IAM Auth Modal */}
      <SupabaseAuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        isAuthUser={isAuthUser}
        setIsAuthUser={setIsAuthUser}
      />
    </AppLayout>
  );
}
