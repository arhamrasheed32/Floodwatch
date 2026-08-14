/**
 * Cloud Flood Analytics & Sensor Telemetry Engine
 * Calculates real-time flood risk scores, processes telemetry streams, and simulates weather conditions.
 */

// Baseline IoT River Sensor Stations: Indus River Basin
export const INITIAL_STATIONS = [
  {
    id: 'ST-101',
    name: 'Nowshera Gauge Station',
    river: 'Kabul & Indus Confluence',
    lat: 34.015,
    lng: 71.97,
    waterLevel: 7.48,
    maxSafeLevel: 6.20,
    criticalLevel: 7.50,
    rainfallRate: 85.0,
    flowRate: 935.0,
    status: 'critical',
    history: [
      { time: '02:00', level: 5.2, rainfall: 25 },
      { time: '04:00', level: 5.9, rainfall: 42 },
      { time: '06:00', level: 6.5, rainfall: 60 },
      { time: '08:00', level: 7.1, rainfall: 75 },
      { time: '10:00', level: 7.48, rainfall: 85.0 }
    ]
  },
  {
    id: 'ST-102',
    name: 'Sukkur Barrage Hydro Node',
    river: 'Lower Indus River',
    lat: 27.705,
    lng: 68.857,
    waterLevel: 6.85,
    maxSafeLevel: 6.00,
    criticalLevel: 7.20,
    rainfallRate: 54.0,
    flowRate: 780.0,
    status: 'warning',
    history: [
      { time: '02:00', level: 4.8, rainfall: 20 },
      { time: '04:00', level: 5.5, rainfall: 32 },
      { time: '06:00', level: 6.1, rainfall: 44 },
      { time: '08:00', level: 6.5, rainfall: 50 },
      { time: '10:00', level: 6.85, rainfall: 54.0 }
    ]
  },
  {
    id: 'ST-103',
    name: 'Guddu Barrage Sluice',
    river: 'Upper Sindh Catchment',
    lat: 28.423,
    lng: 69.704,
    waterLevel: 4.20,
    maxSafeLevel: 5.80,
    criticalLevel: 7.00,
    rainfallRate: 18.0,
    flowRate: 460.0,
    status: 'safe',
    history: [
      { time: '02:00', level: 3.8, rainfall: 8 },
      { time: '04:00', level: 3.9, rainfall: 12 },
      { time: '06:00', level: 4.0, rainfall: 15 },
      { time: '08:00', level: 4.15, rainfall: 16 },
      { time: '10:00', level: 4.20, rainfall: 18.0 }
    ]
  },
  {
    id: 'ST-104',
    name: 'Marala Headworks Array',
    river: 'Chenab River Basin',
    lat: 32.668,
    lng: 74.464,
    waterLevel: 5.65,
    maxSafeLevel: 5.50,
    criticalLevel: 6.80,
    rainfallRate: 42.0,
    flowRate: 620.0,
    status: 'warning',
    history: [
      { time: '02:00', level: 4.2, rainfall: 15 },
      { time: '04:00', level: 4.8, rainfall: 25 },
      { time: '06:00', level: 5.1, rainfall: 32 },
      { time: '08:00', level: 5.4, rainfall: 38 },
      { time: '10:00', level: 5.65, rainfall: 42.0 }
    ]
  },
  {
    id: 'ST-105',
    name: 'Mangla Reservoir Dam',
    river: 'Jhelum River Tributary',
    lat: 33.146,
    lng: 73.642,
    waterLevel: 6.10,
    maxSafeLevel: 6.50,
    criticalLevel: 7.80,
    rainfallRate: 35.0,
    flowRate: 690.0,
    status: 'safe',
    history: [
      { time: '02:00', level: 5.5, rainfall: 10 },
      { time: '04:00', level: 5.7, rainfall: 18 },
      { time: '06:00', level: 5.85, rainfall: 25 },
      { time: '08:00', level: 6.0, rainfall: 30 },
      { time: '10:00', level: 6.10, rainfall: 35.0 }
    ]
  },
  {
    id: 'ST-106',
    name: 'Ravi River Siphon (Lahore)',
    river: 'Ravi River Waterway',
    lat: 31.582,
    lng: 74.316,
    waterLevel: 3.20,
    maxSafeLevel: 4.80,
    criticalLevel: 6.20,
    rainfallRate: 12.0,
    flowRate: 310.0,
    status: 'safe',
    history: [
      { time: '02:00', level: 2.8, rainfall: 4 },
      { time: '04:00', level: 2.9, rainfall: 6 },
      { time: '06:00', level: 3.05, rainfall: 8 },
      { time: '08:00', level: 3.15, rainfall: 10 },
      { time: '10:00', level: 3.20, rainfall: 12.0 }
    ]
  }
];

// Pre-seeded Emergency Evacuation Shelters: Indus Basin
export const INITIAL_SHELTERS = [
  {
    id: 'SH-01',
    name: 'Nowshera Civil Disaster Relief Dome',
    address: 'Grand Trunk Road, Nowshera Cantt',
    lat: 34.010,
    lng: 71.980,
    capacityTotal: 650,
    capacityOccupied: 420,
    contact: '+92 (923) 510-221',
    status: 'OPEN'
  },
  {
    id: 'SH-02',
    name: 'Sukkur Barrage Emergency Relief Complex',
    address: 'Barrage Colony, Sukkur Sindh',
    lat: 27.712,
    lng: 68.850,
    capacityTotal: 500,
    capacityOccupied: 485,
    contact: '+92 (71) 562-8901',
    status: 'NEAR_FULL'
  },
  {
    id: 'SH-03',
    name: 'Sialkot / Marala High School Hall',
    address: 'Marala Road, Sialkot Punjab',
    lat: 32.650,
    lng: 74.450,
    capacityTotal: 400,
    capacityOccupied: 160,
    contact: '+92 (52) 429-1122',
    status: 'OPEN'
  },
  {
    id: 'SH-04',
    name: 'Lahore Ravi Relief Camp #1',
    address: 'Shahdara Flyover Sector, Lahore',
    lat: 31.620,
    lng: 74.290,
    capacityTotal: 800,
    capacityOccupied: 210,
    contact: '+92 (42) 992-1122',
    status: 'OPEN'
  }
];

