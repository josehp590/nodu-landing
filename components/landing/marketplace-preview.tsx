import { Button } from "@/components/ui/button"
import { MapPin, Star, ShoppingBag, ArrowUpRight } from "lucide-react"

const producers = [
  {
    name: "Green Valley Farm",
    type: "Organic Vegetables",
    location: "Sonoma County",
    rating: 4.9,
    orders: 1240,
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&h=300&fit=crop",
  },
  {
    name: "Heritage Ranch",
    type: "Grass-Fed Beef",
    location: "Montana",
    rating: 4.8,
    orders: 890,
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=300&fit=crop",
  },
  {
    name: "Sunrise Dairy",
    type: "Artisan Cheese",
    location: "Vermont",
    rating: 4.9,
    orders: 2100,
    image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=400&h=300&fit=crop",
  },
]

export function MarketplacePreview() {
  return (
    <section id="marketplace" className="py-20 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Marketplace</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
              Discover local producers
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">
              Browse verified producers and find the perfect match for your business needs.
            </p>
          </div>
          <Button variant="outline" className="gap-2 self-start lg:self-auto">
            View All Producers
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {producers.map((producer) => (
            <div
              key={producer.name}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={producer.image}
                  alt={producer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">
                    {producer.type}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{producer.rating}</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{producer.name}</h3>
                <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {producer.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <ShoppingBag className="w-4 h-4" />
                    {producer.orders.toLocaleString()} orders
                  </span>
                </div>
                <Button variant="ghost" className="w-full mt-4 gap-2">
                  View Profile
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard Preview */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Dashboard</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
              Powerful tools at your fingertips
            </h2>
          </div>
          
          <div className="relative bg-foreground rounded-2xl p-3 shadow-2xl">
            <div className="bg-card rounded-xl overflow-hidden">
              <div className="border-b border-border px-6 py-4 flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-secondary rounded-lg px-4 py-1.5 text-sm text-muted-foreground text-center">
                  dashboard.nodu.com
                </div>
              </div>
              <div className="p-6 grid md:grid-cols-4 gap-4">
                {[
                  { label: "Total Revenue", value: "$48,250", change: "+12.5%" },
                  { label: "Active Orders", value: "34", change: "+8" },
                  { label: "New Customers", value: "156", change: "+23%" },
                  { label: "Avg. Order Value", value: "$285", change: "+5.2%" },
                ].map((metric) => (
                  <div key={metric.label} className="bg-secondary/50 rounded-xl p-4">
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                    <div className="text-2xl font-semibold text-foreground mt-1">{metric.value}</div>
                    <div className="text-sm text-primary mt-1">{metric.change}</div>
                  </div>
                ))}
              </div>
              <div className="px-6 pb-6">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium text-foreground">Recent Orders</span>
                    <span className="text-sm text-primary">View all</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { customer: "Blue Moon Restaurant", product: "Organic Tomatoes", amount: "$420", status: "Delivered" },
                      { customer: "Farm Table Bistro", product: "Mixed Greens", amount: "$185", status: "In Transit" },
                      { customer: "The Green Kitchen", product: "Heritage Carrots", amount: "$290", status: "Processing" },
                    ].map((order, i) => (
                      <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                        <div>
                          <div className="font-medium text-foreground">{order.customer}</div>
                          <div className="text-sm text-muted-foreground">{order.product}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-foreground">{order.amount}</div>
                          <div className={`text-sm ${order.status === 'Delivered' ? 'text-green-600' : order.status === 'In Transit' ? 'text-blue-600' : 'text-yellow-600'}`}>
                            {order.status}
                          </div>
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
