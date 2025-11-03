'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { VenueSearch } from '@/components/VenueSearch'

export function VenueSearchClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const handleSearch = (searchQuery: string) => {
    const params = new URLSearchParams()
    if (searchQuery) {
      params.set('q', searchQuery)
    }
    const queryString = params.toString()
    router.push(`/venues${queryString ? `?${queryString}` : ''}`)
  }

  return (
    <div className="mb-6">
      <VenueSearch onSearch={handleSearch} placeholder="Search venues by name..." />
    </div>
  )
}

