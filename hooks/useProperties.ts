'use client'

import { useState, useEffect, useCallback } from 'react'
import { mockProperties } from '@/data/mock-properties'
import { Property } from '@/lib/types'

export function useProperties() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Initialize from localStorage once on mount
  useEffect(() => {
    const saved = localStorage.getItem('luxe-estate-favorites')
    if (saved) {
      try {
        setFavorites(JSON.parse(saved))
      } catch (e) {
        console.error('Error parsing favorites:', e)
      }
    }
    setIsLoaded(true)
  }, [])

  // Synchronize with localStorage whenever favorites change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('luxe-estate-favorites', JSON.stringify(favorites))
    }
  }, [favorites, isLoaded])

  // Listen for changes from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'luxe-estate-favorites' && e.newValue) {
        setFavorites(JSON.parse(e.newValue))
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      if (prev.includes(id)) {
        return prev.filter(favId => favId !== id)
      } else {
        return [...prev, id]
      }
    })
  }, [])

  const propertiesWithFavorites = mockProperties.map(p => ({
    ...p,
    isFavorite: favorites.includes(p.id)
  }))

  const getPropertyById = (id: string) => {
    const p = mockProperties.find(p => p.id === id)
    if (p) {
      return { ...p, isFavorite: favorites.includes(p.id) }
    }
    return undefined
  }

  const favoriteProperties = propertiesWithFavorites.filter(p => p.isFavorite)

  return {
    properties: propertiesWithFavorites,
    favoriteProperties,
    toggleFavorite,
    getPropertyById,
    favoritesCount: favorites.length
  }
}
