# Adding Dummy Data to Your Venue Reviews Platform

## Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase/seed_data.sql`
4. Run the SQL query

## Option 2: Using Supabase CLI

If you have Supabase CLI installed:

```bash
supabase db reset  # This will run all migrations including seed data
# OR
psql -h your-db-host -U postgres -d postgres -f supabase/seed_data.sql
```

## What's Included

The seed file includes:
- **10 venues** in NYC and surrounding areas with:
  - Name
  - Address
  - City
  - State

## Adding Ratings

To add ratings, you have two options:

### Option A: Through the UI
1. Sign up/login as an artist
2. Navigate to a venue
3. Submit ratings through the form

### Option B: Via SQL (after creating artist accounts)
After artists sign up, you can add ratings directly via SQL:

```sql
-- Get venue ID
SELECT id, name FROM venues WHERE name = 'The Bowery Ballroom';

-- Get artist ID (from auth.users after they sign up)
SELECT id, email FROM auth.users;

-- Insert rating
INSERT INTO venue_ratings (venue_id, artist_id, communication, sound, backline, staff, overall, review_text)
VALUES (
  'venue-uuid-here',
  'artist-uuid-here',
  4,  -- communication rating (1-5)
  5,  -- sound rating (1-5)
  3,  -- backline rating (1-5)
  4,  -- staff rating (1-5)
  4.0, -- overall (average)
  'Great venue with excellent sound system!'
);
```

