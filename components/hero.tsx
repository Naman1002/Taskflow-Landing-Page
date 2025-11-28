"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export default function Hero() {
  const handleGetStarted = () => {
    const pricingSection = document.getElementById("free-plan")
    pricingSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      className="relative overflow-hidden px-4 py-32 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/dashboard-interface-with-charts-and-team-collabora.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40 -z-10" />

      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-muted border border-border text-xs font-semibold text-accent">
            ✨ Introducing TaskFlow Pro
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-primary mb-6 text-balance">
            Focus on What Matters
          </h1>

          <p className="text-lg sm:text-xl text-primary mb-8 max-w-2xl mx-auto text-balance">
            TaskFlow helps teams collaborate seamlessly, organize workflows, and deliver projects faster. Stop context
            switching. Start shipping.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              onClick={handleGetStarted}
            >
              Get Started Free <ArrowRight size={18} />
            </Button>
            <Button size="lg" className="bg-black hover:bg-black/90 text-white gap-2">
              <Play size={18} /> Watch Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
