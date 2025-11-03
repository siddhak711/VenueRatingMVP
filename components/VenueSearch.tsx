'use client'

import { useState } from 'react'
import { Input } from './ui/Input'
import { Button } from './ui/Button'

interface VenueSearchProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export function VenueSearch({ onSearch, placeholder = 'Search venues...' }: VenueSearchProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-white border-2 border-gray-300 rounded-full shadow-sm p-1 flex items-center hover:border-[#d32323] transition-colors">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-6 py-3 text-gray-900 focus:outline-none text-base rounded-full"
        />
        <Button type="submit" className="rounded-full px-6">Search</Button>
      </div>
    </form>
  )
}

