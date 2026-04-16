'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Navbar } from '@/components/Navbar'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User, LogOut, Settings, Home as HomeIcon } from 'lucide-react'
import { useProperties } from '@/hooks/useProperties'
import { PropertyCard } from '@/components/PropertyCard'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { favoriteProperties, favoritesCount, toggleFavorite } = useProperties()

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!session) {
          router.push('/register')
          return
        }
        setUser(session.user)
      } catch (error) {
        console.error('Error fetching session:', error)
      } finally {
        setLoading(false)
      }
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push('/register')
      } else {
        setUser(session.user)
      }
    })

    return () => subscription.unsubscribe()
  }, [router])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground animate-pulse">Cargando...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Bienvenido, {user?.user_metadata?.full_name || user?.email}
            </h1>
            <p className="text-muted-foreground mt-2">Gestiona tu cuenta y tus propiedades favoritas.</p>
          </div>
          <Button variant="outline" onClick={handleSignOut} className="gap-2">
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mi Perfil</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold truncate">{user?.email}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Cuenta vinculada con {user?.app_metadata?.provider || 'email'}
              </p>
              <Button variant="link" className="px-0 mt-4 text-primary">Ver perfil completo</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Favoritos</CardTitle>
              <HomeIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{favoritesCount}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Propiedades guardadas
              </p>
              <Button variant="link" className="px-0 mt-4 text-primary" onClick={() => router.push('/')}>Explorar propiedades</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Configuración</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Ajustes</div>
              <p className="text-xs text-muted-foreground mt-1">
                Notificaciones y privacidad
              </p>
              <Button variant="link" className="px-0 mt-4 text-primary">Gestionar ajustes</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Mis Propiedades Guardadas</h2>
          {favoriteProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {favoriteProperties.map((property) => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-3xl border border-white/5 border-dashed">
              <p className="text-muted-foreground">No tienes propiedades guardadas todavía.</p>
              <Button variant="link" onClick={() => router.push('/')} className="text-primary mt-2">
                Explorar catálogo
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
