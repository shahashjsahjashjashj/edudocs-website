"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

interface ProductFiltersProps {
  onFilterChange?: (filters: FilterState) => void
}

export interface FilterState {
  fileTypes: string[]
  priceRange: [number, number]
  pageRange: [number, number]
}

export function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [selectedFileTypes, setSelectedFileTypes] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000])
  const [pageRange, setPageRange] = useState<[number, number]>([0, 100])

  const handleFileTypeToggle = (type: string) => {
    setSelectedFileTypes((prev) => {
      if (prev.includes(type)) {
        return prev.filter((t) => t !== type)
      }
      return [...prev, type]
    })
  }

  const handleApplyFilters = () => {
    if (onFilterChange) {
      onFilterChange({
        fileTypes: selectedFileTypes,
        priceRange,
        pageRange,
      })
    }
  }

  const handleReset = () => {
    setSelectedFileTypes([])
    setPriceRange([0, 100000])
    setPageRange([0, 100])
    if (onFilterChange) {
      onFilterChange({
        fileTypes: [],
        priceRange: [0, 100000],
        pageRange: [0, 100],
      })
    }
  }

  return (
    <div className="py-6 space-y-6">
      {/* File Type Filter */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Fayl turi</h3>
        <div className="space-y-2">
          {["DOC", "DOCX", "PDF", "PPT", "PPTX"].map((type) => (
            <div key={type} className="flex items-center gap-2">
              <Checkbox
                id={type}
                checked={selectedFileTypes.includes(type)}
                onCheckedChange={() => handleFileTypeToggle(type)}
              />
              <Label htmlFor={type} className="text-sm cursor-pointer font-normal">
                {type}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Narx oralig'i</h3>
        <Slider
          value={priceRange}
          onValueChange={(v) => setPriceRange(v as [number, number])}
          max={100000}
          step={1000}
          className="mb-2"
        />
        <div className="flex justify-between text-xs text-gray-600">
          <span>{priceRange[0].toLocaleString()} so'm</span>
          <span>{priceRange[1].toLocaleString()} so'm</span>
        </div>
      </div>

      {/* Page Range */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Sahifalar soni</h3>
        <Slider
          value={pageRange}
          onValueChange={(v) => setPageRange(v as [number, number])}
          max={100}
          step={1}
          className="mb-2"
        />
        <div className="flex justify-between text-xs text-gray-600">
          <span>{pageRange[0]} sahifa</span>
          <span>{pageRange[1]} sahifa</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-4">
        <Button className="w-full" onClick={handleApplyFilters}>
          Filtrlash
        </Button>
        <Button variant="outline" className="w-full bg-transparent" onClick={handleReset}>
          Tozalash
        </Button>
      </div>
    </div>
  )
}
