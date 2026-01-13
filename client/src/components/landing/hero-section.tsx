import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { NotificationPreview } from "./notification-preview";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 dark:from-primary/10 dark:to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="gap-1">
                <Sparkles className="h-3 w-3" />
                Developer-First Platform
              </Badge>
              
              <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight">
                Social Proof
                <br />
                <span className="text-primary">Notifications</span>
                <br />
                Made Simple
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                Boost conversions with real-time notifications. Easy integration for Next.js, Node.js, and any JavaScript app. One-line setup, powerful results.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid="button-get-started">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2" data-testid="button-view-docs">
                View Documentation
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Free tier included</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Setup in 2 minutes</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Trusted by <span className="font-semibold text-foreground">2,500+</span> developers worldwide
            </p>
          </div>
          
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-2xl opacity-50" />
              <div className="relative bg-card/80 backdrop-blur-sm border border-card-border rounded-xl p-6 shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs text-muted-foreground font-mono">
                    yoursite.com
                  </span>
                </div>
                <div className="bg-gradient-to-b from-muted/30 to-background rounded-md p-6 min-h-[280px] flex items-center justify-center">
                  <NotificationPreview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
