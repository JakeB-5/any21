"use client"

import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle,
  CircuitBoard,
  Code2,
  Github,
  RotateCcw,
  Shield,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Activity,
    title: "Execution Tracing",
    description:
      "Step-by-step visibility into every agent run. See exactly what your agents are doing, when, and why — down to the token level.",
    accent: "text-blue-400",
    glow: "group-hover:shadow-blue-500/20",
  },
  {
    icon: BarChart3,
    title: "Cost Intelligence",
    description:
      "Real-time token cost tracking across all models and providers. Set budgets, receive alerts, and understand your true AI spend.",
    accent: "text-purple-400",
    glow: "group-hover:shadow-purple-500/20",
  },
  {
    icon: Shield,
    title: "Circuit Breakers",
    description:
      "Auto-stop runaway agents before they drain your budget. Define spend limits and let Any21 enforce them automatically.",
    accent: "text-cyan-400",
    glow: "group-hover:shadow-cyan-500/20",
  },
  {
    icon: RotateCcw,
    title: "Loop Detection",
    description:
      "AI-powered detection of infinite loops and stuck agents. The $47K incident that inspired Any21 — so it never happens to you.",
    accent: "text-red-400",
    glow: "group-hover:shadow-red-500/20",
  },
  {
    icon: Zap,
    title: "Model Optimization",
    description:
      "Smart routing to cheaper models without quality loss. Automatically swap to cost-efficient alternatives for suitable tasks.",
    accent: "text-yellow-400",
    glow: "group-hover:shadow-yellow-500/20",
  },
  {
    icon: Code2,
    title: "SDK Integration",
    description:
      "3-line setup with any LLM framework. Works with LangGraph, CrewAI, AutoGen, OpenAI Agents SDK, and more out of the box.",
    accent: "text-green-400",
    glow: "group-hover:shadow-green-500/20",
  },
]

