"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search } from "lucide-react"

interface FiltersProps {
  filters: {
    difficulty: string
    category: string
    searchTerm: string
  }
  setFilters: (filters: any) => void
}

const categories = [
  { value: "all", label: "All Categories" },
  { value: "array", label: "Array" },
  { value: "string", label: "String" },
  { value: "tree", label: "Tree" },
  { value: "graph", label: "Graph" },
  { value: "dynamic-programming", label: "Dynamic Programming" },
]

const difficulties = [
  { value: "all", label: "All Levels" },
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
]

export function ProblemsFilter({ filters, setFilters }: FiltersProps) {
  const handleSearch = (value: string) => {
    setFilters({ ...filters, searchTerm: value })
  }

  const handleDifficulty = (value: string) => {
    setFilters({ ...filters, difficulty: value })
  }

  const handleCategory = (value: string) => {
    setFilters({ ...filters, category: value })
  }

  return (
    <Card className="p-6 sticky top-24 h-fit">
      <div className="space-y-6">
        <div>
          <Label className="text-base font-semibold mb-3 block">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search problems..."
              value={filters.searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <Label className="text-base font-semibold mb-3 block">Difficulty</Label>
          <div className="space-y-2">
            {difficulties.map((diff) => (
              <button
                key={diff.value}
                onClick={() => handleDifficulty(diff.value)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  filters.difficulty === diff.value
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary text-foreground"
                }`}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label className="text-base font-semibold mb-3 block">Category</Label>
          <div className="space-y-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleCategory(cat.value)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  filters.category === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary text-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
