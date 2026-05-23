import { ArrowRight } from "lucide-react"

export function ProblemSolution() {
  return (
    <section className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">The Challenge</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
              Small producers struggle to reach modern buyers
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Traditional distribution channels are expensive, complex, and often inaccessible to small agricultural producers and ranchers. Meanwhile, restaurants and businesses seek fresh, local products but lack reliable connections.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl" />
            <div className="relative bg-background rounded-2xl border border-border p-8">
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Our Solution</span>
              <h3 className="mt-4 text-2xl font-semibold text-foreground">
                Technology-powered marketplace
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  "Direct connection between producers and buyers",
                  "Simplified logistics and order management",
                  "Fair pricing with full transparency",
                  "Access to new commercial opportunities",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
