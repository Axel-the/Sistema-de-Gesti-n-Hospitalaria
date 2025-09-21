"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  Search,
  Filter,
  X,
  Plus,
  Calendar,
  Users,
  Activity
} from "lucide-react"

interface FilterOption {
  label: string
  value: string
  options: { label: string; value: string }[]
}

interface SearchFilterProps {
  onSearch: (query: string) => void
  onFilter: (filters: Record<string, any>) => void
  onClear: () => void
  filterOptions: FilterOption[]
  placeholder?: string
  className?: string
}

export function SearchFilter({
  onSearch,
  onFilter,
  onClear,
  filterOptions,
  placeholder = "Buscar...",
  className = ""
}: SearchFilterProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({})
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch(query)
  }

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...activeFilters, [key]: value }
    setActiveFilters(newFilters)
    onFilter(newFilters)
  }

  const handleClearFilter = (key: string) => {
    const newFilters = { ...activeFilters }
    delete newFilters[key]
    setActiveFilters(newFilters)
    onFilter(newFilters)
  }

  const handleClearAll = () => {
    setActiveFilters({})
    setSearchQuery("")
    onClear()
  }

  const getFilterLabel = (key: string, value: string) => {
    const option = filterOptions.find(opt => opt.value === key)
    const selectedOption = option?.options.find(opt => opt.value === value)
    return selectedOption?.label || value
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Bar */}
      <div className="flex gap-2 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
              {Object.keys(activeFilters).length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {Object.keys(activeFilters).length}
                </Badge>
              )}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Filtros de Búsqueda</DialogTitle>
              <DialogDescription>
                Personaliza tu búsqueda con los siguientes filtros
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {filterOptions.map((option) => (
                <div key={option.value}>
                  <label className="text-sm font-medium mb-2 block">
                    {option.label}
                  </label>
                  <Select 
                    value={activeFilters[option.value] || ""} 
                    onValueChange={(value) => handleFilterChange(option.value, value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Seleccionar ${option.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todos</SelectItem>
                      {option.options.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsFilterOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setIsFilterOpen(false)}>
                  Aplicar Filtros
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Filters */}
      {Object.keys(activeFilters).length > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(activeFilters).map(([key, value]) => (
            <Badge key={key} variant="secondary" className="flex items-center gap-1">
              {getFilterLabel(key, value)}
              <Button
                variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 hover:bg-transparent"
                onClick={() => handleClearFilter(key)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
          {(Object.keys(activeFilters).length > 0 || searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-gray-500 hover:text-gray-700"
            >
              Limpiar todo
            </Button>
          )}
        </div>
      )}
    </div>
  )
}