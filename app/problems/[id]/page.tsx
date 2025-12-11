"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CodeEditor } from "@/components/code-editor"
import { ProblemDescription } from "@/components/problem-description"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Heart } from "lucide-react"
import Link from "next/link"
import { useData } from "@/lib/data-context"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

const STARTER_CODE: Record<string, string> = {
  javascript: `function twoSum(nums, target) {
  // Your code here
  return [];
}`,
  python: `def twoSum(nums, target):
    # Your code here
    return []`,
  java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your code here
        return new int[]{};
    }
}`,
  cpp: `#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Your code here
    return {};
}`,
}

interface SubmissionResult {
  status: "pending" | "passed" | "failed"
  message: string
  runtime?: string
  memory?: string
}

export default function ProblemDetailPage({ params }: { params: { id: string } }) {
  const [code, setCode] = useState(STARTER_CODE.javascript)
  const [language, setLanguage] = useState("javascript")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null)
  const { problems, solveProblem, userProblems } = useData()
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  const problem = problems.find((p) => p.id === params.id)

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage)
    setCode(STARTER_CODE[newLanguage as keyof typeof STARTER_CODE] || "")
  }

  const handleReset = () => {
    setCode(STARTER_CODE[language as keyof typeof STARTER_CODE] || "")
    setSubmissionResult(null)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmissionResult({ status: "pending", message: "Submitting..." })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (code.trim().length < 10) {
      setSubmissionResult({
        status: "failed",
        message: "Code seems incomplete. Please write more code.",
      })
    } else {
      setSubmissionResult({
        status: "passed",
        message: "All test cases passed!",
        runtime: "52ms",
        memory: "42.1MB",
      })
      solveProblem(params.id)
    }

    setIsSubmitting(false)
  }

  if (!problem) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div>Problem not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col lg:flex-row">
          {/* Problem Description Panel */}
          <div className="w-full lg:w-1/2 border-r border-border overflow-y-auto flex flex-col">
            <div className="p-6 border-b border-border">
              <Link href="/problems">
                <Button variant="ghost" size="sm" className="gap-2 mb-4">
                  <ChevronLeft size={18} />
                  Back to Problems
                </Button>
              </Link>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{problem.title}</h1>
                  {userProblems.has(problem.id) && <div className="text-sm text-green-400 mb-2">Solved</div>}
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Heart size={18} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4">
                <span
                  className={`px-3 py-1 rounded-full border ${
                    problem.difficulty === "Easy"
                      ? "bg-green-500/10 text-green-400 border-green-500/20"
                      : problem.difficulty === "Medium"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-red-500/10 text-red-400 border-red-500/20"
                  }`}
                >
                  {problem.difficulty}
                </span>
                <span>{problem.acceptance.toFixed(1)}% Acceptance</span>
                <span>{problem.submissions} Submissions</span>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <ProblemDescription problem={problem} />
            </div>
          </div>

          {/* Code Editor Panel */}
          <div className="w-full lg:w-1/2 flex flex-col bg-secondary/20">
            <div className="border-b border-border p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium">Language:</label>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="px-3 py-1 rounded-lg bg-input border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleReset} disabled={isSubmitting}>
                  Reset
                </Button>
                <Button size="sm" onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </div>

            <Tabs defaultValue="code" className="flex-1 flex flex-col">
              <TabsList className="border-b border-border rounded-none bg-transparent px-4">
                <TabsTrigger value="code" className="rounded-none">
                  Code
                </TabsTrigger>
                <TabsTrigger value="output" className="rounded-none">
                  Output
                </TabsTrigger>
              </TabsList>

              <TabsContent value="code" className="flex-1 m-0">
                <CodeEditor code={code} setCode={setCode} language={language} />
              </TabsContent>

              <TabsContent value="output" className="flex-1 m-0 p-4">
                <div className="bg-background rounded-lg p-4 font-mono text-sm space-y-3 overflow-y-auto h-full">
                  {submissionResult ? (
                    <>
                      <div className={submissionResult.status === "passed" ? "text-green-400" : "text-red-400"}>
                        {submissionResult.status === "passed" ? "✓" : "✗"} {submissionResult.message}
                      </div>
                      {submissionResult.runtime && (
                        <>
                          <div className="text-muted-foreground">Runtime: {submissionResult.runtime}</div>
                          <div className="text-muted-foreground">Memory: {submissionResult.memory}</div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="text-muted-foreground">Submit your code to see results here</div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
