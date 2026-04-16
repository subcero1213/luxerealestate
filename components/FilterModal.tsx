'use client'

import React, { useState } from 'react'
import { SlidersHorizontal, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'

export interface FilterValues {
  priceRange: number[];
  propertyTypes: string[];
  beds: string[];
  baths: string[];
}

interface FilterModalProps {
  onApply?: (filters: FilterValues) => void;
  initialFilters?: FilterValues | null;
}

export function FilterModal({ onApply, initialFilters }: FilterModalProps) {
  const [priceRange, setPriceRange] = useState(initialFilters?.priceRange || [0, 10000000])
  const [beds, setBeds] = useState<string[]>(initialFilters?.beds || [])
  const [baths, setBaths] = useState<string[]>(initialFilters?.baths || [])
  const [propertyTypes, setPropertyTypes] = useState<string[]>(initialFilters?.propertyTypes || [])
  const [isOpen, setIsOpen] = useState(false)

  const propertyTypeOptions = ['House', 'Apartment', 'Villa', 'Penthouse', 'Townhouse']
  const quantityOptions = ['1', '2', '3', '4', '5+']

  const toggleOption = (list: string[], setList: (v: string[]) => void, option: string) => {
    if (list.includes(option)) {
      setList(list.filter(i => i !== option))
    } else {
      setList([...list, option])
    }
  }

  const handleApply = () => {
    onApply?.({
      priceRange,
      propertyTypes,
      beds,
      baths,
    })
    setIsOpen(false)
  }

  const handleReset = () => {
    setPriceRange([0, 10000000])
    setBeds([])
    setBaths([])
    setPropertyTypes([])
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="rounded-full gap-2 border-white/10 bg-white/5 hover:bg-white/10 text-foreground h-11 px-5"
        >
          <SlidersHorizontal className="size-4 text-primary" />
          <span className="font-semibold">Filtros Avanzados</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/10 text-foreground">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Personaliza tu búsqueda</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Encuentra la propiedad perfecta ajustando los detalles a continuación.
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 space-y-8 max-h-[70vh] overflow-y-auto px-1">
          {/* Rango de Precio */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <Label className="text-base font-bold text-white">Rango de Precio</Label>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-primary">
                  ${priceRange[0].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                </span>
                <span className="text-muted-foreground">—</span>
                <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-primary">
                  ${priceRange[1].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                </span>
              </div>
            </div>
            <Slider
              defaultValue={[0, 10000000]}
              value={priceRange}
              max={10000000}
              step={50000}
              onValueChange={(val) => setPriceRange(Array.isArray(val) ? [...val] : [val])}
              className="py-4"
            />
          </div>

          <Separator className="bg-white/5" />

          {/* Tipo de Propiedad */}
          <div className="space-y-4">
            <Label className="text-base font-bold text-white">Tipo de Propiedad</Label>
            <div className="grid grid-cols-2 gap-3">
              {propertyTypeOptions.map((type) => (
                <div 
                  key={type} 
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                    propertyTypes.includes(type) 
                    ? 'bg-primary/10 border-primary text-primary' 
                    : 'bg-white/5 border-white/5 text-muted-foreground hover:border-white/20'
                  }`}
                  onClick={() => toggleOption(propertyTypes, setPropertyTypes, type)}
                >
                  <span className="text-sm font-medium">{type}</span>
                  <Checkbox 
                    id={`type-${type}`} 
                    checked={propertyTypes.includes(type)}
                    className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                </div>
              ))}
            </div>
          </div>

          <Separator className="bg-white/5" />

          {/* Habitaciones */}
          <div className="space-y-4">
            <Label className="text-base font-bold text-white">Habitaciones (Beds)</Label>
            <div className="flex flex-wrap gap-2">
              {quantityOptions.map((option) => (
                <Button
                  key={option}
                  variant="ghost"
                  className={`rounded-full h-10 w-14 border transition-all ${
                    beds.includes(option) 
                    ? 'bg-primary border-primary text-white hover:bg-primary/90' 
                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                  }`}
                  onClick={() => toggleOption(beds, setBeds, option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>

          {/* Baños */}
          <div className="space-y-4">
            <Label className="text-base font-bold text-white">Baños (Baths)</Label>
            <div className="flex flex-wrap gap-2">
              {quantityOptions.map((option) => (
                <Button
                  key={option}
                  variant="ghost"
                  className={`rounded-full h-10 w-14 border transition-all ${
                    baths.includes(option) 
                    ? 'bg-primary border-primary text-white hover:bg-primary/90' 
                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                  }`}
                  onClick={() => toggleOption(baths, setBaths, option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-row sm:justify-between items-center gap-4 pt-4 border-t border-white/5">
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-white gap-2 px-0" 
            onClick={handleReset}
          >
            <RotateCcw className="size-4" />
            Limpiar filtros
          </Button>
          <Button 
            type="button" 
            className="rounded-full px-10 h-12 bg-primary text-white font-bold hover:bg-primary/90 shadow-lg shadow-primary/20" 
            onClick={handleApply}
          >
            Aplicar Cambios
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