// Pre-seeded Citizen Incident Reports
export const INITIAL_CITIZEN_REPORTS = [
  {
    id: 'REP-901',
    title: 'Severe Street Flooding near East Underpass',
    category: 'Submerged Roadway',
    severity: 'HIGH',
    lat: 51.5150,
    lng: -0.0880,
    reporterName: 'David K.',
    timestamp: '15 mins ago',
    description: 'Water level reached 0.6m over curb. Vehicles stalling near East Estuary access.',
    status: 'VERIFIED'
  },
  {
    id: 'REP-902',
    title: 'Clogged River Drainage Channel',
    category: 'Debris Blockage',
    severity: 'MEDIUM',
    lat: 51.4920,
    lng: -0.1450,
    reporterName: 'Sarah M.',
    timestamp: '42 mins ago',
    description: 'Fallen branches completely blocking spillway grate behind Central Channel.',
    status: 'PENDING'
  },
  {
    id: 'REP-903',
    title: 'Embankment Erosion Warning',
    category: 'Structural Failure',
    severity: 'CRITICAL',
    lat: 51.5320,
    lng: -0.1580,
    reporterName: 'Municipal Patrol #4',
    timestamp: '1 hour ago',
    description: 'Northern embankment soil slumping rapidly into waterway. Immediate barrier needed.',
    status: 'DISPATCHED'
  }
];

/**
 * Calculates Cloud Risk Score and Status for a river station.
 */
export function calculateRiskIndex(waterLevel, maxSafeLevel, criticalLevel, rainfallRate) {
  const waterRatio = waterLevel / maxSafeLevel;
  const capacityPct = Math.min(100, Math.round(waterRatio * 100));
  
  // Rainfall weight adjustment (0 to 100mm/hr)
  const rainfallWeight = Math.min(100, (rainfallRate / 70) * 100);
  
  // Risk formula: 65% water capacity + 35% rainfall rate
  const riskScore = Math.min(100, Math.round((capacityPct * 0.65) + (rainfallWeight * 0.35)));

  let status = 'safe';
  let recommendation = 'Normal conditions. Telemetry within safe parameters.';

  if (waterLevel >= criticalLevel || riskScore >= 75) {
    status = 'critical';
    recommendation = 'CRITICAL ALERT: Imminent overflow risk. Dispatch emergency barrier squad & activate sirens!';
  } else if (waterLevel >= maxSafeLevel || riskScore >= 50) {
    status = 'warning';
    recommendation = 'WARNING: Water approaching capacity limits. Prepare flood gates and notify evacuation teams.';
  }

  return {
    riskScore,
    capacityPct,
    status,
    recommendation
  };
}

/**
 * Telemetry Stream Simulation Generator
 */
export function generateSimulatedTelemetry(currentStations, mode = 'normal') {
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return currentStations.map(station => {
    let levelDelta = 0;
    let rainDelta = 0;

    if (mode === 'storm') {
      // Simulate heavy storm: levels rise by 0.1m - 0.35m, rainfall increases
      levelDelta = (Math.random() * 0.25) + 0.10;
      rainDelta = (Math.random() * 8) + 4;
    } else if (mode === 'receding') {
      // Receding flood waters
      levelDelta = -((Math.random() * 0.15) + 0.05);
      rainDelta = -((Math.random() * 5) + 2);
    } else {
      // Normal micro fluctuations (-0.05 to +0.05)
      levelDelta = (Math.random() * 0.1) - 0.04;
      rainDelta = (Math.random() * 3) - 1.5;
    }

    const newWaterLevel = Math.max(0.5, parseFloat((station.waterLevel + levelDelta).toFixed(2)));
    const newRainfall = Math.max(0, parseFloat((station.rainfallRate + rainDelta).toFixed(1)));
    const newFlowRate = Math.max(10, parseFloat((station.flowRate + (levelDelta * 20)).toFixed(1)));

    const riskInfo = calculateRiskIndex(newWaterLevel, station.maxSafeLevel, station.criticalLevel, newRainfall);

    // Update historical chart data array
    const updatedHistory = [
      ...station.history.slice(1),
      { time: nowStr, level: newWaterLevel, rainfall: newRainfall }
    ];

    return {
      ...station,
      waterLevel: newWaterLevel,
      rainfallRate: newRainfall,
      flowRate: newFlowRate,
      status: riskInfo.status,
      history: updatedHistory
    };
  });
}

/**
 * Calculates overall regional risk stats
 */
export function getRegionalOverviewStats(stations) {
  const total = stations.length;
  const criticalCount = stations.filter(s => s.status === 'critical').length;
  const warningCount = stations.filter(s => s.status === 'warning').length;
  const safeCount = stations.filter(s => s.status === 'safe').length;

  const avgWaterLevel = (stations.reduce((acc, s) => acc + s.waterLevel, 0) / total).toFixed(2);
  const maxRainfall = Math.max(...stations.map(s => s.rainfallRate)).toFixed(1);
  const highestRiskStation = [...stations].sort((a, b) => b.waterLevel/b.maxSafeLevel - a.waterLevel/a.maxSafeLevel)[0];

  return {
    total,
    criticalCount,
    warningCount,
    safeCount,
    avgWaterLevel,
    maxRainfall,
    highestRiskStation
  };
}
