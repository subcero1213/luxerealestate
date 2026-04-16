'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Bed, Bath, Maximize } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Property } from '@/lib/types'

interface PropertyCardProps {
  property: Property
  onToggleFavorite?: (id: string) => void
}

export function PropertyCard({ property, onToggleFavorite }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`} className="block group">
      <Card className="overflow-hidden border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-2xl h-full shadow-2xl">
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {property.badges.slice(0, 2).map((badge) => (
              <Badge key={badge} variant="secondary" className="bg-black/60 backdrop-blur-md text-[10px] font-bold py-1 px-3 text-white border-white/10 rounded-full">
                {badge}
              </Badge>
            ))}
          </div>
          
          {/* Favorite Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className={`absolute top-3 right-3 z-10 size-8 rounded-full backdrop-blur-md border border-white/10 transition-all ${property.isFavorite ? 'bg-white text-red-500' : 'bg-black/40 text-white hover:bg-white hover:text-red-500'}`}
            onClick={(e) => { 
              e.preventDefault(); 
              onToggleFavorite?.(property.id);
            }}
          >
            <Heart className={`size-4 ${property.isFavorite ? 'fill-red-500' : ''}`} />
          </Button>

          {/* Cover Image */}
          <div className="w-full h-full relative">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>

        <CardContent className="p-4 space-y-3">
          <div className="space-y-1">
            <p className="text-xl font-bold text-primary">{property.priceDisplay}</p>
            <h3 className="font-semibold text-foreground text-base line-clamp-1 group-hover:text-primary transition-colors">{property.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-1">
              📍 {typeof property.location === 'string' 
                ? property.location 
                : `${property.location.city}, ${property.location.state}`}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <Bed className="size-3.5 text-primary" />
              <span>{property.beds} Bed</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <Bath className="size-3.5 text-primary" />
              <span>{property.baths} Bath</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <Maximize className="size-3.5 text-primary" />
              <span>{property.area} m²</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

export function FeaturedPropertyCard({ property, onToggleFavorite }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`} className="block group">
      <Card className="overflow-hidden border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-500 rounded-3xl h-full shadow-2xl">
        <div className="relative w-full aspect-[16/9] md:aspect-[1.8/1] overflow-hidden">
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {property.badges.map((badge) => (
              <Badge key={badge} variant="secondary" className="bg-primary backdrop-blur-md text-[10px] font-bold py-1 px-4 text-white border-none rounded-full">
                {badge}
              </Badge>
            ))}
          </div>
          
          {/* Favorite Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className={`absolute top-4 right-4 z-10 size-10 rounded-full backdrop-blur-md border border-white/10 transition-all ${property.isFavorite ? 'bg-white text-red-500' : 'bg-black/40 text-white hover:bg-white hover:text-red-500'}`}
            onClick={(e) => { 
              e.preventDefault(); 
              onToggleFavorite?.(property.id);
            }}
          >
            <Heart className={`size-5 ${property.isFavorite ? 'fill-red-500' : ''}`} />
          </Button>

          {/* Cover Image */}
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6">
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{property.title}</h3>
                <p className="text-white/80 text-sm flex items-center gap-1">
                  📍 {typeof property.location === 'string' ? property.location : `${property.location.city}, ${property.location.state}`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl md:text-3xl font-black text-white">{property.priceDisplay}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
