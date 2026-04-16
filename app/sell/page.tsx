'use client'

import React from 'react'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Home, BarChart, ShieldCheck, Users } from 'lucide-react'

export default function SellPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 space-y-16 py-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-5xl font-extrabold tracking-tight">Vende tu propiedad con expertos</h1>
          <p className="text-xl text-muted-foreground">Te ayudamos a encontrar al comprador ideal en tiempo récord y al mejor precio del mercado.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">¿Por qué elegir LuxeEstate?</h2>
            <div className="space-y-6">
              {[
                { icon: BarChart, title: 'Valoración Precisa', desc: 'Analizamos el mercado para darte el precio más competitivo.' },
                { icon: Users, title: 'Amplia Red de Compradores', desc: 'Tu propiedad será vista por miles de inversores y familias.' },
                { icon: ShieldCheck, title: 'Seguridad Legal', desc: 'Nos encargamos de todo el papeleo y trámites legales.' },
                { icon: Home, title: 'Marketing de Lujo', desc: 'Fotografía profesional y tours virtuales de alta calidad.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                    <item.icon className="size-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Card className="border-white/5 bg-white/5 backdrop-blur-sm p-4">
            <CardHeader>
              <CardTitle className="text-2xl">¿Quieres tasar tu casa?</CardTitle>
              <p className="text-sm text-muted-foreground">Completa el formulario y un asesor te contactará en menos de 24 horas.</p>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <Label>Nombre completo</Label>
                  <Input placeholder="Tu nombre" />
                </div>
                <div className="space-y-2">
                  <Label>Correo electrónico</Label>
                  <Input type="email" placeholder="ejemplo@correo.com" />
                </div>
                <div className="space-y-2">
                  <Label>Ubicación de la propiedad</Label>
                  <Input placeholder="Ciudad, Zona o Calle" />
                </div>
                <div className="space-y-2">
                  <Label>Tipo de propiedad</Label>
                  <Input placeholder="Casa, Departamento, etc." />
                </div>
                <Button className="w-full h-12 text-lg font-bold mt-4">Solicitar Tasación Gratuita</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
