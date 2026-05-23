import { Button } from "@/components/ui/button"
import { Wallet, TrendingUp, Clock, Shield, ArrowRight } from "lucide-react"

const features = [
  {
    icon: Wallet,
    title: "Working Capital",
    description: "Access funds to purchase equipment, seeds, and supplies when you need them most.",
  },
  {
    icon: TrendingUp,
    title: "Growth Financing",
    description: "Expand your operations with flexible financing tailored to agricultural cycles.",
  },
  {
    icon: Clock,
    title: "Quick Approval",
    description: "Get approved in as little as 24 hours with our streamlined digital process.",
  },
  {
    icon: Shield,
    title: "Fair Terms",
    description: "Transparent pricing with no hidden fees and rates designed for small producers.",
  },
]

export function Financing() {
  return (
    <section id="financing" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              Coming Soon
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
              Financing built for agricultural producers
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              We&apos;re building financial products specifically designed for the unique needs of small agricultural producers. Get the capital you need to grow your business without the traditional barriers.
            </p>
            
            <div className="mt-8 space-y-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="mt-8 gap-2">
              Join the Waitlist
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent rounded-3xl" />
            <div className="relative bg-card rounded-2xl border border-border overflow-hidden">
              <div className="p-8 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Available Credit</div>
                    <div className="text-3xl font-semibold text-foreground mt-1">$50,000</div>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Wallet className="w-8 h-8 text-primary" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Credit Utilization</span>
                      <span className="text-foreground font-medium">35%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[35%] bg-primary rounded-full" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <div className="text-sm text-muted-foreground">APR</div>
                      <div className="text-xl font-semibold text-foreground mt-1">8.5%</div>
                    </div>
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <div className="text-sm text-muted-foreground">Term</div>
                      <div className="text-xl font-semibold text-foreground mt-1">12 mo</div>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div className="text-sm text-muted-foreground mb-3">Recent Activity</div>
                    {[
                      { label: "Equipment Purchase", amount: "-$12,500", date: "Mar 15" },
                      { label: "Payment Received", amount: "+$3,200", date: "Mar 10" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2">
                        <div>
                          <div className="text-sm font-medium text-foreground">{item.label}</div>
                          <div className="text-xs text-muted-foreground">{item.date}</div>
                        </div>
                        <div className={`font-medium ${item.amount.startsWith('+') ? 'text-green-600' : 'text-foreground'}`}>
                          {item.amount}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
