"use client"

import type React from "react"

import { useRef } from "react"

interface CodeEditorProps {
  code: string
  setCode: (code: string) => void
  language: string
}

export function CodeEditor({ code, setCode, language }: CodeEditorProps) {
  const editorRef = useRef<HTMLTextAreaElement>(null)

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value)
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      <textarea
        ref={editorRef}
        value={code}
        onChange={handleCodeChange}
        className="flex-1 p-4 font-mono text-sm bg-background text-foreground border-none resize-none focus:outline-none"
        spellCheck="false"
        placeholder="Enter your code here..."
      />
    </div>
  )
}
