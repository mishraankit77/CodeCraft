import { Button } from "@/components/ui/button"
import { ArrowRight, Code2 } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-40 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full mb-6 border border-primary/20">
          <Code2 size={16} className="text-primary" />
          <span className="text-sm text-muted-foreground">Welcome to CodeCraft</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-pretty">
          Master Coding{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Through Practice
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Solve real-world coding problems, prepare for technical interviews, and grow alongside a vibrant community of
          developers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/problems">
            <Button size="lg" className="gap-2">
              Start Coding <ArrowRight size={18} />
            </Button>
          </Link>
          <Button size="lg" variant="outline">
            Watch Demo
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">1000+</div>
            <div className="text-sm text-muted-foreground">Coding Problems</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">50K+</div>
            <div className="text-sm text-muted-foreground">Active Community</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Free to Use</div>
          </div>
        </div>
      </div>
    </section>
  )
}
