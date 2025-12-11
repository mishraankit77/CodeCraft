"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2 } from "lucide-react"
import Link from "next/link"
import { useData } from "@/lib/data-context"
import { ChevronLeftIcon } from "lucide-react"
import ReactMarkdown from "react-markdown"

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  const { articles, toggleArticleLike, userLikedArticles } = useData()
  const article = articles.find((a) => a.id === params.id)
  const isLiked = article ? userLikedArticles.has(article.id) : false

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <p className="text-muted-foreground">Article not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/articles">
            <Button variant="ghost" size="sm" className="gap-2 mb-8">
              <ChevronLeftIcon size={18} />
              Back to Articles
            </Button>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex gap-2 mb-4">
              <Badge className="bg-primary/10 text-primary border-primary/20">{article.category}</Badge>
              <Badge variant="outline">{article.readTime} min read</Badge>
            </div>

            <h1 className="text-5xl font-bold mb-4">{article.title}</h1>

            <div className="flex items-center justify-between mb-8 pb-8 border-b border-border">
              <div className="flex items-center gap-4">
                <img
                  src={article.author.avatar || "/placeholder.svg"}
                  alt={article.author.name}
                  className="w-12 h-12 rounded-full bg-muted"
                />
                <div>
                  <div className="font-semibold">{article.author.name}</div>
                  <div className="text-sm text-muted-foreground">{article.createdAt}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                  onClick={() => toggleArticleLike(article.id)}
                >
                  <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
                  {article.likes}
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Share2 size={16} />
                  Share
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-12">
            <div className="space-y-6 text-foreground">
              <ReactMarkdown
                components={{
                  h1: ({ ...props }) => <h1 className="text-4xl font-bold mt-8 mb-4" {...props} />,
                  h2: ({ ...props }) => <h2 className="text-3xl font-bold mt-6 mb-3" {...props} />,
                  h3: ({ ...props }) => <h3 className="text-2xl font-bold mt-4 mb-2" {...props} />,
                  p: ({ ...props }) => <p className="text-muted-foreground leading-relaxed mb-4" {...props} />,
                  ul: ({ ...props }) => (
                    <ul className="list-disc list-inside space-y-2 mb-4 text-muted-foreground" {...props} />
                  ),
                  ol: ({ ...props }) => (
                    <ol className="list-decimal list-inside space-y-2 mb-4 text-muted-foreground" {...props} />
                  ),
                  li: ({ ...props }) => <li className="mb-2" {...props} />,
                  code: ({ ...props }) => (
                    <code className="bg-secondary/50 px-2 py-1 rounded text-sm font-mono text-primary" {...props} />
                  ),
                  pre: ({ ...props }) => (
                    <pre
                      className="bg-secondary/50 p-4 rounded-lg overflow-x-auto border border-border mb-4"
                      {...props}
                    />
                  ),
                }}
              >
                {article.content}
              </ReactMarkdown>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-border">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="bg-secondary/50 border-border">
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Author Card */}
          <Card className="p-6 mb-12">
            <div className="flex items-start gap-4">
              <img
                src={article.author.avatar || "/placeholder.svg"}
                alt={article.author.name}
                className="w-16 h-16 rounded-full bg-muted"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">{article.author.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Passionate developer sharing knowledge with the CodeCraft community.
                </p>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>
            </div>
          </Card>
        </article>
      </main>
    </div>
  )
}
