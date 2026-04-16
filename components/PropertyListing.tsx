'use client'

import React, { useState, useMemo } from 'react'
import { PropertyCard, FeaturedPropertyCard } from '@/components/PropertyCard'
import { useProperties } from '@/hooks/useProperties'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ChevronRight, X, Home, LayoutGrid } from 'lucide-react'
import { FilterModal, FilterValues } from '@/components/FilterModal'
import { Badge } from '@/components/ui/badge'

interface PropertyListingProps {
  initialCategory?: 'All' | 'Buy' | 'Rent'
}

export function PropertyListing({ initialCategory = 'All' }: PropertyListingProps) {
  const { properties, toggleFavorite } = useProperties()
  const [activeCategory, setActiveCategory] = useState<'All' | 'Buy' | 'Rent'>(initialCategory)
  const [filters, setFilters] = useState<FilterValues | null>(null)
  const [visibleCount, setVisibleCount] = useState(12)

  // Featured
  const featuredProperties = useMemo(() => {
    return properties.filter(p => p.badges.includes('EXCLUSIVE')).slice(0, 2)
  }, [properties])

  // Advanced filtering
  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false
      if (filters) {
        const { priceRange, propertyTypes, beds, baths } = filters
        if (p.price < priceRange[0] || p.price > priceRange[1]) return false
        if (propertyTypes.length > 0 && !propertyTypes.includes(p.propertyType)) return false
        if (beds.length > 0) {
          const hasMatch = beds.some(b => b === '5+' ? p.beds >= 5 : p.beds === parseInt(b))
          if (!hasMatch) return false
        }
        if (baths.length > 0) {
          const hasMatch = baths.some(b => b === '5+' ? p.baths >= 5 : p.baths === parseInt(b))
          if (!hasMatch) return false
        }
      }
      return true
    })
  }, [properties, activeCategory, filters])

  const activeFilterCount = useMemo(() => {
    if (!filters) return 0
    let count = 0
    if (filters.propertyTypes.length > 0) count++
    if (filters.beds.length > 0) count++
    if (filters.baths.length > 0) count++
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000000) count++
    return count
  }, [filters])

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 12)
  }

  return (
    <div className="space-y-16 px-6 pb-20 max-w-7xl mx-auto">
      {/* Featured Section */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Selección VIP</h2>
            <p className="text-muted-foreground text-sm">Residencias exclusivas con los más altos estándares.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProperties.map((p) => <FeaturedPropertyCard key={p.id} property={p} onToggleFavorite={toggleFavorite} />)}
        </div>
      </section>

      {/* Main Listing */}
      <section className="space-y-8 pt-10 border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Catálogo Completo</h2>
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
              <LayoutGrid className="size-4 text-primary" />
              <span>{filteredProperties.length} propiedades disponibles</span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <FilterModal onApply={(f) => { setFilters(f); setVisibleCount(12); }} initialFilters={filters} />
            <Tabs value={activeCategory} onValueChange={(v) => { setActiveCategory(v as any); setVisibleCount(12); }}>
              <TabsList className="bg-white/5 border border-white/10 rounded-full p-1 h-11">
                <TabsTrigger value="All" className="rounded-full px-6 text-sm font-bold data-[state=active]:bg-primary">Todo</TabsTrigger>
                <TabsTrigger value="Buy" className="rounded-full px-6 text-sm font-bold data-[state=active]:bg-primary">Venta</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Listado */}
        {filteredProperties.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {filteredProperties.slice(0, visibleCount).map((property) => (
                <PropertyCard key={property.id} property={property} onToggleFavorite={toggleFavorite} />
              ))}
            </div>
            
            {visibleCount < filteredProperties.length && (
              <div className="flex justify-center pt-12">
                <Button 
                  onClick={handleLoadMore}
                  variant="outline" 
                  className="rounded-full px-12 h-14 border-primary/50 text-primary hover:bg-primary hover:text-white font-bold transition-all shadow-xl shadow-primary/10"
                >
                  Cargar más opciones ({filteredProperties.length - visibleCount} restantes)
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-white/[0.02] rounded-[3rem] border border-white/5">
            <Home className="size-16 text-primary/20 mb-6" />
            <p className="text-2xl font-bold">Sin coincidencias</p>
            <Button variant="link" onClick={() => setFilters(null)} className="mt-4 text-primary">Limpiar filtros</Button>
          </div>
        )}
      </section>
    </div>
  )
}
