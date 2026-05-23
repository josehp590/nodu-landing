import { TrendingUp, Users, ShieldCheck, Zap, BarChart3, Globe } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase Revenue",
    description: "Access new markets and increase your sales by up to 3x with direct buyer connections.",
  },
  {
    icon: Users,
    title: "Expand Your Reach",
    description: "Connect with restaurants, retailers, and consumers across the region instantly.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Get paid on time with our secure payment processing and guaranteed transactions.",
  },
  {
    icon: Zap,
    title: "Simplified Operations",
    description: "Manage orders, inventory, and deliveries from a single intuitive dashboard.",
  },
  {
    icon: BarChart3,
    title: "Data Insights",
    description: "Understand market trends and optimize pricing with real-time analytics.",
  },
  {
    icon: Globe,
    title: "Build Your Brand",
    description: "Create your digital storefront and tell your story to conscious consumers.",
  },
]

export function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Benefits</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
            Everything producers need to thrive
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide the tools and connections to help you grow your agricultural business.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group relative bg-card rounded-2xl border border-border p-8 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{benefit.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
