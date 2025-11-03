'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface ArtistProfile {
  id: string
  email: string
  name: string | null
  genre: string[]
  location: string | null
}

interface Band {
  id: string
  band_name: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ArtistProfile | null>(null)
  const [bands, setBands] = useState<Band[]>([])
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [genres, setGenres] = useState<string[]>([])
  const [newGenre, setNewGenre] = useState('')
  const [newBand, setNewBand] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    loadProfile()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const loadProfile = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      // Load artist profile
      const { data: artistData, error: artistError } = await supabase
        .from('artists')
        .select('*')
        .eq('id', user.id)
        .single()

      if (artistError && artistError.code !== 'PGRST116') {
        throw artistError
      }

      if (artistData) {
        setProfile(artistData)
        setName(artistData.name || '')
        setLocation(artistData.location || '')
        setGenres(artistData.genre || [])
      } else {
        // Create profile if it doesn't exist
        const { data: newProfile } = await supabase
          .from('artists')
          .insert({
            id: user.id,
            email: user.email!,
          })
          .select()
          .single()

        if (newProfile) {
          setProfile(newProfile)
        }
      }

      // Load bands
      const { data: bandsData } = await supabase
        .from('bands')
        .select('*')
        .eq('artist_id', user.id)

      if (bandsData) {
        setBands(bandsData)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        throw new Error('Not authenticated')
      }

      const { error: updateError } = await supabase
        .from('artists')
        .update({
          name: name || null,
          location: location || null,
          genre: genres,
        })
        .eq('id', user.id)

      if (updateError) {
        throw updateError
      }

      alert('Profile updated successfully!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handleAddGenre = () => {
    if (newGenre.trim() && !genres.includes(newGenre.trim())) {
      setGenres([...genres, newGenre.trim()])
      setNewGenre('')
    }
  }

  const handleRemoveGenre = (genre: string) => {
    setGenres(genres.filter((g) => g !== genre))
  }

  const handleAddBand = async () => {
    if (!newBand.trim()) return

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      const { data, error } = await supabase
        .from('bands')
        .insert({
          artist_id: user.id,
          band_name: newBand.trim(),
        })
        .select()
        .single()

      if (error) throw error

      if (data) {
        setBands([...bands, data])
        setNewBand('')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add band')
    }
  }

  const handleRemoveBand = async (bandId: string) => {
    try {
      const { error } = await supabase
        .from('bands')
        .delete()
        .eq('id', bandId)

      if (error) throw error

      setBands(bands.filter((b) => b.id !== bandId))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove band')
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Profile</h1>

      <form onSubmit={handleSave} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g., Brooklyn, NY"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Genres
          </label>
          <div className="flex gap-2 mb-2">
            <Input
              value={newGenre}
              onChange={(e) => setNewGenre(e.target.value)}
              placeholder="Add a genre"
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddGenre()
                }
              }}
            />
            <Button type="button" onClick={handleAddGenre}>
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <span
                key={genre}
                className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {genre}
                <button
                  type="button"
                  onClick={() => handleRemoveGenre(genre)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bands
          </label>
          <div className="flex gap-2 mb-2">
            <Input
              value={newBand}
              onChange={(e) => setNewBand(e.target.value)}
              placeholder="Add a band name"
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddBand()
                }
              }}
            />
            <Button type="button" onClick={handleAddBand}>
              Add
            </Button>
          </div>
          <div className="space-y-2">
            {bands.map((band) => (
              <div
                key={band.id}
                className="flex justify-between items-center px-3 py-2 bg-gray-100 rounded"
              >
                <span>{band.band_name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveBand(band.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <Button type="submit" disabled={saving} className="w-full">
          {saving ? 'Saving...' : 'Save Profile'}
        </Button>
      </form>
    </div>
  )
}

