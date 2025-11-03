# How to Run Step 1: Create Database Schema

## Step-by-Step Guide

### Step 1.1: Open Supabase Dashboard
1. Go to [https://supabase.com](https://supabase.com)
2. Click **Log In** (or **Sign Up** if you don't have an account)
3. Select your project from the dashboard

### Step 1.2: Open SQL Editor
1. In the left sidebar, click **SQL Editor**
   - It has a `</>` icon
   - Or look for it under "Development" section

### Step 1.3: Open the Migration File
1. In your code editor (VS Code/Cursor), open:
   ```
   supabase/migrations/001_initial_schema.sql
   ```
2. **Select all** the contents (Cmd+A / Ctrl+A)
3. **Copy** it (Cmd+C / Ctrl+C)

### Step 1.4: Paste and Run in Supabase
1. Back in Supabase SQL Editor, you'll see a text area
2. **Paste** the copied SQL (Cmd+V / Ctrl+V)
3. At the bottom right, click the green **Run** button
   - Or press `⌘⏎` (Mac) or `Ctrl+Enter` (Windows/Linux)

### Step 1.5: Verify Success
You should see:
- ✅ Green checkmark
- ✅ "Success" message
- ✅ Possibly a table showing results

**If you see errors:**
- Make sure you copied the ENTIRE file content
- Check that you're in the correct database/project
- Read any error messages carefully

## Alternative: Using File Upload

If you prefer, you can also:
1. In SQL Editor, click the **"+"** button or "New query"
2. Click the folder icon to upload the file
3. Select `supabase/migrations/001_initial_schema.sql`
4. Click **Run**

## Visual Guide

```
Supabase Dashboard
├── Your Project
    ├── SQL Editor (click here) ← Step 1.2
        ├── Text Area (paste SQL here) ← Step 1.4
        └── Run Button (click here) ← Step 1.4
```

## What Happens Next?

After Step 1 completes successfully:
- ✅ All tables are created (venues, artists, bands, venue_ratings)
- ✅ Security policies are set up
- ✅ Indexes are created
- ✅ Ready for Step 2 (adding venues)

## Troubleshooting

**Can't find SQL Editor?**
- Make sure you're logged into Supabase
- Check that you've selected the correct project
- Look in the left sidebar menu

**SQL Editor is empty/blank?**
- That's normal! Just paste your SQL code there

**Getting permission errors?**
- Make sure you're using the correct Supabase project
- Check that your account has admin access to the project

