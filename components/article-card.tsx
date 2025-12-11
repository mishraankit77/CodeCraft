"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Eye } from "lucide-react"
import { useData } from "@/lib/data-context"
import type { Article } from "@/lib/data-context"

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { toggleArticleLike, userLikedArticles } = useData()
  const isLiked = userLikedArticles.has(article.id)

  return (
    <Link href={`/articles/${article.id}`}>
      <Card className="p-6 hover:border-primary/50 hover:bg-secondary/30 transition-all cursor-pointer group">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex gap-2 mb-3">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                {article.category}
              </Badge>
              <Badge variant="outline" className="text-muted-foreground border-border">
                {article.readTime} min read
              </Badge>
            </div>

            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors mb-2">{article.title}</h3>
            <p className="text-muted-foreground mb-4 line-clamp-2">{article.content.substring(0, 150)}...</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img
              src={article.author.avatar || "/placeholder.svg"}
              alt={article.author.name}
              className="w-8 h-8 rounded-full bg-muted"
            />
            <div className="text-sm">
              <div className="font-medium text-foreground">{article.author.name}</div>
              <div className="text-muted-foreground">{article.createdAt}</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {article.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs bg-secondary/50 border-border text-muted-foreground">
              #{tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4 border-t border-border">
          <button
            onClick={(e) => {
              e.preventDefault()
              toggleArticleLike(article.id)
            }}
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
            <span>{article.likes}</span>
          </button>
          <div className="flex items-center gap-2 hover:text-primary transition-colors">
            <Eye size={16} />
            <span>{article.views}</span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
