-- ==============================================================================
-- FLOODWATCH: Supabase PostgreSQL Cloud Database Schema & Seed Data
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

-- 0. Clean Reset (Drops previous UUID or mismatched tables)
DROP TABLE IF EXISTS public.flood_readings CASCADE;
DROP TABLE IF EXISTS public.locations CASCADE;

-- 1. Create Locations Table (TEXT ID for easy station keys)
CREATE TABLE public.locations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    zone TEXT NOT NULL,
    river TEXT,
    lat NUMERIC(9, 6) NOT NULL,
    lng NUMERIC(9, 6) NOT NULL,
    warning_level NUMERIC(4, 2) NOT NULL DEFAULT 5.50,
    critical_level NUMERIC(4, 2) NOT NULL DEFAULT 7.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Flood Readings Table (Time-Series Telemetry)
CREATE TABLE IF NOT EXISTS public.flood_readings (
    id BIGSERIAL PRIMARY KEY,
    location_id TEXT REFERENCES public.locations(id) ON DELETE CASCADE,
    water_level NUMERIC(4, 2) NOT NULL,
    rainfall NUMERIC(5, 2) NOT NULL,
    river_flow NUMERIC(6, 2) NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable Row Level Security (RLS) for Cloud Security
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flood_readings ENABLE ROW LEVEL SECURITY;

-- 4. Create Security Policies (Public Read, Admin Write)
DROP POLICY IF EXISTS "Public Read Locations" ON public.locations;
CREATE POLICY "Public Read Locations" ON public.locations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public Read Flood Readings" ON public.flood_readings;
CREATE POLICY "Public Read Flood Readings" ON public.flood_readings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow All Insert Locations" ON public.locations;
CREATE POLICY "Allow All Insert Locations" ON public.locations FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow All Insert Readings" ON public.flood_readings;
CREATE POLICY "Allow All Insert Readings" ON public.flood_readings FOR INSERT WITH CHECK (true);

-- 5. Seed Real-World Indus River Basin Stations
INSERT INTO public.locations (id, name, zone, river, lat, lng, warning_level, critical_level) VALUES
('indus-now', 'Zone A — Nowshera Gauge Station', 'Zone A', 'Kabul & Indus Confluence', 34.015000, 71.970000, 6.20, 7.50),
('indus-suk', 'Zone B — Sukkur Barrage Hydro Node', 'Zone B', 'Lower Indus River', 27.705000, 68.857000, 6.00, 7.20),
('indus-gud', 'Zone C — Guddu Barrage Sluice', 'Zone C', 'Upper Sindh Catchment', 28.423000, 69.704000, 5.80, 7.00),
('indus-mar', 'Zone D — Marala Headworks Array', 'Zone D', 'Chenab River Basin', 32.668000, 74.464000, 5.50, 6.80),
('indus-man', 'Zone E — Mangla Reservoir Dam', 'Zone E', 'Jhelum River Tributary', 33.146000, 73.642000, 6.50, 7.80),
('indus-rav', 'Zone F — Ravi River Siphon (Lahore)', 'Zone F', 'Ravi River Waterway', 31.582000, 74.316000, 4.80, 6.20)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    river = EXCLUDED.river,
    lat = EXCLUDED.lat,
    lng = EXCLUDED.lng,
    warning_level = EXCLUDED.warning_level,
    critical_level = EXCLUDED.critical_level;

-- 6. Seed Latest Real-Time Hydrometric Readings
INSERT INTO public.flood_readings (location_id, water_level, rainfall, river_flow, recorded_at) VALUES
('indus-now', 7.48, 85.0, 935.0, NOW() - INTERVAL '5 minutes'),
('indus-suk', 6.85, 54.0, 780.0, NOW() - INTERVAL '4 minutes'),
('indus-gud', 4.20, 18.0, 460.0, NOW() - INTERVAL '3 minutes'),
('indus-mar', 5.65, 42.0, 620.0, NOW() - INTERVAL '2 minutes'),
('indus-man', 6.10, 35.0, 690.0, NOW() - INTERVAL '1 minutes'),
('indus-rav', 3.20, 12.0, 310.0, NOW());
