import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-primary-foreground text-balance">
          Ready to grow your business?
        </h2>
        <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
          Join thousands of producers already expanding their reach and increasing sales with NODU.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" variant="secondary" className="gap-2 px-8">
            Join NODU Today
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            Talk to Sales
          </Button>
        </div>
      </div>
    </section>
  )
}
