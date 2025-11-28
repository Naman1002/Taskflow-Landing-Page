const productHighlights = [
  {
    title: "Seamless Collaboration",
    description: "Real-time sync with your team across all devices. Comment, assign, and track progress instantly.",
  },
  {
    title: "Powerful Automation",
    description: "Automate repetitive tasks with smart workflows. Focus on strategic work that matters.",
  },
  {
    title: "Beautiful Dashboards",
    description: "Visualize your projects with customizable dashboards. Track metrics and milestones at a glance.",
  },
  {
    title: "Smart Integrations",
    description: "Connect your favorite tools. Slack, GitHub, Google Drive, and 100+ more integrations.",
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance. Your data is secure, backed up, and always available.",
  },
  {
    title: "Unlimited Scalability",
    description: "From 5 to 500 team members. Grow without limits while maintaining blazing-fast performance.",
  },
]

export default function Highlights() {
  return (
    <section id="highlights" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            How We Stand Out
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to streamline your workflow and boost team productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productHighlights.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-border bg-card hover:bg-card/80 hover:border-accent/50 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="text-center md:text-left">
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
