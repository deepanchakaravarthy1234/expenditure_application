"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const FilterIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
)

const SearchIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
)

interface ExpenseFilterProps {
  onFilterChange: (filters: {
    search: string
    category: string
    dateRange: string
    minAmount: string
    maxAmount: string
  }) => void
}

export default function ExpenseFilter({ onFilterChange }: ExpenseFilterProps) {
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    dateRange: "all",
    minAmount: "",
    maxAmount: "",
  })

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const clearedFilters = {
      search: "",
      category: "all",
      dateRange: "all",
      minAmount: "",
      maxAmount: "",
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  return (
    <Card className="glass-card hover-lift border-0 mb-6">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
          <FilterIcon />
          Filter Expenses
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="relative">
            <SearchIcon />
            <Input
              placeholder="Search description..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="pl-10 bg-input/50 border-border/50 focus:border-primary"
            />
          </div>

          <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
            <SelectTrigger className="bg-input/50 border-border/50 focus:border-primary">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="food">Food</SelectItem>
              <SelectItem value="transport">Transport</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
              <SelectItem value="shopping">Shopping</SelectItem>
              <SelectItem value="bills">Bills</SelectItem>
              <SelectItem value="health">Health</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.dateRange} onValueChange={(value) => handleFilterChange("dateRange", value)}>
            <SelectTrigger className="bg-input/50 border-border/50 focus:border-primary">
              <SelectValue placeholder="Date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="Min amount"
            type="number"
            value={filters.minAmount}
            onChange={(e) => handleFilterChange("minAmount", e.target.value)}
            className="bg-input/50 border-border/50 focus:border-primary"
          />

          <Input
            placeholder="Max amount"
            type="number"
            value={filters.maxAmount}
            onChange={(e) => handleFilterChange("maxAmount", e.target.value)}
            className="bg-input/50 border-border/50 focus:border-primary"
          />

          <Button
            onClick={clearFilters}
            variant="outline"
            className="border-2 hover:bg-secondary/10 hover:border-secondary transition-all duration-300 bg-transparent"
          >
            Clear Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
