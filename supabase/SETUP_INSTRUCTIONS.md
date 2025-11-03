# Database Setup Instructions

## ⚠️ Important: Run Migrations in Order

You **must** run the schema migration **before** running the seed data.

## Step 1: Create the Database Schema

1. Open your **Supabase Dashboard**
2. Go to **SQL Editor**
3. Open the file: `supabase/migrations/001_initial_schema.sql`
4. Copy **ALL** the contents
5. Paste into the SQL Editor
6. Click **Run** (or press ⌘⏎ / Ctrl+Enter)

This creates all the tables:
- `artists`
- `bands`
- `venues`
- `venue_ratings`

Plus all the security policies (RLS).

**Verify it worked:** You should see "Success" with no errors.

## Step 2: Add Sample Venues

1. Still in **SQL Editor**
2. Open the file: `supabase/seed_data.sql`
3. Copy **ALL** the contents
4. Paste into the SQL Editor
5. Click **Run**

This adds 10 venues to your database.

**Verify it worked:** You should see a table with 10 rows showing the venues.

## Step 3: Verify in Your App

1. Make sure your `.env.local` has the correct Supabase credentials
2. Run `npm run dev`
3. Visit `http://localhost:3000/venues`
4. You should see all 10 venues listed!

## Troubleshooting

**Error: "relation 'venues' does not exist"**
- ✅ Solution: You skipped Step 1. Go back and run `001_initial_schema.sql` first.

**Error: "relation already exists"**
- ✅ This is fine! It means the tables already exist. You can skip Step 1 and go to Step 2.

**No venues showing in app**
- Check that you ran Step 2 successfully
- Verify venues exist: In Supabase Dashboard → Table Editor → `venues`
- Make sure your `.env.local` has the correct Supabase URL and keys
- Restart your dev server: `npm run dev`

## Quick Check Queries

After running both migrations, you can verify with:

```sql
-- Check if tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check venues count
SELECT COUNT(*) FROM venues;

-- View all venues
SELECT * FROM venues;
```

