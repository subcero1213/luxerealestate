'use client'

import React, { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { 
  ArrowLeft, 
  Bed, 
  Bath, 
  Maximize, 
  MapPin, 
  Share2, 
  Heart, 
  Car, 
  CheckCircle2,
  Calendar,
  ShieldCheck,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useProperties } from '@/hooks/useProperties'
import { ReservationCalendar } from '@/components/ReservationCalendar'

interface PropertyPageProps {
  params: Promise<{ id: string }>
}

export default function PropertyDetailsPage({ params }: PropertyPageProps) {
  const resolvedParams = use(params)
  const { getPropertyById } = useProperties()
  const property = getPropertyById(resolvedParams.id)

  if (!property) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" asChild className="gap-2 text-muted-foreground hover:text-primary transition-colors">
            <Link href="/">
              <ArrowLeft className="size-4" />
              Volver al listado
            </Link>
          </Button>
          <div className="flex gap-3">
            <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5">
              <Share2 className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5">
              <Heart className={`size-4 ${property.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10 h-[400px] md:h-[600px]">
          <div className="md:col-span-2 relative rounded-3xl overflow-hidden group border border-white/5">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="hidden md:grid md:col-span-2 grid-cols-2 grid-rows-2 gap-4">
            {property.images.slice(1, 5).map((image, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden group border border-white/5">
                <Image
                  src={image}
                  alt={`${property.title} - ${idx + 2}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="25vw"
                />
              </div>
            ))}
            {/* If not enough images, show placeholders or adjust */}
            {property.images.length < 5 && Array.from({ length: 4 - (property.images.length - 1) }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-white/5 rounded-2xl flex items-center justify-center border border-dashed border-white/10">
                <Image src={property.images[0]} alt="placeholder" fill className="object-cover opacity-20 blur-sm" />
              </div>
            ))}
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {property.badges.map(badge => (
                  <Badge key={badge} className="bg-primary/20 text-primary border-none px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {badge}
                  </Badge>
                ))}
                <Badge variant="outline" className="border-white/10 text-muted-foreground rounded-full px-4">{property.propertyType}</Badge>
              </div>

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-2">
                  <h1 className="text-4xl md:text-5xl font-black tracking-tight">{property.title}</h1>
                  <p className="flex items-center gap-2 text-muted-foreground text-lg">
                    <MapPin className="size-5 text-primary" />
                    {typeof property.location === 'string' ? property.location : `${property.location.address}, ${property.location.city}, ${property.location.state}`}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-4xl font-black text-primary">{property.priceDisplay}</p>
                  <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs mt-1">Precio de Mercado</p>
                </div>
              </div>
            </div>

            <Separator className="bg-white/5" />

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 bg-white/[0.03] p-8 rounded-[2.5rem] border border-white/5">
              <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Bed className="size-6 text-primary" />
                </div>
                <span className="text-xl font-bold">{property.beds}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Habitaciones</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Bath className="size-6 text-primary" />
                </div>
                <span className="text-xl font-bold">{property.baths}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Baños</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Maximize className="size-6 text-primary" />
                </div>
                <span className="text-xl font-bold">{property.area} m²</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Superficie</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Car className="size-6 text-primary" />
                </div>
                <span className="text-xl font-bold">{property.stats?.garage || 1}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Garaje</span>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-l-4 border-primary pl-4">Descripción de la Propiedad</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Amenities Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-l-4 border-primary pl-4">Amenidades Exclusivas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.amenities.map(amenity => (
                  <div key={amenity.id} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <CheckCircle2 className="size-5 text-primary" />
                    <span className="font-medium">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact / Action Sidebar */}
          <div className="space-y-8">
            <Card className="p-8 bg-zinc-900/50 border-white/5 rounded-[2.5rem] sticky top-8 shadow-2xl backdrop-blur-xl">
              <h3 className="text-xl font-bold mb-6">Reserva tu Visita</h3>
              
              <div className="mb-8">
                <ReservationCalendar propertyTitle={property.title} />
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl border border-white/5">
                    <ShieldCheck className="size-5 text-primary" />
                    <div>
                       <p className="text-xs text-muted-foreground uppercase font-bold">Garantía Luxury</p>
                       <p className="text-sm font-medium">Propiedad Verificada</p>
                    </div>
                 </div>
              </div>
              
              <div className="space-y-3 pt-4 border-t border-white/5">
                <Button variant="outline" className="w-full h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-bold group">
                  Contactar Agente
                  <ChevronRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="ghost" className="w-full h-14 rounded-2xl text-muted-foreground font-bold hover:text-white transition-colors">
                  Tour Virtual 360°
                </Button>
              </div>

              <Separator className="my-8 bg-white/5" />
              
              <div className="flex items-center gap-4">
                <div className="size-14 relative rounded-2xl overflow-hidden border border-white/10">
                  <Image src={property.agent.avatarUrl} alt={property.agent.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-bold">{property.agent.name}</p>
                  <p className="text-xs text-primary font-bold">Agente Senior Luxury</p>
                  <p className="text-xs text-muted-foreground">⭐ {property.agent.rating} Rating</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
