/**
 * FLOODWATCH Data Service - Interfacing with Supabase Cloud & Local Persistence
 */

import { supabase } from '../lib/supabaseClient';
import { calculateFloodRiskScore, DEFAULT_RISK_WEIGHTS } from './riskEngine';

/**
 * Fetch real locations + latest readings from Supabase cloud database
 */
export async function fetchLocationsFromSupabase() {
  // Fetch locations
  const { data: locs, error: locErr } = await supabase
    .from('locations')
    .select('*')
    .order('zone', { ascending: true });

  if (locErr || !locs || locs.length === 0) throw new Error(locErr?.message || 'No locations found');

  // For each location, fetch the latest flood reading
  const enriched = await Promise.all(locs.map(async (loc) => {
    const { data: readings } = await supabase
      .from('flood_readings')
      .select('*')
      .eq('location_id', loc.id)
      .order('recorded_at', { ascending: false })
      .limit(2);

    const latest = readings?.[0];
    const previous = readings?.[1];

    return {
      ...loc,
      currentReading: latest
        ? { water_level: latest.water_level, rainfall: latest.rainfall, river_flow: latest.river_flow, recorded_at: latest.recorded_at }
        : { water_level: 3.0, rainfall: 10, river_flow: 300, recorded_at: new Date().toISOString() },
      previousWaterLevel: previous?.water_level ?? null,
    };
  }));

  return enriched;
}

/**
 * Push a new sensor reading to Supabase flood_readings table
 */
export async function pushReadingToSupabase(locationId, reading) {
  const { error } = await supabase.from('flood_readings').insert({
    location_id: locationId,
    water_level: reading.water_level,
    rainfall: reading.rainfall,
    river_flow: reading.river_flow,
    recorded_at: new Date().toISOString(),
  });
  if (error) console.warn('[FLOODWATCH] Push reading error:', error.message);
}


// Pre-seeded Locations (Zone A Critical, Zone B Warning, Zone C Safe, Zone D Watch)
export const INITIAL_LOCATIONS = [
  {
    id: 'loc-zone-a',
    name: 'Zone A — River Estuary Dam',
    zone: 'Zone A',
    lat: 51.5200,
    lng: -0.0900,
    warning_level: 6.50,
    critical_level: 7.50,
    currentReading: {
      water_level: 7.45,
      rainfall: 82.0,
      river_flow: 920.0,
      recorded_at: new Date().toISOString()
    },
    previousWaterLevel: 6.90
  },
  {
    id: 'loc-zone-b',
    name: 'Zone B — Highland Tributary Bridge',
    zone: 'Zone B',
    lat: 51.5350,
    lng: -0.1600,
    warning_level: 6.00,
    critical_level: 7.00,
    currentReading: {
      water_level: 6.85,
      rainfall: 58.0,
      river_flow: 780.0,
      recorded_at: new Date().toISOString()
    },
    previousWaterLevel: 6.40
  },
  {
    id: 'loc-zone-c',
    name: 'Zone C — Central Basin Channel',
    zone: 'Zone C',
    lat: 51.4980,
    lng: -0.1400,
    warning_level: 5.50,
    critical_level: 6.80,
    currentReading: {
      water_level: 3.10,
      rainfall: 12.0,
      river_flow: 340.0,
      recorded_at: new Date().toISOString()
    },
    previousWaterLevel: 3.05
  },
  {
    id: 'loc-zone-d',
    name: 'Zone D — West Valley Catchment',
    zone: 'Zone D',
    lat: 51.4850,
    lng: -0.1850,
    warning_level: 5.20,
    critical_level: 6.50,
    currentReading: {
      water_level: 5.80,
      rainfall: 44.0,
      river_flow: 610.0,
      recorded_at: new Date().toISOString()
    },
    previousWaterLevel: 5.50
  }
];

// Historical time-series generator for Recharts graphs
export function generateLocationHistory(location) {
  const times = ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', 'Live'];
  const baseWater = location.currentReading.water_level;
  const baseRain = location.currentReading.rainfall;

  return times.map((t, idx) => {
    const factor = (idx + 1) / times.length;
    const water = Math.max(1.5, parseFloat((baseWater * (0.6 + factor * 0.4)).toFixed(2)));
    const rain = Math.max(0, parseFloat((baseRain * (0.4 + factor * 0.6)).toFixed(1)));
    const flow = Math.round(water * 120);

    const risk = calculateFloodRiskScore({
      waterLevel: water,
      warningLevel: location.warning_level,
      criticalLevel: location.critical_level,
      rainfall: rain,
      riverFlow: flow
    });

    return {
      time: t,
      water_level: water,
      rainfall: rain,
      river_flow: flow,
      risk_score: risk.riskScore
    };
  });
}

/**
 * Evaluates all locations using Risk Engine and returns combined stats & alerts
 */
export function processSupabaseFloodData(locations, weights = DEFAULT_RISK_WEIGHTS) {
  const processed = locations.map(loc => {
    const risk = calculateFloodRiskScore({
      waterLevel: loc.currentReading.water_level,
      warningLevel: loc.warning_level,
      criticalLevel: loc.critical_level,
      rainfall: loc.currentReading.rainfall,
      riverFlow: loc.currentReading.river_flow,
      previousWaterLevel: loc.previousWaterLevel,
      weights
    });

    return {
      ...loc,
      risk,
      history: generateLocationHistory(loc)
    };
  });

  // Generate automated alerts
  const alerts = [];
  processed.forEach(loc => {
    if (loc.risk.status === 'CRITICAL') {
      alerts.push({
        id: `alt-crit-${loc.id}`,
        locationId: loc.id,
        locationName: loc.name,
        severity: 'CRITICAL',
        title: `🔴 CRITICAL FLOOD ALERT — ${loc.zone}`,
        message: `Water level reached ${loc.currentReading.water_level}m (Critical: ${loc.critical_level}m). Flow rate: ${loc.currentReading.river_flow} m³/s.`,
        triggeredAt: 'Just now'
      });
    } else if (loc.risk.status === 'WARNING') {
      alerts.push({
        id: `alt-warn-${loc.id}`,
        locationId: loc.id,
        locationName: loc.name,
        severity: 'WARNING',
        title: `🟠 HEAVY RAINFALL WARNING — ${loc.zone}`,
        message: `Precipitation stream at ${loc.currentReading.rainfall} mm/hr. Water level approaching limit at ${loc.currentReading.water_level}m.`,
        triggeredAt: '4 mins ago'
      });
    } else if (loc.risk.trend === 'RISING' && loc.risk.riskScore > 35) {
      alerts.push({
        id: `alt-watch-${loc.id}`,
        locationId: loc.id,
        locationName: loc.name,
        severity: 'WATCH',
        title: `🟡 RISING RISK WATCH — ${loc.zone}`,
        message: `Risk score increased to ${loc.risk.riskScore}/100. Trend: RISING ↗.`,
        triggeredAt: '12 mins ago'
      });
    }
  });

  return {
    processedLocations: processed,
    alerts
  };
}
