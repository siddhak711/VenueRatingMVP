import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Venue Rating Platform',
  description: 'Rate and review performance venues in NYC',
}

async function Navbar() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#d32323]">VenueReviews</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/venues" className="text-gray-700 hover:text-[#d32323] font-medium text-sm transition-colors">
              Venues
            </Link>
            {user ? (
              <>
                <Link href="/dashboard" className="text-gray-700 hover:text-[#d32323] font-medium text-sm transition-colors">
                  Dashboard
                </Link>
                <Link href="/profile" className="text-gray-700 hover:text-[#d32323] font-medium text-sm transition-colors">
                  Profile
                </Link>
                <form action="/auth/logout" method="post" className="m-0">
                  <Button type="submit" variant="outline" size="sm">Log Out</Button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">Log In</Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}

