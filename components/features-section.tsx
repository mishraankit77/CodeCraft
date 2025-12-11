import { Card } from "@/components/ui/card"
import { Code2, MessageSquare, BookOpen, Award } from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Interactive Code Editor",
    description: "Write and test code in real-time with support for multiple languages and instant feedback.",
  },
  {
    icon: MessageSquare,
    title: "Community Discussion",
    description: "Engage with other developers, ask questions, and share solutions in our Q&A forum.",
  },
  {
    icon: BookOpen,
    title: "Learn from Articles",
    description: "Read tutorials, solutions, and insights written by experienced developers in the community.",
  },
  {
    icon: Award,
    title: "Interview Preparation",
    description: "Practice mock interviews and get real-time feedback to ace your technical interviews.",
  },
]

export function FeaturesSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-pretty">Everything You Need</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            CodeCraft provides all the tools and resources you need to become a better developer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:border-primary/50 transition-colors">
                <div className="flex gap-4">
                  <div className="shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
