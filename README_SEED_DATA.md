# Adding Dummy Data to Your Venue Reviews Platform

This guide will help you populate your database with 10 sample venues.

## Quick Start

### Step 1: Add Venues
1. Open your Supabase project dashboard
2. Go to **SQL Editor**
3. Copy and paste the contents of `supabase/seed_data.sql`
4. Click **Run** to execute

This will create 10 venues with all required fields:
- ✅ Name
- ✅ Address  
- ✅ City
- ✅ State

### Step 2: Verify
After running, you should see all 10 venues when you:
- Visit `/venues` in your app
- Query the venues table in Supabase

## Venues Included

1. **The Bowery Ballroom** - Lower East Side, NYC
2. **Brooklyn Bowl** - Williamsburg, Brooklyn
3. **Terminal 5** - Hell's Kitchen, NYC
4. **Mercury Lounge** - Lower East Side, NYC
5. **Music Hall of Williamsburg** - Williamsburg, Brooklyn
6. **Rough Trade NYC** - Williamsburg, Brooklyn
7. **Baby's All Right** - Williamsburg, Brooklyn
8. **The Stone Pony** - Asbury Park, NJ
9. **Irving Plaza** - Union Square, NYC
10. **Elsewhere** - Bushwick, Brooklyn

## Adding Ratings

Ratings require artist accounts. To add sample ratings:

### Option A: Through the UI (Recommended)
1. Sign up as 2-3 test artists through your app
2. Navigate to different venues
3. Submit ratings through the review form

### Option B: Via SQL
1. Get user IDs after signup:
   ```sql
   SELECT id, email FROM auth.users;
   ```

2. Update artist profiles:
   ```sql
   UPDATE artists SET 
     name = 'Test Artist',
     genre = ARRAY['Rock', 'Indie'],
     location = 'Brooklyn, NY'
   WHERE id = 'your-user-id-here';
   ```

3. Add ratings:
   ```sql
   INSERT INTO venue_ratings (venue_id, artist_id, communication, sound, backline, staff, overall, review_text)
   SELECT 
     v.id,
     'your-user-id-here'::uuid,
     4,  -- communication
     5,  -- sound
     3,  -- backline
     4,  -- staff
     4.0, -- overall (calculated average)
     'Great venue!'
   FROM venues v WHERE v.name = 'The Bowery Ballroom';
   ```

## Troubleshooting

**Venues not showing?**
- Check that you ran the SQL without errors
- Verify in Supabase Table Editor that venues exist
- Clear browser cache and refresh

**Getting permission errors?**
- Make sure RLS policies are set up correctly
- Verify you're logged in as an authenticated user

## Next Steps

After adding venues:
- Test the search functionality
- Try adding a venue through the UI
- Create test artist accounts
- Add sample ratings to see the platform in action

