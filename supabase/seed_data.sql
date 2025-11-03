-- ============================================
-- Dummy Dataset: 10 NYC Venues
-- ============================================
-- ⚠️ IMPORTANT: Run 001_initial_schema.sql FIRST!
-- This file requires the 'venues' table to exist.
-- ============================================

-- Insert 10 venues with complete data (name, address, city, state)
INSERT INTO venues (name, address, city, state) VALUES
('The Bowery Ballroom', '6 Delancey St', 'New York', 'NY'),
('Brooklyn Bowl', '61 Wythe Ave', 'Brooklyn', 'NY'),
('Terminal 5', '610 W 56th St', 'New York', 'NY'),
('Mercury Lounge', '217 E Houston St', 'New York', 'NY'),
('Music Hall of Williamsburg', '66 N 6th St', 'Brooklyn', 'NY'),
('Rough Trade NYC', '64 N 9th St', 'Brooklyn', 'NY'),
('Baby''s All Right', '146 Broadway', 'Brooklyn', 'NY'),
('The Stone Pony', '913 Ocean Ave', 'Asbury Park', 'NJ'),
('Irving Plaza', '17 Irving Pl', 'New York', 'NY'),
('Elsewhere', '599 Johnson Ave', 'Brooklyn', 'NY')
ON CONFLICT DO NOTHING;

-- Verify the data was inserted
SELECT id, name, address, city, state, created_at 
FROM venues 
ORDER BY created_at DESC 
LIMIT 10;

-- Note: To create ratings, you'll need to:
-- 1. Sign up as artists through the app (which creates artist profiles)
-- 2. Then add ratings through the UI or via direct SQL insert with valid artist_id

-- Sample SQL to add ratings (replace artist_id with actual user IDs from auth.users):
-- INSERT INTO venue_ratings (venue_id, artist_id, communication, sound, backline, staff, overall, review_text)
-- SELECT 
--   v.id,
--   'YOUR_ARTIST_ID_HERE'::uuid,
--   4,
--   5,
--   3,
--   4,
--   4.0,
--   'Great sound system and friendly staff. Communication was quick and clear.'
-- FROM venues v WHERE v.name = 'The Bowery Ballroom';

