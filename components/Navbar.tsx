'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, Bell, User, LogOut, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { supabase } from '@/lib/supabase'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
    }
    
    checkUser()

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-background sticky top-0 z-50 border-b">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link href="/" className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white text-xs font-bold">LE</div>
          LuxeEstate
        </Link>
      </div>

      {/* Navigation Links - Centered ... */}
      <div className="hidden md:flex items-center gap-10">
        <Link href="/" className="text-[15px] font-semibold text-foreground border-b-2 border-primary pb-1">
          Comprar
        </Link>
        <Link href="/sell" className="text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors pb-1 border-b-2 border-transparent">
          Vender
        </Link>
        <Link href="/saved" className="text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors pb-1 border-b-2 border-transparent">
          Guardados
        </Link>
      </div>


      {/* Actions */}
      <div className="flex items-center gap-4">
        {!user ? (
          <Link href="/register">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              Registrarse
            </Button>
          </Link>
        ) : (
          <Link href="/dashboard" className="hidden sm:inline-flex">
            <Button variant="ghost" size="sm" className="gap-2">
              <LayoutDashboard className="size-4" />
              Dashboard
            </Button>
          </Link>
        )}
        
        <Button variant="ghost" size="icon" aria-label="Search" className="rounded-full hover:bg-muted">
          <Search className="size-5 text-foreground" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative rounded-full hover:bg-muted">
          <Bell className="size-5 text-foreground" />
          <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-background"></span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Profile" className="rounded-full ring-1 ring-zinc-200 p-0.5">
              <Avatar className="size-9">
                <AvatarImage src={user?.user_metadata?.avatar_url || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"} alt="User" />
                <AvatarFallback className="bg-orange-100 text-orange-800">
                  {user?.email?.[0].toUpperCase() || <User className="size-5" />}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              {user ? (
                <div className="flex flex-col">
                  <span>{user.user_metadata?.full_name || 'Mi Cuenta'}</span>
                  <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
                </div>
              ) : 'Invitado'}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {user ? (
              <>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="cursor-pointer flex items-center gap-2">
                    <LayoutDashboard className="size-4" /> Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut} className="text-red-600 cursor-pointer flex items-center gap-2">
                  <LogOut className="size-4" /> Cerrar Sesión
                </DropdownMenuItem>
              </>
            ) : (
              <DropdownMenuItem asChild>
                <Link href="/register" className="cursor-pointer flex items-center gap-2">
                  <User className="size-4" /> Registrarse
                </Link>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}
