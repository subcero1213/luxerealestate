'use client'

import React from 'react'
import { Navbar } from '@/components/Navbar'
import { PropertyCard } from '@/components/PropertyCard'
import { useProperties } from '@/hooks/useProperties'
import { Heart, Home, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function SavedPropertiesPage() {
  const { favoriteProperties, favoritesCount, toggleFavorite } = useProperties()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Mis Guardados</h1>
          <p className="text-muted-foreground">
            Tienes {favoritesCount} {favoritesCount === 1 ? 'propiedad guardada' : 'propiedades guardadas'} en tu lista de deseos.
          </p>
        </div>

        {favoriteProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {favoriteProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-white/[0.02] rounded-[3rem] border border-white/5 border-dashed">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <Heart className="size-10 text-primary/40" />
            </div>
            <h2 className="text-2xl font-bold">Aún no tienes guardados</h2>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">
              Explora nuestro catálogo y haz clic en el corazón para guardar las propiedades que más te gusten.
            </p>
            <Link href="/" className="mt-8">
              <Button className="rounded-full px-8 h-12 gap-2">
                Explorar propiedades
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        )}

        {/* Suggested Section if empty */}
        {favoriteProperties.length === 0 && (
          <section className="pt-20 border-t border-white/5 space-y-8">
            <div className="flex items-center gap-3">
              <Home className="size-6 text-primary" />
              <h2 className="text-2xl font-bold">Recomendaciones para ti</h2>
            </div>
            {/* We could show some random properties here, for now just a placeholder for a clean UI */}
            <p className="text-sm text-muted-foreground">Vuelve pronto para ver propiedades basadas en tus intereses.</p>
          </section>
        )}
      </main>
    </div>
  )
}
