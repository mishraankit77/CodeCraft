import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl" />

      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Ready to Elevate Your Skills?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of developers who are already improving their coding skills on CodeCraft.
        </p>
        <Link href="/problems">
          <Button size="lg">Start Your Journey Today</Button>
        </Link>
      </div>
    </section>
  )
}
