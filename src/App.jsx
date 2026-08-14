import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppLayout from './components/layout/AppLayout';

import LandingView from './components/views/LandingView';
import OverviewView from './components/views/OverviewView';
import LiveMapView from './components/views/LiveMapView';
import AnalyticsView from './components/views/AnalyticsView';
import AlertCenterView from './components/views/AlertCenterView';
import RiskIntelligenceView from './components/views/RiskIntelligenceView';
import LocationsView from './components/views/LocationsView';
import SystemView from './components/views/SystemView';

import SupabaseAuthModal from './components/SupabaseAuthModal';
import NotificationToast from './components/NotificationToast';
import ExecutiveReportModal from './components/ExecutiveReportModal';

import { 
  INITIAL_LOCATIONS, 
  processSupabaseFloodData,
  fetchLocationsFromSupabase
} from './services/supabaseDataService';
import { DEFAULT_RISK_WEIGHTS } from './services/riskEngine';
import { 
  loadRealWorldBasin, 
  BASIN_PRESETS 
} from './services/realWorldDataService';
import { 
  getNotificationSettings, 
  saveNotificationSettings, 
  sendNativeNotification, 
  playAlertSound 
} from './services/notificationService';

export default function App() {
  const [selectedBasinKey, setSelectedBasinKey] = useState(() => localStorage.getItem('fw-basin') || 'indus');
  const [isLoadingBasin, setIsLoadingBasin] = useState(false);
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);
  const [riskWeights, setRiskWeights] = useState(DEFAULT_RISK_WEIGHTS);
  
  const [activeView, setActiveView] = useState('welcome');
  const [selectedZoneId, setSelectedZoneId] = useState('indus-now');
  
  const [simulationMode, setSimulationMode] = useState('normal');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isAuthUser, setIsAuthUser] = useState(false);
  const [supabaseConnected, setSupabaseConnected] = useState(false);

  // Load Real-World Basin Data from Open-Meteo Global API
  const handleLoadBasin = useCallback(async (basinKey) => {
    setIsLoadingBasin(true);
    try {
      const data = await loadRealWorldBasin(basinKey, riskWeights);
      if (data?.processedLocations?.length > 0) {
        setLocations(data.processedLocations);
        setSelectedZoneId(data.processedLocations[0].id);
      }
    } catch (err) {
      console.warn('[App] Real-world data fetch error, using fallback:', err);
    } finally {
      setIsLoadingBasin(false);
    }
  }, [riskWeights]);

  // Fetch real-world data when basin changes or on mount
  useEffect(() => {
    localStorage.setItem('fw-basin', selectedBasinKey);
    handleLoadBasin(selectedBasinKey);
  }, [selectedBasinKey, handleLoadBasin]);

  // Periodic 60s background refresh from Open-Meteo
  useEffect(() => {
    const refreshInterval = setInterval(() => {
      handleLoadBasin(selectedBasinKey);
    }, 60000);
    return () => clearInterval(refreshInterval);
  }, [selectedBasinKey, handleLoadBasin]);

  // Notification Engine state
  const [notificationSettings, setNotificationSettings] = useState(getNotificationSettings);
  const [notifications, setNotifications] = useState([]);
  const [activeToasts, setActiveToasts] = useState([]);
  const notifiedKeysRef = useRef(new Set());

  // Theme — persisted to localStorage
  const [theme, setTheme] = useState(() => localStorage.getItem('fw-theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fw-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  // Process data through Cloud Risk Analytics Engine
  const { processedLocations, alerts } = processSupabaseFloodData(locations, riskWeights);
  const selectedZone = processedLocations.find(l => l.id === selectedZoneId) || processedLocations[0] || locations[0];

  // Trigger Notification Engine on new telemetry stream alerts
  useEffect(() => {
    if (!alerts || alerts.length === 0) return;

    alerts.forEach((alt) => {
      const alertKey = `${alt.id}-${alt.severity}`;
      if (!notifiedKeysRef.current.has(alertKey)) {
        notifiedKeysRef.current.add(alertKey);

        const newNotif = {
          id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          title: alt.title,
          message: alt.message,
          severity: alt.severity,
          triggeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false,
          locationId: alt.locationId,
          locationName: alt.locationName,
        };

        // Add to notification history
        setNotifications((prev) => [newNotif, ...prev]);

        // Add floating toast
        setActiveToasts((prev) => [...prev, newNotif]);
        setTimeout(() => {
          setActiveToasts((prev) => prev.filter((t) => t.id !== newNotif.id));
        }, 6500);

        // Native Browser Desktop Popup
        if (notificationSettings.browserEnabled) {
          sendNativeNotification(alt.title, {
            body: alt.message,
            tag: alt.id,
          });
        }

        // Web Audio Siren / Chime Sound
        if (notificationSettings.audioEnabled) {
          playAlertSound(alt.severity, notificationSettings.volume ?? 0.8);
        }
      }
    });
  }, [alerts, notificationSettings]);

  const handleTestNotification = useCallback(() => {
    const testNotif = {
      id: `notif-test-${Date.now()}`,
      title: '🚨 TEST EMERGENCY SIREN ALERT',
      message: 'System test trigger! Sensor readings within normal simulation range.',
      severity: 'CRITICAL',
      triggeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      locationName: 'Test Zone',
    };

    setNotifications((prev) => [testNotif, ...prev]);
    setActiveToasts((prev) => [...prev, testNotif]);
    setTimeout(() => {
      setActiveToasts((prev) => prev.filter((t) => t.id !== testNotif.id));
    }, 6500);

    if (notificationSettings.browserEnabled) {
      sendNativeNotification(testNotif.title, { body: testNotif.message });
    }
    if (notificationSettings.audioEnabled) {
      playAlertSound('CRITICAL', notificationSettings.volume ?? 0.8);
    }
  }, [notificationSettings]);

  // Global Keyboard Shortcuts (1-7, Esc, Alt+T)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore keybindings if user is typing inside an input element
      const tag = e.target.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) {
        return;
      }

      if (e.altKey && (e.key === 't' || e.key === 'T')) {
        e.preventDefault();
        handleTestNotification();
        return;
      }

      if (e.key === 'Escape') {
        setIsAuthModalOpen(false);
        return;
      }

      const viewsMap = {
        '1': 'welcome',
        '2': 'overview',
        '3': 'map',
        '4': 'analytics',
        '5': 'alerts',
        '6': 'risk',
        '7': 'locations',
        '8': 'system',
      };

      if (viewsMap[e.key]) {
        e.preventDefault();
        setActiveView(viewsMap[e.key]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTestNotification]);

  const handleUpdateNotificationSettings = (newSettings) => {
    setNotificationSettings(newSettings);
    saveNotificationSettings(newSettings);
  };

  const handleDismissToast = (id) => {
    setActiveToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleMarkAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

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
  const handleDownloadCsv = () => {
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

  const handleOpenReportModal = () => {
    setIsReportModalOpen(true);
  };

  return (
    <>
      <AppLayout
        activeView={activeView}
        setActiveView={setActiveView}
        onExportReport={handleOpenReportModal}
        isAuthUser={isAuthUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        selectedZone={selectedZone}
        setSelectedZone={(loc) => setSelectedZoneId(loc.id)}
        processedLocations={processedLocations}
        theme={theme}
        toggleTheme={toggleTheme}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAllAsRead={handleMarkAllAsRead}
        onClearAll={handleClearAll}
        onMarkAsRead={handleMarkAsRead}
        notificationSettings={notificationSettings}
        onUpdateNotificationSettings={handleUpdateNotificationSettings}
        onTestNotification={handleTestNotification}
        selectedBasinKey={selectedBasinKey}
        onSelectBasin={setSelectedBasinKey}
        isLoadingBasin={isLoadingBasin}
      >
        {/* 0. Welcome / About Product Landing Page */}
        {activeView === 'welcome' && (
          <LandingView 
            processedLocations={processedLocations}
            alerts={alerts}
            onNavigate={setActiveView}
          />
        )}

        {/* 1. Overview Page */}
        {activeView === 'overview' && (
          <OverviewView 
            processedLocations={processedLocations}
            alerts={alerts}
            onNavigate={setActiveView}
            onExportReport={handleOpenReportModal}
          />
        )}

        {/* 2. Live GIS Map Page */}
        {activeView === 'map' && (
          <LiveMapView 
            processedLocations={processedLocations}
            onNavigate={setActiveView}
            basinInfo={BASIN_PRESETS[selectedBasinKey]}
          />
        )}

        {/* 3. Cloud Analytics Workspace Page */}
        {activeView === 'analytics' && (
          <AnalyticsView 
            processedLocations={processedLocations}
            selectedZone={selectedZone}
            onSelectZone={(loc) => setSelectedZoneId(loc.id)}
          />
        )}

        {/* 4. Alert Management Center Page */}
        {activeView === 'alerts' && (
          <AlertCenterView 
            alerts={alerts}
            onNavigate={setActiveView}
            notificationSettings={notificationSettings}
            onUpdateNotificationSettings={handleUpdateNotificationSettings}
            onTestNotification={handleTestNotification}
          />
        )}

        {/* 5. Risk Intelligence Matrix Page */}
        {activeView === 'risk' && (
          <RiskIntelligenceView 
            processedLocations={processedLocations}
            riskWeights={riskWeights}
            setRiskWeights={setRiskWeights}
            selectedZone={selectedZone}
            onSelectZone={(loc) => setSelectedZoneId(loc.id)}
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
            notificationSettings={notificationSettings}
            onUpdateNotificationSettings={handleUpdateNotificationSettings}
            onTestNotification={handleTestNotification}
          />
        )}

        {/* IAM Auth Modal */}
        <SupabaseAuthModal 
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          isAuthUser={isAuthUser}
          setIsAuthUser={setIsAuthUser}
        />

        {/* Executive SITREP PDF Briefing Modal */}
        <ExecutiveReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          processedLocations={processedLocations}
          alerts={alerts}
          selectedBasin={BASIN_PRESETS[selectedBasinKey]}
          onExportCsv={handleDownloadCsv}
        />
      </AppLayout>

      {/* Floating In-App Toast Stack */}
      <NotificationToast 
        toasts={activeToasts}
        onDismiss={handleDismissToast}
        onNavigate={setActiveView}
      />
    </>
  );
}

