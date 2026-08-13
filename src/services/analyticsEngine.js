/**
 * Cloud Flood Analytics & Sensor Telemetry Engine
 * Calculates real-time flood risk scores, processes telemetry streams, and simulates weather conditions.
 */

// Baseline IoT River Sensor Stations (Hudson / River Basin Simulation Coordinates)
export const INITIAL_STATIONS = [
  {
    id: 'ST-101',
    name: 'North Delta Dam Station',
    river: 'Grand River North',
    lat: 51.5074,
    lng: -0.1278,
    waterLevel: 4.85, // Current meters
    maxSafeLevel: 6.00, // Safe threshold meters
    criticalLevel: 7.20, // Critical threshold meters
    rainfallRate: 38.5, // mm/hr
    flowRate: 142.0, // m³/s
    status: 'warning', // safe, warning, critical
    history: [
      { time: '02:00', level: 3.2, rainfall: 10 },
      { time: '04:00', level: 3.6, rainfall: 18 },
      { time: '06:00', level: 4.1, rainfall: 25 },
      { time: '08:00', level: 4.5, rainfall: 32 },
      { time: '10:00', level: 4.85, rainfall: 38.5 }
    ]
  },
  {
    id: 'ST-102',
    name: 'East Estuary Waterway',
    river: 'Grand River East',
    lat: 51.5200,
    lng: -0.0900,
    waterLevel: 7.45,
    maxSafeLevel: 6.50,
    criticalLevel: 7.50,
    rainfallRate: 62.0,
    flowRate: 210.5,
    status: 'critical',
    history: [
      { time: '02:00', level: 4.5, rainfall: 20 },
      { time: '04:00', level: 5.4, rainfall: 35 },
      { time: '06:00', level: 6.2, rainfall: 48 },
      { time: '08:00', level: 7.0, rainfall: 55 },
      { time: '10:00', level: 7.45, rainfall: 62.0 }
    ]
  },
  {
    id: 'ST-103',
    name: 'Central City Basin Bridge',
    river: 'Central Channel',
    lat: 51.4980,
    lng: -0.1400,
    waterLevel: 3.10,
    maxSafeLevel: 5.50,
    criticalLevel: 6.80,
    rainfallRate: 12.0,
    flowRate: 85.0,
    status: 'safe',
    history: [
      { time: '02:00', level: 2.8, rainfall: 5 },
      { time: '04:00', level: 2.9, rainfall: 8 },
      { time: '06:00', level: 3.0, rainfall: 10 },
      { time: '08:00', level: 3.1, rainfall: 11 },
      { time: '10:00', level: 3.1, rainfall: 12.0 }
    ]
  },
  {
    id: 'ST-104',
    name: 'West Valley Upstream Basin',
    river: 'West River Tributary',
    lat: 51.4850,
    lng: -0.1850,
    waterLevel: 5.80,
    maxSafeLevel: 5.20,
    criticalLevel: 6.50,
    rainfallRate: 44.0,
    flowRate: 175.2,
    status: 'warning',
    history: [
      { time: '02:00', level: 3.8, rainfall: 15 },
      { time: '04:00', level: 4.4, rainfall: 24 },
      { time: '06:00', level: 5.1, rainfall: 35 },
      { time: '08:00', level: 5.5, rainfall: 40 },
      { time: '10:00', level: 5.8, rainfall: 44.0 }
    ]
  },
  {
    id: 'ST-105',
    name: 'Southern Reservoir Sluice',
    river: 'South Catchment Lake',
    lat: 51.4720,
    lng: -0.1100,
    waterLevel: 2.40,
    maxSafeLevel: 4.80,
    criticalLevel: 5.90,
    rainfallRate: 8.5,
    flowRate: 45.0,
    status: 'safe',
    history: [
      { time: '02:00', level: 2.2, rainfall: 4 },
      { time: '04:00', level: 2.3, rainfall: 6 },
      { time: '06:00', level: 2.35, rainfall: 7 },
      { time: '08:00', level: 2.4, rainfall: 8 },
      { time: '10:00', level: 2.4, rainfall: 8.5 }
    ]
  },
  {
    id: 'ST-106',
    name: 'Highland Ridge Spillway',
    river: 'Highland Tributary',
    lat: 51.5350,
    lng: -0.1600,
    waterLevel: 6.85,
    maxSafeLevel: 6.00,
    criticalLevel: 7.00,
    rainfallRate: 58.0,
    flowRate: 195.0,
    status: 'critical',
    history: [
      { time: '02:00', level: 4.1, rainfall: 18 },
      { time: '04:00', level: 5.0, rainfall: 30 },
      { time: '06:00', level: 5.9, rainfall: 45 },
      { time: '08:00', level: 6.4, rainfall: 52 },
      { time: '10:00', level: 6.85, rainfall: 58.0 }
    ]
  }
];

// Pre-seeded Emergency Shelters
export const INITIAL_SHELTERS = [
  {
    id: 'SH-01',
    name: 'Central Community Dome Shelter',
    address: '45 Civic Center Plaza',
    lat: 51.5050,
    lng: -0.1320,
    capacityTotal: 500,
    capacityOccupied: 340,
    contact: '+1 (555) 019-2831',
    status: 'OPEN'
  },
  {
    id: 'SH-02',
    name: 'North Heights High Gymnasium',
    address: '128 Highland Drive',
    lat: 51.5280,
    lng: -0.1500,
    capacityTotal: 300,
    capacityOccupied: 295,
    contact: '+1 (555) 019-9482',
    status: 'NEAR_FULL'
  },
  {
    id: 'SH-03',
    name: 'Westside Sports Complex',
    address: '88 Riverview Avenue',
    lat: 51.4880,
    lng: -0.1700,
    capacityTotal: 650,
    capacityOccupied: 180,
    contact: '+1 (555) 019-4411',
    status: 'OPEN'
  },
  {
    id: 'SH-04',
    name: 'St. Jude Emergency Center',
    address: '12 Church Road',
    lat: 51.4780,
    lng: -0.0950,
    capacityTotal: 250,
    capacityOccupied: 250,
    contact: '+1 (555) 019-8833',
    status: 'FULL'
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
