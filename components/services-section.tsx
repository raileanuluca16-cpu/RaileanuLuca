import { Card, CardContent } from "@/components/ui/card"
import { Code, ShoppingCart, Layout, Wrench } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Custom Website Development",
    description: "Tailored web solutions built from scratch to meet your unique business requirements",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Complete online stores with secure payment processing and inventory management",
  },
  {
    icon: Layout,
    title: "Landing Pages",
    description: "High-converting landing pages designed to turn visitors into customers",
  },
  {
    icon: Wrench,
    title: "Website Maintenance & Optimization",
    description: "Keep your website running smoothly with regular updates and performance tuning",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="text-center p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl animate-fade-in-up border-border"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center transition-transform hover:scale-110">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
