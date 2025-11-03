# Venue Rating Platform

A Next.js platform for NYC artists to rate and review performance venues. Artists can evaluate venues based on communication, sound quality, backline, and staff, while building profiles with genre, location, and band associations.

## Features

- **Multi-factor Venue Ratings**: Rate venues on Communication, Sound, Backline, and Staff
- **Written Reviews**: Add detailed text reviews alongside ratings
- **Artist Profiles**: Build profiles with genre, location, and band associations
- **Venue Search**: Search and browse venues in NYC
- **Dashboard**: View all your reviews in one place
- **Authentication**: Secure email/password authentication via Supabase

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- npm or yarn package manager

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and keys
3. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Run Database Migrations

1. In your Supabase dashboard, go to SQL Editor
2. Copy the contents of `supabase/migrations/001_initial_schema.sql`
3. Paste and run the SQL to create all tables, RLS policies, and indexes

Alternatively, if you have the Supabase CLI installed:

```bash
supabase db push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

### Tables

- **artists**: User profiles with name, email, genre, and location
- **bands**: Artist band associations
- **venues**: Venue information (name, address, city, state)
- **venue_ratings**: Individual rating submissions with communication, sound, backline, staff, overall rating, and review text

All tables have Row Level Security (RLS) enabled with appropriate policies.

## Project Structure

```
app/
  (auth)/          # Authentication pages
    login/
    signup/
  (main)/          # Main application pages
    venues/        # Venue listing and detail pages
    profile/       # Artist profile management
    dashboard/     # User's reviews
  api/             # API routes
components/
  ui/              # Reusable UI components
lib/
  supabase/        # Supabase client utilities
  utils/           # Helper functions
```

## Deployment

This project is ready for deployment on Vercel:

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

The platform will automatically configure Next.js settings.

## Usage

1. **Sign Up**: Create an account with email/password
2. **Complete Profile**: Add your name, location, genres, and bands
3. **Browse Venues**: Search for venues or add new ones
4. **Rate Venues**: Click on a venue to view details and submit ratings
5. **View Reviews**: See all your reviews in the Dashboard

## Rating System

Each venue can be rated on four factors (1-5 stars each):
- **Communication**: Response time and follow-up quality
- **Sound**: Audio quality and acoustics
- **Backline**: Equipment availability
- **Staff**: Staff behavior and helpfulness

The overall rating is automatically calculated as the average of these four factors.

## License

MIT

