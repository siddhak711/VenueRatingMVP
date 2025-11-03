-- Complete Dummy Dataset: 10 Venues with Sample Ratings
-- Run this SQL in your Supabase SQL Editor

-- ============================================
-- STEP 1: Insert 10 Venues
-- ============================================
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

-- ============================================
-- STEP 2: Create Test Artist Accounts
-- ============================================
-- Note: You'll need to create these users through the Supabase Auth UI first
-- Then update the emails in the queries below to match, or use the user IDs directly

-- After creating test users, update their artist profiles:
-- UPDATE artists SET 
--   name = 'Alex Martinez',
--   genre = ARRAY['Indie Rock', 'Alternative'],
--   location = 'Brooklyn, NY'
-- WHERE email = 'test1@example.com';

-- ============================================
-- STEP 3: Add Sample Ratings (Run after artists exist)
-- ============================================
-- Replace 'ARTIST_ID_1' and 'ARTIST_ID_2' with actual user IDs from auth.users

-- Sample ratings for The Bowery Ballroom
/*
INSERT INTO venue_ratings (venue_id, artist_id, communication, sound, backline, staff, overall, review_text)
SELECT 
  v.id,
  'ARTIST_ID_1'::uuid,
  5,
  5,
  4,
  5,
  4.75,
  'Excellent venue! Sound quality is top-notch and the staff is very professional. Quick responses to all emails.'
FROM venues v WHERE v.name = 'The Bowery Ballroom';

INSERT INTO venue_ratings (venue_id, artist_id, communication, sound, backline, staff, overall, review_text)
SELECT 
  v.id,
  'ARTIST_ID_2'::uuid,
  4,
  5,
  3,
  4,
  4.0,
  'Great sound system, but had to bring some equipment. Staff was helpful though.'
FROM venues v WHERE v.name = 'The Bowery Ballroom';

-- Sample ratings for Brooklyn Bowl
INSERT INTO venue_ratings (venue_id, artist_id, communication, sound, backline, staff, overall, review_text)
SELECT 
  v.id,
  'ARTIST_ID_1'::uuid,
  3,
  4,
  5,
  4,
  4.0,
  'Amazing backline! Everything you need is there. Communication could be faster.'
FROM venues v WHERE v.name = 'Brooklyn Bowl';
*/

-- ============================================
-- QUICK SETUP INSTRUCTIONS:
-- ============================================
-- 1. Run STEP 1 above (venues will be created)
-- 2. Create 2-3 test user accounts in Supabase Auth dashboard or through your app
-- 3. Get their user IDs: SELECT id, email FROM auth.users;
-- 4. Update artist profiles: UPDATE artists SET name = 'Test Artist', genre = ARRAY['Rock'], location = 'NYC' WHERE id = 'USER_ID';
-- 5. Uncomment and run STEP 3 queries, replacing ARTIST_ID placeholders with actual UUIDs

-- ============================================
-- ALTERNATIVE: Complete Auto-Seed (Advanced)
-- ============================================
-- This creates a complete dataset if you want to bypass auth temporarily
-- (Only use this for development/testing)

-- First, create a test user manually or use:
/*
DO $$
DECLARE
  test_user_id UUID;
  venue_record RECORD;
  rating_values INTEGER[];
BEGIN
  -- Create a temporary user (you'll need to set up auth separately)
  -- For now, just insert venues and manually add users/ratings later
  
  -- Get all venues
  FOR venue_record IN SELECT id, name FROM venues LIMIT 5
  LOOP
    -- Example: This would work if you have user IDs
    -- You'd insert ratings here
    NULL;
  END LOOP;
END $$;
*/

