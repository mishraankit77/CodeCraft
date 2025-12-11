"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export interface Problem {
  id: string
  title: string
  description: string
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
  solved: number
  submissions: number
  acceptance: number
  examples: Array<{ input: string; output: string; explanation: string }>
  constraints: string[]
  likes: number
}

export interface Article {
  id: string
  title: string
  content: string
  author: { name: string; avatar: string; id: string }
  category: string
  likes: number
  comments: number
  views: number
  readTime: number
  createdAt: string
  tags: string[]
}

export interface Question {
  id: string
  title: string
  description: string
  author: { name: string; avatar: string; id: string }
  tags: string[]
  votes: number
  answers: number
  views: number
  createdAt: string
}

export interface Answer {
  id: string
  questionId: string
  content: string
  author: { name: string; avatar: string; id: string }
  votes: number
  isAccepted: boolean
  createdAt: string
}

interface DataContextType {
  problems: Problem[]
  articles: Article[]
  questions: Question[]
  answers: Map<string, Answer[]>
  userProblems: Set<string>
  userLikedArticles: Set<string>
  userLikedQuestions: Set<string>
  solveProblem: (problemId: string) => void
  toggleArticleLike: (articleId: string) => void
  toggleQuestionLike: (questionId: string) => void
  publishArticle: (article: Omit<Article, "id" | "createdAt" | "views">) => void
  askQuestion: (question: Omit<Question, "id" | "createdAt" | "views" | "answers">) => void
  answerQuestion: (questionId: string, answer: Omit<Answer, "id" | "createdAt">) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const mockProblems: Problem[] = [
  {
    id: "1",
    title: "Two Sum",
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume each input has exactly one solution.",
    difficulty: "Easy",
    category: "Array",
    solved: 5234,
    submissions: 12543,
    acceptance: 41.7,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "nums[0] + nums[1] == 9, so return [0, 1]",
      },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] == 6, so return [1, 2]" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
    likes: 856,
  },
  {
    id: "2",
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    difficulty: "Medium",
    category: "String",
    solved: 4321,
    submissions: 8234,
    acceptance: 52.4,
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with the length of 3' },
      { input: 's = "bbbbb"', output: "1", explanation: 'The answer is "b", with the length of 1' },
    ],
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters"],
    likes: 645,
  },
  {
    id: "3",
    title: "Binary Tree Maximum Path Sum",
    description:
      "A path in a binary tree is a sequence of nodes where each pair is connected by an edge. Find the maximum path sum.",
    difficulty: "Hard",
    category: "Tree",
    solved: 1234,
    submissions: 5643,
    acceptance: 21.9,
    examples: [
      {
        input: "root = [1,2,3]",
        output: "6",
        explanation: "The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6",
      },
    ],
    constraints: ["The number of nodes in the tree is in the range [1, 3 * 10^4]"],
    likes: 432,
  },
]

