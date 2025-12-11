"use client"

import { useMemo } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Heart } from "lucide-react"
import { useData } from "@/lib/data-context"
import { useAuth } from "@/lib/auth-context"

interface ProblemsListProps {
  filters: {
    difficulty: string
    category: string
    searchTerm: string
  }
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case "easy":
      return "bg-green-500/10 text-green-400 border-green-500/20"
    case "medium":
      return "bg-amber-500/10 text-amber-400 border-amber-500/20"
    case "hard":
      return "bg-red-500/10 text-red-400 border-red-500/20"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function ProblemsList({ filters }: ProblemsListProps) {
  const { problems, userProblems } = useData()
  const { user } = useAuth()

  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const matchesDifficulty = filters.difficulty === "all" || problem.difficulty.toLowerCase() === filters.difficulty
      const matchesCategory = filters.category === "all" || problem.category.toLowerCase() === filters.category
      const matchesSearch =
        filters.searchTerm === "" ||
        problem.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        problem.description.toLowerCase().includes(filters.searchTerm.toLowerCase())

      return matchesDifficulty && matchesCategory && matchesSearch
    })
  }, [filters, problems])

  return (
    <div className="space-y-3">
      {filteredProblems.map((problem) => (
        <Card key={problem.id} className="p-4 hover:border-primary/50 hover:bg-secondary/30 transition-all group">
          <div className="flex items-start justify-between gap-4">
            <Link href={user ? `/problems/${problem.id}` : "/login"} className="flex-1">
              <div className="cursor-pointer">
                <div className="flex items-center gap-3 mb-2">
                  {userProblems.has(problem.id) && <Check size={18} className="text-green-400" />}
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{problem.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-1">{problem.description}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getDifficultyColor(problem.difficulty)}>
                    {problem.difficulty}
                  </Badge>
                  <Badge variant="outline">{problem.category}</Badge>
                  <span className="text-xs text-muted-foreground ml-2">{problem.solved} Solved</span>
                </div>
              </div>
            </Link>

            <div className="text-right space-y-2 flex-shrink-0">
              <div className="flex items-center justify-end gap-4 text-sm text-muted-foreground">
                <span>{problem.acceptance.toFixed(1)}% Accept</span>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Heart size={16} />
                </Button>
                <Link href={user ? `/problems/${problem.id}` : "/login"}>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ArrowRight
                      size={16}
                      className="text-muted-foreground group-hover:text-primary transition-colors"
                    />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Card>
      ))}

      {filteredProblems.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No problems found matching your filters</p>
        </Card>
      )}
    </div>
  )
}
