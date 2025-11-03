-- Quick check: Do venues exist in the database?
SELECT COUNT(*) as venue_count FROM venues;

-- If count is 0, you need to run the seed_data.sql file
-- If count > 0, venues exist and there might be another issue

-- Show all venues
SELECT id, name, address, city, state, created_at 
FROM venues 
ORDER BY created_at DESC;

