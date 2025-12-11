"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProblemsFilter } from "@/components/problems-filter"
import { ProblemsList } from "@/components/problems-list"

export default function ProblemsPage() {
  const [filters, setFilters] = useState({
    difficulty: "all",
    category: "all",
    searchTerm: "",
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Coding Problems</h1>
            <p className="text-muted-foreground">Choose from 1000+ problems to practice and improve your skills</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <ProblemsFilter filters={filters} setFilters={setFilters} />
            </div>
            <div className="lg:col-span-3">
              <ProblemsList filters={filters} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
