"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Eye, ThumbsUp, CheckCircle } from "lucide-react"
import { useData } from "@/lib/data-context"
import type { Question } from "@/lib/data-context"

interface QuestionCardProps {
  question: Question
}

export function QuestionCard({ question }: QuestionCardProps) {
  const { answers, toggleQuestionLike, userLikedQuestions } = useData()
  const isLiked = userLikedQuestions.has(question.id)
  const questionAnswers = answers.get(question.id) || []

  return (
    <Link href={`/discuss/${question.id}`}>
      <Card className="p-6 hover:border-primary/50 hover:bg-secondary/30 transition-all cursor-pointer group">
        <div className="flex items-start gap-4">
          {/* Status indicator */}
          <div className="flex-shrink-0 pt-1">
            {questionAnswers.length > 0 ? (
              <CheckCircle className="w-6 h-6 text-green-400" />
            ) : (
              <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/50" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2 text-pretty">
              {question.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{question.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {question.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs bg-secondary/50 border-border">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Meta info */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <img
                  src={question.author.avatar || "/placeholder.svg"}
                  alt={question.author.name}
                  className="w-5 h-5 rounded-full"
                />
                <span>{question.author.name}</span>
                <span>asked {question.createdAt}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-shrink-0 text-right space-y-2">
            <button
              onClick={(e) => {
                e.preventDefault()
                toggleQuestionLike(question.id)
              }}
              className="flex items-center justify-end gap-1 text-sm hover:text-primary transition-colors w-full"
            >
              <ThumbsUp size={14} fill={isLiked ? "currentColor" : "none"} className="text-muted-foreground" />
              <span className="font-semibold text-foreground">{question.votes}</span>
            </button>
            <div className="flex items-center justify-end gap-1 text-sm">
              <MessageSquare size={14} className="text-muted-foreground" />
              <span className="font-semibold text-foreground">{questionAnswers.length}</span>
            </div>
            <div className="flex items-center justify-end gap-1 text-sm">
              <Eye size={14} className="text-muted-foreground" />
              <span className="font-semibold text-foreground">{question.views}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