const mockArticles: Article[] = [
  {
    id: "1",
    title: "Mastering Dynamic Programming: A Complete Guide",
    content:
      "# Mastering Dynamic Programming\n\nDynamic Programming is a technique used in computer science to solve problems by breaking them into overlapping subproblems and storing the results to avoid redundant calculations.\n\n## Key Concepts\n- Optimal Substructure\n- Overlapping Subproblems\n- Memoization vs Tabulation\n\n## Common Applications\n1. Fibonacci Sequences\n2. Longest Common Subsequence\n3. 0/1 Knapsack Problem",
    author: { name: "Alex Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex", id: "1" },
    category: "Algorithms",
    likes: 324,
    comments: 28,
    views: 2341,
    readTime: 12,
    createdAt: "2024-12-09",
    tags: ["Dynamic Programming", "Algorithms", "Optimization"],
  },
  {
    id: "2",
    title: "React Hooks Best Practices",
    content:
      "# React Hooks Best Practices\n\nReact Hooks revolutionized how we write functional components. Learn the best practices for using them effectively.\n\n## Rules of Hooks\n1. Only call Hooks at the top level\n2. Only call Hooks from React functions\n\n## Common Patterns\n- Custom Hooks for logic reuse\n- useEffect for side effects\n- useReducer for complex state",
    author: { name: "Sarah Williams", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah", id: "2" },
    category: "Web Development",
    likes: 512,
    comments: 45,
    views: 3821,
    readTime: 8,
    createdAt: "2024-12-08",
    tags: ["React", "Hooks", "JavaScript"],
  },
]

const mockQuestions: Question[] = [
  {
    id: "1",
    title: "What is the time complexity of Binary Search?",
    description: "I understand Binary Search works, but what exactly is its time complexity and why?",
    author: { name: "John Developer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john", id: "1" },
    tags: ["Binary Search", "Time Complexity", "Algorithms"],
    votes: 42,
    answers: 3,
    views: 234,
    createdAt: "2024-12-10",
  },
]

const mockAnswers: Map<string, Answer[]> = new Map([
  [
    "1",
    [
      {
        id: "1",
        questionId: "1",
        content:
          "Binary Search has O(log n) time complexity because it eliminates half of the remaining elements with each comparison. Here's why:\n\n1. Start with n elements\n2. After 1st comparison: n/2 elements remain\n3. After 2nd comparison: n/4 elements remain\n4. Continue until 1 element remains\n\nThis logarithmic behavior is the key!",
        author: { name: "Expert Dev", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=expert", id: "2" },
        votes: 58,
        isAccepted: true,
        createdAt: "2024-12-10",
      },
    ],
  ],
])

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [problems] = useState<Problem[]>(mockProblems)
  const [articles, setArticles] = useState<Article[]>(mockArticles)
  const [questions, setQuestions] = useState<Question[]>(mockQuestions)
  const [answers, setAnswers] = useState<Map<string, Answer[]>>(mockAnswers)
  const [userProblems, setUserProblems] = useState<Set<string>>(new Set())
  const [userLikedArticles, setUserLikedArticles] = useState<Set<string>>(new Set())
  const [userLikedQuestions, setUserLikedQuestions] = useState<Set<string>>(new Set())

  const solveProblem = useCallback((problemId: string) => {
    setUserProblems((prev) => new Set([...prev, problemId]))
  }, [])

  const toggleArticleLike = useCallback((articleId: string) => {
    setUserLikedArticles((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(articleId)) {
        newSet.delete(articleId)
        setArticles((a) =>
          a.map((article) => (article.id === articleId ? { ...article, likes: article.likes - 1 } : article)),
        )
      } else {
        newSet.add(articleId)
        setArticles((a) =>
          a.map((article) => (article.id === articleId ? { ...article, likes: article.likes + 1 } : article)),
        )
      }
      return newSet
    })
  }, [])

  const toggleQuestionLike = useCallback((questionId: string) => {
    setUserLikedQuestions((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
        setQuestions((q) =>
          q.map((question) => (question.id === questionId ? { ...question, votes: question.votes - 1 } : question)),
        )
      } else {
        newSet.add(questionId)
        setQuestions((q) =>
          q.map((question) => (question.id === questionId ? { ...question, votes: question.votes + 1 } : question)),
        )
      }
      return newSet
    })
  }, [])

  const publishArticle = useCallback((article: Omit<Article, "id" | "createdAt" | "views">) => {
    const newArticle: Article = {
      ...article,
      id: Math.random().toString(),
      createdAt: new Date().toISOString().split("T")[0],
      views: 0,
    }
    setArticles((prev) => [newArticle, ...prev])
  }, [])

  const askQuestion = useCallback((question: Omit<Question, "id" | "createdAt" | "views" | "answers">) => {
    const newQuestion: Question = {
      ...question,
      id: Math.random().toString(),
      createdAt: new Date().toISOString().split("T")[0],
      views: 0,
      answers: 0,
    }
    setQuestions((prev) => [newQuestion, ...prev])
  }, [])

  const answerQuestion = useCallback((questionId: string, answer: Omit<Answer, "id" | "createdAt">) => {
    const newAnswer: Answer = {
      ...answer,
      id: Math.random().toString(),
      createdAt: new Date().toISOString().split("T")[0],
    }
    setAnswers((prev) => new Map([...prev, [questionId, [...(prev.get(questionId) || []), newAnswer]]]))
    setQuestions((prev) => prev.map((q) => (q.id === questionId ? { ...q, answers: q.answers + 1 } : q)))
  }, [])

  return (
    <DataContext.Provider
      value={{
        problems,
        articles,
        questions,
        answers,
        userProblems,
        userLikedArticles,
        userLikedQuestions,
        solveProblem,
        toggleArticleLike,
        toggleQuestionLike,
        publishArticle,
        askQuestion,
        answerQuestion,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within DataProvider")
  }
  return context
}
