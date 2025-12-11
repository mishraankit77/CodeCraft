"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, BookOpen, MessageSquare, Award, Code2 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"

const ACTIVITY_DATA = [
  { day: "Mon", problems: 3 },
  { day: "Tue", problems: 5 },
  { day: "Wed", problems: 2 },
  { day: "Thu", problems: 4 },
  { day: "Fri", problems: 6 },
  { day: "Sat", problems: 2 },
  { day: "Sun", problems: 4 },
]

const BADGES = [
  { name: "First Solution", icon: "🎯" },
  { name: "Problem Solver", icon: "💡" },
  { name: "Community Helper", icon: "🤝" },
  { name: "Contributor", icon: "✍️" },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const { problems, userProblems, articles, questions, answers } = useData()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) return null

  const userArticles = articles.filter((a) => a.author.id === user.id)
  const userQuestions = questions.filter((q) => q.author.id === user.id)
  const userAnswers = Array.from(answers.values())
    .flat()
    .filter((a) => a.author.id === user.id)

  const solvedEasy = problems.filter((p) => p.difficulty === "Easy" && userProblems.has(p.id)).length
  const solvedMedium = problems.filter((p) => p.difficulty === "Medium" && userProblems.has(p.id)).length
  const solvedHard = problems.filter((p) => p.difficulty === "Hard" && userProblems.has(p.id)).length

  const DIFFICULTY_DATA = [
    { name: "Easy", value: solvedEasy, color: "#22c55e" },
    { name: "Medium", value: solvedMedium, color: "#f59e0b" },
    { name: "Hard", value: solvedHard, color: "#ef4444" },
  ]

  const acceptanceRate = userProblems.size > 0 ? Math.round((userProblems.size / problems.length) * 100) : 0

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  className="w-20 h-20 rounded-full bg-muted border-2 border-primary"
                />
                <div>
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">Edit Profile</Button>
                <Button variant="outline">Settings</Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-muted-foreground">Problems Solved</div>
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <div className="text-3xl font-bold">{userProblems.size}</div>
              <p className="text-xs text-muted-foreground mt-1">Out of {problems.length}</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-muted-foreground">Acceptance Rate</div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-3xl font-bold">{acceptanceRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">Overall</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-muted-foreground">Articles</div>
                <BookOpen className="w-5 h-5 text-accent" />
              </div>
              <div className="text-3xl font-bold">{userArticles.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Published</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-muted-foreground">Questions</div>
                <MessageSquare className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-3xl font-bold">{userQuestions.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Asked</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-muted-foreground">Reputation</div>
                <Award className="w-5 h-5 text-yellow-400" />
              </div>
              <div className="text-3xl font-bold">{user.points}</div>
              <p className="text-xs text-muted-foreground mt-1">Points earned</p>
            </Card>
          </div>

          {/* Charts and Details */}
          <Tabs defaultValue="activity" className="mb-12">
            <TabsList>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="submissions">My Content</TabsTrigger>
              <TabsTrigger value="badges">Badges</TabsTrigger>
            </TabsList>

            <TabsContent value="activity" className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Problems Solved This Week</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ACTIVITY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-background)",
                        border: "1px solid var(--color-border)",
                      }}
                    />
                    <Bar dataKey="problems" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Difficulty Distribution</h3>
                <div className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={DIFFICULTY_DATA} cx="50%" cy="50%" innerRadius={80} outerRadius={120} dataKey="value">
                        {DIFFICULTY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-background)",
                          border: "1px solid var(--color-border)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-8 mt-4">
                  {DIFFICULTY_DATA.map((item) => (
                    <div key={item.name} className="text-center">
                      <div className="text-sm text-muted-foreground">{item.name}</div>
                      <div className="text-lg font-semibold" style={{ color: item.color }}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="submissions">
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">My Articles ({userArticles.length})</h3>
                  {userArticles.length > 0 ? (
                    <div className="space-y-3">
                      {userArticles.map((article) => (
                        <Link key={article.id} href={`/articles/${article.id}`}>
                          <div className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                            <div className="font-semibold text-foreground hover:text-primary">{article.title}</div>
                            <div className="text-sm text-muted-foreground mt-1">{article.createdAt}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No articles published yet</p>
                  )}
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">My Questions ({userQuestions.length})</h3>
                  {userQuestions.length > 0 ? (
                    <div className="space-y-3">
                      {userQuestions.map((question) => (
                        <Link key={question.id} href={`/discuss/${question.id}`}>
                          <div className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                            <div className="font-semibold text-foreground hover:text-primary">{question.title}</div>
                            <div className="text-sm text-muted-foreground mt-1">{question.createdAt}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No questions asked yet</p>
                  )}
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">My Answers ({userAnswers.length})</h3>
                  {userAnswers.length > 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {userAnswers.length} answers provided to the community
                    </p>
                  ) : (
                    <p className="text-muted-foreground">No answers provided yet</p>
                  )}
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="badges">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Earned Badges</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {BADGES.map((badge) => (
                    <div
                      key={badge.name}
                      className="flex flex-col items-center justify-center p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors"
                    >
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <div className="text-sm font-semibold text-center">{badge.name}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
