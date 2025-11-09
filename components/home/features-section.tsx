import { BookOpen, Briefcase, Users, Zap } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Quality Education",
    description: "Comprehensive curriculum designed by industry experts",
  },
  {
    icon: Briefcase,
    title: "Career Ready",
    description: "95% placement rate with average package of 8.5 LPA",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Experienced professors with international qualifications",
  },
  {
    icon: Zap,
    title: "Innovation Labs",
    description: "State-of-the-art facilities for research and development",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 px-4 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Us?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We provide a holistic educational experience that prepares students for success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