const stats = [
  { value: "200+", label: "Teams" },
  { value: "$2M+", label: "Saved" },
  { value: "10M+", label: "Runs Traced" },
  { value: "99.9%", label: "Uptime" },
]

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for exploring Any21 and small projects.",
    features: [
      "10K runs/month",
      "1 project",
      "Basic execution tracing",
      "7-day log retention",
      "Community support",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    description: "For teams serious about AI cost control.",
    features: [
      "100K runs/month",
      "Unlimited projects",
      "Cost alerts & budgets",
      "Circuit breakers",
      "Loop detection",
      "30-day log retention",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For organizations running AI at scale.",
    features: [
      "Unlimited runs",
      "SSO / SAML",
      "99.9% SLA",
      "Dedicated support",
      "Custom retention",
      "On-premise option",
      "Security review",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

const codeSnippet = `import { Any21 } from "@any21/sdk"

const tracer = new Any21({ apiKey: process.env.ANY21_KEY })
export const agent = tracer.wrap(myLangGraphAgent)`

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#080b14] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#080b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <CircuitBoard className="size-6 text-blue-400" />
            <span className="text-lg font-bold tracking-tight">Any21</span>
          </div>
          <div className="hidden items-center gap-8 text-sm text-white/60 md:flex">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Docs
            </a>
            <a
              href="https://github.com"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github className="size-4" />
              GitHub
            </a>
          </div>
          <Button
            size="sm"
            className="bg-blue-500 text-white hover:bg-blue-400 border-0"
          >
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-40 pb-28 px-6">
        {/* Background gradient blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute top-20 right-1/4 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <Badge
            variant="outline"
            className="mb-6 border-blue-500/30 bg-blue-500/10 text-blue-300 px-3 py-1"
          >
            <AlertTriangle className="mr-1 size-3 text-yellow-400" />
            A $47K runaway loop incident inspired this product
          </Badge>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Stop Losing Money{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              on AI Agents
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60 leading-relaxed">
            Real-time observability, cost intelligence, and circuit breakers for
            your AI agent fleet. Know what your agents are doing — and stop them
            before they cost you a fortune.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 px-8 bg-blue-500 text-white hover:bg-blue-400 border-0 text-base font-semibold"
            >
              Start Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold border-white/20 text-white/80 hover:bg-white/5 hover:text-white"
            >
              View Demo
            </Button>
          </div>

          {/* Code Snippet */}
          <div className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] text-left shadow-2xl shadow-black/40">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
              <span className="size-3 rounded-full bg-red-500/70" />
              <span className="size-3 rounded-full bg-yellow-500/70" />
              <span className="size-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs text-white/30">agent.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7 font-mono">
              <code>
                <span className="text-blue-400">import</span>
                <span className="text-white/80"> {"{ Any21 } "}</span>
                <span className="text-blue-400">from</span>
                <span className="text-green-400"> &quot;@any21/sdk&quot;</span>
                {"\n\n"}
                <span className="text-blue-400">const</span>
                <span className="text-white/80"> tracer </span>
                <span className="text-white/50">= </span>
                <span className="text-blue-400">new</span>
                <span className="text-yellow-300"> Any21</span>
                <span className="text-white/50">{"({ "}</span>
                <span className="text-white/80">apiKey</span>
                <span className="text-white/50">{": "}</span>
                <span className="text-white/80">process</span>
                <span className="text-white/50">.</span>
                <span className="text-white/80">env</span>
                <span className="text-white/50">.</span>
                <span className="text-green-400">ANY21_KEY</span>
                <span className="text-white/50">{" })"}</span>
                {"\n"}
                <span className="text-blue-400">export const</span>
                <span className="text-white/80"> agent </span>
                <span className="text-white/50">= </span>
                <span className="text-white/80">tracer</span>
                <span className="text-white/50">.</span>
                <span className="text-yellow-300">wrap</span>
                <span className="text-white/50">{"("}</span>
                <span className="text-white/80">myLangGraphAgent</span>
                <span className="text-white/50">{")"}</span>
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/5 bg-white/[0.02] py-12 px-6">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-28 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-purple-500/30 bg-purple-500/10 text-purple-300"
            >
              Features
            </Badge>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                stay in control
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/50">
              Any21 gives you full visibility and automated guardrails across
              your entire AI agent fleet.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.title}
                  className={`group border-white/8 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 hover:shadow-xl ${feature.glow}`}
                >
                  <CardHeader>
                    <div
                      className={`mb-2 inline-flex size-10 items-center justify-center rounded-lg bg-white/5 ${feature.accent}`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <CardTitle className={`text-base font-semibold ${feature.accent}`}>
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed text-white/50">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-28 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
            >
              Pricing
            </Badge>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Simple,{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                transparent pricing
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/50">
              Start free, scale as you grow. No hidden fees — just clear cost
              control for your AI agents.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative flex flex-col border-white/10 transition-all duration-300 ${
                  tier.highlighted
                    ? "bg-gradient-to-b from-blue-600/20 to-purple-600/10 ring-1 ring-blue-500/50 shadow-xl shadow-blue-500/10"
                    : "bg-white/[0.03] hover:bg-white/[0.06]"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-blue-500 text-white border-0 px-3">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-white/90">
                    {tier.name}
                  </CardTitle>
                  <CardDescription className="text-white/40 text-sm">
                    {tier.description}
                  </CardDescription>
                  <div className="pt-2">
                    <span className="text-4xl font-extrabold text-white">
                      {tier.price}
                    </span>
                    <span className="ml-2 text-sm text-white/40">
                      {tier.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-6">
                  <ul className="flex flex-col gap-2.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                        <CheckCircle className="size-4 shrink-0 text-green-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <Button
                      className={`w-full ${
                        tier.highlighted
                          ? "bg-blue-500 text-white hover:bg-blue-400 border-0"
                          : "border-white/20 text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                      variant={tier.highlighted ? "default" : "outline"}
                    >
                      {tier.cta}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-28 px-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Ready to take control of your{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AI agent costs?
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-white/50 leading-relaxed">
            Join 200+ teams that trust Any21 to keep their AI agents observable,
            safe, and cost-efficient. Start free — no credit card required.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 px-8 bg-blue-500 text-white hover:bg-blue-400 border-0 text-base font-semibold"
            >
              Start Free Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold border-white/20 text-white/80 hover:bg-white/5 hover:text-white"
            >
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <CircuitBoard className="size-5 text-blue-400" />
              <span className="font-bold">Any21</span>
              <span className="ml-2 text-sm text-white/30">
                &copy; {new Date().getFullYear()} Any Labs, Inc.
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Docs
              </a>
              <a
                href="https://github.com"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="size-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
