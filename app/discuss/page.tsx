"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { QuestionCard } from "@/components/question-card"
import { Search, Plus, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useData } from "@/lib/data-context"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

export default function DiscussPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const { questions } = useData()
  const { user } = useAuth()
  const router = useRouter()

  const filteredQuestions = questions
    .filter(
      (q) =>
        searchTerm === "" ||
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "popular") return b.votes - a.votes
      if (sortBy === "most-viewed") return b.views - a.views
      return 0
    })

  const handleAskQuestion = () => {
    if (!user) {
      router.push("/login")
    } else {
      router.push("/discuss/ask")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Community Q&A</h1>
            <p className="text-muted-foreground mb-6">Ask questions, share knowledge, and learn from the community.</p>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button className="gap-2" onClick={handleAskQuestion}>
                <Plus size={18} />
                Ask Question
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Sort Options */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Sort By</h3>
                  <div className="space-y-2">
                    {[
                      { id: "recent", label: "Most Recent" },
                      { id: "popular", label: "Most Popular" },
                      { id: "most-viewed", label: "Most Viewed" },
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setSortBy(option.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                          sortBy === option.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-secondary text-foreground"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </Card>

                {/* Trending Topics */}
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp size={18} className="text-primary" />
                    <h3 className="font-semibold">Trending</h3>
                  </div>
                  <div className="space-y-2">
                    {["Dynamic Programming", "Binary Search", "Graph Theory", "Arrays"].map((topic) => (
                      <button
                        key={topic}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-sm text-foreground"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </Card>
              </div>
            </div>

            {/* Questions List */}
            <div className="lg:col-span-3">
              {filteredQuestions.length > 0 ? (
                <div className="space-y-4">
                  {filteredQuestions.map((question) => (
                    <QuestionCard key={question.id} question={question} />
                  ))}
                </div>
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No questions found matching your search.</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
