import { Card, CardContent } from "@/components/ui/card";
import {
  ShoppingCart,
  UserPlus,
  Star,
  Users,
  BarChart3,
  Zap,
  Globe,
  Smartphone,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "Sales Alerts",
    description: "Show real-time purchase notifications to create urgency and boost conversions.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: UserPlus,
    title: "Sign-up Notifications",
    description: "Display new user sign-ups to inspire more registrations and build trust.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Star,
    title: "Review Popups",
    description: "Showcase customer reviews and ratings to build instant credibility.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Users,
    title: "Live Visitors",
    description: "Show how many people are currently viewing your page in real-time.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: BarChart3,
    title: "Built-in Analytics",
    description: "Track views, clicks, and conversion rates with detailed reporting.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Zap,
    title: "Instant Setup",
    description: "One-line code snippet. Works with any framework in under 2 minutes.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    icon: Globe,
    title: "Cross-Domain Support",
    description: "Display notifications across multiple domains with a single account.",
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description: "Fully responsive notifications that look great on any device.",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    icon: Shield,
    title: "GDPR Compliant",
    description: "Privacy-first approach with full GDPR and cookie compliance.",
    color: "text-teal-500",
    bg: "bg-teal-500/10",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-semibold text-3xl md:text-4xl mb-4">
            Everything You Need to
            <br />
            <span className="text-primary">Boost Conversions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete toolkit for social proof notifications. From sales alerts to analytics, we've got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="hover-elevate transition-all duration-200 border-card-border"
                data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="p-6">
                  <div className={`${feature.bg} ${feature.color} p-3 rounded-md w-fit mb-4`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
