import { createClient } from '@supabase/supabase-js';

// Real Supabase Cloud Project — whiqlqdgnqjsjdlektmz
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://whiqlqdgnqjsjdlektmz.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoaXFscWRnbnFqc2pkbGVrdG16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY1ODY4MjgsImV4cCI6MjEwMjE2MjgyOH0.cm_y2UEAFPnKKAqdh30bYfnPYzSxVtwhRb8zR0-kxa0';

// Initialize Supabase Client with Realtime enabled
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: { params: { eventsPerSecond: 10 } }
});

/**
 * SQL DDL Schema creation script for Supabase SQL Editor
 * Saved as reference for presentation and documentation
 */
export const SUPABASE_SCHEMA_SQL = `
-- 1. Create Locations Table
CREATE TABLE IF NOT EXISTS public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  zone TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  warning_level DOUBLE PRECISION DEFAULT 5.0,
  critical_level DOUBLE PRECISION DEFAULT 6.5,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Flood Readings Table
CREATE TABLE IF NOT EXISTS public.flood_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES public.locations(id) ON DELETE CASCADE,
  water_level DOUBLE PRECISION NOT NULL,
  rainfall DOUBLE PRECISION NOT NULL,
  river_flow DOUBLE PRECISION NOT NULL,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Risk Analysis Table
CREATE TABLE IF NOT EXISTS public.risk_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES public.locations(id) ON DELETE CASCADE,
  risk_score INT NOT NULL,
  status TEXT NOT NULL,
  trend TEXT NOT NULL,
  trajectory_text TEXT,
  computed_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Alerts Table
CREATE TABLE IF NOT EXISTS public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES public.locations(id) ON DELETE CASCADE,
  severity TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'ACTIVE',
  triggered_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS) Policies
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flood_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.risk_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

-- Allow public read access to flood monitoring data
CREATE POLICY "Public Read Access" ON public.locations FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON public.flood_readings FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON public.risk_analysis FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON public.alerts FOR SELECT USING (true);
`;
