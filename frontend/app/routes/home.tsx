import type { Route } from "./+types/home";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Shield,
  TrendingUp,
  Users,
  Zap,
  Lock,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Link } from "react-router";
import { benefits, features, stats } from "~/lib/mockData";
import { Card, CardContent } from "~/components/ui/card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-primary">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">VisitorIQ</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/register">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="h-3.5 w-3.5" />
              AI-Powered Visitor Management
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight max-w-4xl mx-auto">
              The Smartest Way to{" "}
              <span className="gradient-text">Manage Visitors</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Streamline check-ins, automate front-desk operations, and gain
              real-time insights — all powered by AI. Built for modern
              workplaces.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base px-8" asChild>
                <Link to="/register">
                  Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8">
                Book a Demo
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-display font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-display font-bold">
              Everything You Need
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              A complete visitor management platform with AI at its core.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border-border/60 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="h-11 w-11 rounded-lg flex items-center justify-center bg-primary/10 mb-4">
                      <f.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg">
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-display font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Get up and running in minutes, not weeks.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Set Up Your Space",
                desc: "Create your organization, add locations, and configure visitor policies.",
              },
              {
                step: "02",
                title: "Deploy Kiosks",
                desc: "Place tablet kiosks at entry points for seamless self-service check-in.",
              },
              {
                step: "03",
                title: "Gain Insights",
                desc: "Monitor visitor flow in real-time and let AI optimize your operations.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
              >
                <div
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full font-display font-bold text-lg text-primary-foreground mb-4"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  {item.step}
                </div>
                <h3 className="font-display font-semibold text-lg">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits */}
      <section className="py-20 px-6 bg-muted/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold">
              Built for Security-Conscious Teams
            </h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              From Fortune 500 companies to growing startups, VisitorIQ provides
              enterprise-grade visitor management that scales with your
              organization.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-2.5">
                  <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                  <span className="text-sm">{b}</span>
                </div>
              ))}
            </div>
            <Button className="mt-8" size="lg" asChild>
              <Link to="/register">
                Explore Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Lock, label: "SOC2 Compliant", value: "Enterprise" },
              {
                icon: TrendingUp,
                label: "Visitor Insights",
                value: "Real-Time",
              },
              { icon: Users, label: "Multi-Tenant", value: "Unlimited" },
              { icon: Zap, label: "AI Automation", value: "Smart" },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Card key={card.label} className="border-border/60">
                  <CardContent className="p-5 text-center">
                    <Icon className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="font-display font-bold text-lg">
                      {card.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {card.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Start free, scale as you grow.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: "Starter",
                price: "Free",
                desc: "For small offices",
                features: [
                  "Up to 50 visitors/mo",
                  "1 location",
                  "Basic analytics",
                  "Email notifications",
                ],
              },
              {
                name: "Professional",
                price: "$49",
                desc: "For growing businesses",
                features: [
                  "Unlimited visitors",
                  "5 locations",
                  "AI insights",
                  "SMS & Email alerts",
                  "Priority support",
                ],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large organizations",
                features: [
                  "Unlimited everything",
                  "Custom integrations",
                  "Dedicated support",
                  "SLA guarantee",
                  "SSO & SAML",
                ],
              },
            ].map((plan) => (
              <Card
                key={plan.name}
                className={`relative border-border/60 ${plan.popular ? "ring-2 ring-primary shadow-lg" : ""}`}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-semibold text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    Most Popular
                  </div>
                )}
                <CardContent className="p-6 pt-8">
                  <h3 className="font-display font-semibold text-lg">
                    {plan.name}
                  </h3>
                  <div className="mt-2">
                    <span className="text-3xl font-display font-bold">
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && plan.price !== "Free" && (
                      <span className="text-muted-foreground text-sm">/mo</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {plan.desc}
                  </p>
                  <div className="mt-6 space-y-2.5">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-3.5 w-3.5 text-accent shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <Button
                    className="w-full mt-6"
                    variant={plan.popular ? "default" : "outline"}
                    asChild
                  >
                    <Link to="/">
                      {plan.price === "Custom"
                        ? "Contact Sales"
                        : "Get Started"}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center rounded-2xl p-12">
          <h2 className="text-3xl font-display font-bold">
            Ready to Transform Your Front Desk?
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Join hundreds of organizations using VisitorIQ to deliver a smarter,
            safer visitor experience.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="px-8" asChild>
              <Link to="/register">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg flex items-center justify-center">
              <Shield className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold">VisitorIQ</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 VisitorIQ. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
