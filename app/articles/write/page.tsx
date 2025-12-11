"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import ReactMarkdown from "react-markdown"

export default function WriteArticlePage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState(
    "# Enter your article title here\n\nStart writing your article content here...",
  )
  const [category, setCategory] = useState("Algorithms")
  const [tags, setTags] = useState("")
  const [isPublishing, setIsPublishing] = useState(false)
  const { user } = useAuth()
  const { publishArticle } = useData()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  const handlePublish = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill in title and content")
      return
    }

    setIsPublishing(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    publishArticle({
      title,
      content,
      author: {
        name: user!.name,
        avatar: user!.avatar,
        id: user!.id,
      },
      category,
      likes: 0,
      comments: 0,
      readTime: Math.ceil(content.split(" ").length / 200),
      tags: tags.split(",").map((t) => t.trim()),
    })

    router.push("/articles")
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/articles">
            <Button variant="ghost" size="sm" className="gap-2 mb-6">
              <ChevronLeft size={18} />
              Back to Articles
            </Button>
          </Link>

          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Write New Article</h1>
            <p className="text-muted-foreground">Share your knowledge with the CodeCraft community</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Metadata Sidebar */}
            <div className="lg:col-span-1 space-y-4">
              <Card className="p-4 sticky top-24">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium block mb-2">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-input border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Algorithms</option>
                      <option>Web Development</option>
                      <option>Data Structures</option>
                      <option>Interview Prep</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">Tags (comma separated)</label>
                    <Input
                      placeholder="javascript, react, tutorial"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      className="text-sm"
                    />
                  </div>

                  <Button onClick={handlePublish} className="w-full" disabled={isPublishing}>
                    {isPublishing ? "Publishing..." : "Publish Article"}
                  </Button>
                </div>
              </Card>
            </div>

            {/* Editor and Preview */}
            <div className="lg:col-span-2">
              <Card className="p-0 overflow-hidden">
                <Tabs defaultValue="editor" className="w-full">
                  <TabsList className="border-b border-border rounded-none bg-transparent px-4">
                    <TabsTrigger value="editor" className="rounded-none">
                      Editor
                    </TabsTrigger>
                    <TabsTrigger value="preview" className="rounded-none">
                      Preview
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="editor" className="m-0 p-0">
                    <div className="space-y-4 p-4">
                      <div>
                        <label className="text-sm font-medium block mb-2">Title</label>
                        <Input
                          placeholder="Enter article title"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="text-lg font-semibold"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium block mb-2">Content (Markdown)</label>
                        <textarea
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          placeholder="Write your article in Markdown..."
                          className="w-full h-96 p-4 rounded-lg bg-background border border-border text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="preview" className="m-0 p-6">
                    <div className="prose prose-invert max-w-none">
                      {title && <h1 className="text-3xl font-bold mb-6">{title}</h1>}
                      <div className="text-foreground space-y-4">
                        <ReactMarkdown
                          components={{
                            h1: ({ ...props }) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
                            h2: ({ ...props }) => <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />,
                            h3: ({ ...props }) => <h3 className="text-xl font-bold mt-4 mb-2" {...props} />,
                            p: ({ ...props }) => (
                              <p className="text-muted-foreground leading-relaxed mb-4" {...props} />
                            ),
                            ul: ({ ...props }) => <ul className="list-disc list-inside space-y-2 mb-4" {...props} />,
                            ol: ({ ...props }) => <ol className="list-decimal list-inside space-y-2 mb-4" {...props} />,
                            code: ({ ...props }) => (
                              <code className="bg-secondary/50 px-2 py-1 rounded text-sm font-mono" {...props} />
                            ),
                            pre: ({ ...props }) => (
                              <pre
                                className="bg-secondary/50 p-4 rounded-lg overflow-x-auto border border-border mb-4"
                                {...props}
                              />
                            ),
                          }}
                        >
                          {content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
