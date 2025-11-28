"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useState } from "react"

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for trying out TaskFlow",
    features: ["Up to 2 team members", "1GB storage", "Basic integrations", "Community support", "Mobile app access"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: ["Up to 5 team members", "5GB storage", "Basic integrations", "Community support", "Mobile app access"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "For growing teams that need more",
    features: [
      "Up to 50 team members",
      "500GB storage",
      "Advanced integrations",
      "Priority support",
      "Mobile app access",
      "Custom workflows",
      "Analytics dashboard",
    ],
    cta: "Get Started",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For large-scale organizations",
    features: [
      "Unlimited team members",
      "Unlimited storage",
      "Custom integrations",
      "24/7 dedicated support",
      "SSO & security controls",
      "Advanced automation",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState("professional")

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Choose the perfect plan for your team. No hidden fees, ever.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              id={plan.id === "free" ? "free-plan" : undefined}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                selectedPlan === plan.id
                  ? "ring-2 ring-primary scale-105 border-0"
                  : "border border-border hover:border-primary/50"
              } ${
                selectedPlan === plan.id ? "bg-gradient-to-b from-primary/10 to-accent/5" : "bg-card/50"
              } backdrop-blur`}
            >
              {plan.highlighted && selectedPlan !== plan.id && (
                <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-bl-lg">
                  POPULAR
                </div>
              )}

              {selectedPlan === plan.id && (
                <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-bl-lg">
                  SELECTED
                </div>
              )}

              <div className="p-8">
                <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>

                <Button
                  className={`w-full mb-8 ${
                    selectedPlan === plan.id
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/90">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
