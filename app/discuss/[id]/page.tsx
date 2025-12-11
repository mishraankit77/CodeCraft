"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { ThumbsUp, Flag, ChevronLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useData } from "@/lib/data-context"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

export default function DiscussQuestionPage({ params }: { params: { id: string } }) {
  const [answerText, setAnswerText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { questions, answers, answerQuestion, toggleQuestionLike, userLikedQuestions } = useData()
  const { user } = useAuth()
  const router = useRouter()

  const question = questions.find((q) => q.id === params.id)
  const questionAnswers = answers.get(params.id) || []
  const isLiked = userLikedQuestions.has(params.id)

  const handleSubmitAnswer = async () => {
    if (!user || !answerText.trim()) {
      if (!user) router.push("/login")
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    answerQuestion(params.id, {
      content: answerText,
      author: {
        name: user.name,
        avatar: user.avatar,
        id: user.id,
      },
      votes: 0,
      isAccepted: false,
    })

    setAnswerText("")
    setIsSubmitting(false)
  }

  if (!question) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <p className="text-muted-foreground">Question not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/discuss">
            <Button variant="ghost" size="sm" className="gap-2 mb-8">
              <ChevronLeft size={18} />
              Back to Questions
            </Button>
          </Link>

          {/* Question */}
          <Card className="p-8 mb-8">
            <div className="mb-4 flex items-center gap-2">
              {questionAnswers.length > 0 ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400">Answered</span>
                </>
              ) : (
                <>
                  <div className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500/50" />
                  <span className="text-sm text-amber-400">Open</span>
                </>
              )}
            </div>

            <h1 className="text-3xl font-bold mb-4">{question.title}</h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {question.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="bg-secondary/50 border-border">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mb-6 p-4 bg-secondary/30 rounded-lg border border-border">
              <p className="text-foreground whitespace-pre-wrap">{question.description}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <img
                  src={question.author.avatar || "/placeholder.svg"}
                  alt={question.author.name}
                  className="w-10 h-10 rounded-full bg-muted"
                />
                <div className="text-sm">
                  <div className="font-semibold text-foreground">{question.author.name}</div>
                  <div className="text-muted-foreground">asked {question.createdAt}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                  onClick={() => toggleQuestionLike(question.id)}
                >
                  <ThumbsUp size={16} fill={isLiked ? "currentColor" : "none"} />
                  {question.votes}
                </Button>
                <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                  <Flag size={16} />
                </Button>
              </div>
            </div>
          </Card>

          {/* Answers */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">{questionAnswers.length} Answers</h2>

            {questionAnswers.length > 0 ? (
              <div className="space-y-4 mb-8">
                {questionAnswers.map((answer) => (
                  <Card
                    key={answer.id}
                    className={`p-6 ${answer.isAccepted ? "border-green-500/30 bg-green-500/5" : ""}`}
                  >
                    {answer.isAccepted && (
                      <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full border border-green-500/20 text-sm">
                        <CheckCircle size={14} />
                        Accepted Answer
                      </div>
                    )}

                    <div className="p-4 bg-secondary/30 rounded-lg border border-border mb-4">
                      <p className="text-foreground whitespace-pre-wrap text-sm">{answer.content}</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-3">
                        <img
                          src={answer.author.avatar || "/placeholder.svg"}
                          alt={answer.author.name}
                          className="w-8 h-8 rounded-full bg-muted"
                        />
                        <div className="text-sm">
                          <div className="font-semibold text-foreground">{answer.author.name}</div>
                          <div className="text-muted-foreground">{answer.createdAt}</div>
                        </div>
                      </div>

                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <ThumbsUp size={14} />
                        {answer.votes}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center mb-8">
                <p className="text-muted-foreground">No answers yet. Be the first to answer this question!</p>
              </Card>
            )}
          </div>

          {/* Answer Form */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Your Answer</h3>
            {user ? (
              <>
                <Textarea
                  placeholder="Share your answer here..."
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  className="mb-4 min-h-32"
                />
                <Button onClick={handleSubmitAnswer} disabled={isSubmitting || !answerText.trim()}>
                  {isSubmitting ? "Posting..." : "Post Answer"}
                </Button>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">Please sign in to post an answer</p>
                <Link href="/login">
                  <Button>Sign In</Button>
                </Link>
              </div>
            )}
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
