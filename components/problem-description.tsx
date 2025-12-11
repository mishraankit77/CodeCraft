"use client"

interface ProblemDescriptionProps {
  problem: {
    description: string
    examples: Array<{
      input: string
      output: string
      explanation: string
    }>
    constraints: string[]
  }
}

export function ProblemDescription({ problem }: ProblemDescriptionProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-3">Description</h2>
        <p className="text-foreground whitespace-pre-wrap">{problem.description}</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Examples</h2>
        <div className="space-y-4">
          {problem.examples.map((example, index) => (
            <div key={index} className="bg-secondary/50 rounded-lg p-4 border border-border">
              <div className="font-mono text-sm space-y-2">
                <div>
                  <div className="text-muted-foreground mb-1">Input:</div>
                  <div className="text-primary">{example.input}</div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Output:</div>
                  <div className="text-primary">{example.output}</div>
                </div>
                {example.explanation && (
                  <div>
                    <div className="text-muted-foreground mb-1">Explanation:</div>
                    <div className="text-foreground">{example.explanation}</div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Constraints</h2>
        <ul className="space-y-2">
          {problem.constraints.map((constraint, index) => (
            <li key={index} className="flex gap-2 text-foreground">
              <span className="text-primary">•</span>
              <span>{constraint}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
