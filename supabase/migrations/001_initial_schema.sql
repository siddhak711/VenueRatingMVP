-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Artists table (user profiles)
CREATE TABLE IF NOT EXISTS artists (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT,
  genre TEXT[] DEFAULT ARRAY[]::TEXT[],
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Bands table (artist band associations)
CREATE TABLE IF NOT EXISTS bands (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  artist_id UUID NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
  band_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Venues table
CREATE TABLE IF NOT EXISTS venues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  address TEXT,
  city TEXT DEFAULT 'New York',
  state TEXT DEFAULT 'NY',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Venue ratings table
CREATE TABLE IF NOT EXISTS venue_ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  venue_id UUID NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
  artist_id UUID NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
  communication INTEGER NOT NULL CHECK (communication >= 1 AND communication <= 5),
  sound INTEGER NOT NULL CHECK (sound >= 1 AND sound <= 5),
  backline INTEGER NOT NULL CHECK (backline >= 1 AND backline <= 5),
  staff INTEGER NOT NULL CHECK (staff >= 1 AND staff <= 5),
  overall NUMERIC(3, 2) NOT NULL,
  review_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(venue_id, artist_id)
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_venue_ratings_venue_id ON venue_ratings(venue_id);
CREATE INDEX IF NOT EXISTS idx_venue_ratings_artist_id ON venue_ratings(artist_id);
CREATE INDEX IF NOT EXISTS idx_venues_name ON venues(name);
CREATE INDEX IF NOT EXISTS idx_bands_artist_id ON bands(artist_id);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_artists_updated_at BEFORE UPDATE ON artists
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_venue_ratings_updated_at BEFORE UPDATE ON venue_ratings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE bands ENABLE ROW LEVEL SECURITY;
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE venue_ratings ENABLE ROW LEVEL SECURITY;

-- Artists policies
-- Users can read all artist profiles
CREATE POLICY "Artists are viewable by everyone" ON artists
  FOR SELECT USING (true);

-- Users can only update their own artist profile
CREATE POLICY "Users can update own artist profile" ON artists
  FOR UPDATE USING (auth.uid() = id);

-- Users can insert their own artist profile
CREATE POLICY "Users can insert own artist profile" ON artists
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Bands policies
-- Anyone can read bands
CREATE POLICY "Bands are viewable by everyone" ON bands
  FOR SELECT USING (true);

-- Users can insert bands for themselves
CREATE POLICY "Users can insert own bands" ON bands
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM artists WHERE artists.id = bands.artist_id AND artists.id = auth.uid()
    )
  );

-- Users can update their own bands
CREATE POLICY "Users can update own bands" ON bands
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM artists WHERE artists.id = bands.artist_id AND artists.id = auth.uid()
    )
  );

-- Users can delete their own bands
CREATE POLICY "Users can delete own bands" ON bands
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM artists WHERE artists.id = bands.artist_id AND artists.id = auth.uid()
    )
  );

-- Venues policies
-- Anyone can read venues
CREATE POLICY "Venues are viewable by everyone" ON venues
  FOR SELECT USING (true);

-- Authenticated users can create venues
CREATE POLICY "Authenticated users can create venues" ON venues
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Venue ratings policies
-- Anyone can read venue ratings
CREATE POLICY "Venue ratings are viewable by everyone" ON venue_ratings
  FOR SELECT USING (true);

-- Users can only insert ratings for themselves
CREATE POLICY "Users can insert own ratings" ON venue_ratings
  FOR INSERT WITH CHECK (auth.uid() = artist_id);

-- Users can only update their own ratings
CREATE POLICY "Users can update own ratings" ON venue_ratings
  FOR UPDATE USING (auth.uid() = artist_id);

-- Users can only delete their own ratings
CREATE POLICY "Users can delete own ratings" ON venue_ratings
  FOR DELETE USING (auth.uid() = artist_id);

