import { CheckCircle2, Zap, BarChart3, Users, Lock, Workflow } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Real-time synchronization keeps your team in sync across all devices.",
  },
  {
    icon: Users,
    title: "Seamless Collaboration",
    description: "Built-in chat, comments, and integrations for effortless teamwork.",
  },
  {
    icon: BarChart3,
    title: "Powerful Analytics",
    description: "Track progress with detailed insights and productivity metrics.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance certifications for peace of mind.",
  },
  {
    icon: Workflow,
    title: "Customizable Workflows",
    description: "Tailor TaskFlow to match your unique team processes and needs.",
  },
  {
    icon: CheckCircle2,
    title: "Automation",
    description: "Automate repetitive tasks and reduce manual work by up to 80%.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive features designed to help your team work smarter, not harder.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-6 rounded-lg border border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 hover:border-accent/50"
              >
                <div className="flex flex-col items-center text-center md:text-left md:items-start">
                  <Icon className="w-10 h-10 text-accent mb-4 group-hover:text-primary transition-colors" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
