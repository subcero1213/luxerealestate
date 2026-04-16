'use client'

import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ReservationCalendarProps {
  propertyTitle: string;
}

export function ReservationCalendar({ propertyTitle }: ReservationCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [isReserved, setIsReserved] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]

  if (!isClient) return <div className="h-[300px] animate-pulse bg-white/5 rounded-2xl" />

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay()

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const handleDateClick = (day: number) => {
    const newSelectedDate = new Date(year, month, day)
    // Don't allow selecting past dates (simplified)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (newSelectedDate < today) return

    setSelectedDate(newSelectedDate)
  }

  const handleReserve = () => {
    if (selectedDate) {
      setIsReserved(true)
    }
  }

  if (isReserved) {
    return (
      <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 text-center space-y-4 animate-in fade-in zoom-in duration-300">
        <div className="bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="text-primary size-6" />
        </div>
        <div>
          <h4 className="font-bold text-lg">¡Reserva Exitosa!</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Has reservado una visita para <strong>{propertyTitle}</strong> el día <strong>{selectedDate?.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>.
          </p>
        </div>
        <Button 
          variant="outline" 
          className="w-full border-primary/20 hover:bg-primary/10"
          onClick={() => {
            setIsReserved(false)
            setSelectedDate(null)
          }}
        >
          Agendar otra fecha
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Seleccionar Fecha</h4>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full" onClick={handlePrevMonth}>
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full" onClick={handleNextMonth}>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
        <div className="text-center mb-4 font-bold text-primary">
          {months[month]} {year}
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {daysOfWeek.map(day => (
            <span key={day} className="text-[10px] font-bold text-muted-foreground uppercase">{day}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const date = new Date(year, month, day)
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            const isPast = date < today
            const isSelected = selectedDate?.toDateString() === date.toDateString()
            const isToday = today.toDateString() === date.toDateString()

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                disabled={isPast}
                className={cn(
                  "h-8 w-8 rounded-lg text-xs flex items-center justify-center transition-all",
                  isPast ? "text-muted-foreground/30 cursor-not-allowed" : "hover:bg-primary/20",
                  isSelected ? "bg-primary text-white font-bold shadow-lg shadow-primary/30" : "text-foreground",
                  isToday && !isSelected && "border border-primary/50 text-primary font-bold"
                )}
              >
                {day}
              </button>
            )
          })}
        </div>
      </div>

      <Button 
        className="w-full h-12 rounded-xl bg-primary text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
        disabled={!selectedDate}
        onClick={handleReserve}
      >
        <CalendarIcon className="mr-2 size-4" />
        {selectedDate ? 'Confirmar Reserva' : 'Elige una fecha'}
      </Button>
    </div>
  )
}
