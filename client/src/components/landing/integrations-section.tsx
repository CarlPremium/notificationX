import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SiStripe, SiShopify, SiFirebase, SiSupabase, SiNextdotjs, SiReact, SiNodedotjs, SiTypescript } from "react-icons/si";

const integrations = [
  { name: "Stripe", icon: SiStripe, color: "#635BFF" },
  { name: "Shopify", icon: SiShopify, color: "#96BF48" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
];

const frameworks = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
];

export function IntegrationsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <Badge variant="secondary">Integrations</Badge>
            <h2 className="font-semibold text-3xl md:text-4xl">
              Connect With Your
              <br />
              <span className="text-primary">Favorite Tools</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Seamlessly integrate with popular payment processors, e-commerce platforms, and backend services. Webhooks and REST API included for custom integrations.
            </p>
            
            <div className="flex flex-wrap gap-2 pt-4">
              {frameworks.map((framework) => {
                const Icon = framework.icon;
                return (
                  <Badge
                    key={framework.name}
                    variant="outline"
                    className="gap-2 py-1.5 px-3"
                  >
                    <Icon className="h-4 w-4" style={{ color: framework.color }} />
                    {framework.name}
                  </Badge>
                );
              })}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {integrations.map((integration) => {
              const Icon = integration.icon;
              return (
                <Card
                  key={integration.name}
                  className="hover-elevate transition-all duration-200 border-card-border"
                  data-testid={`card-integration-${integration.name.toLowerCase()}`}
                >
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-3">
                    <Icon className="h-10 w-10" style={{ color: integration.color }} />
                    <span className="font-medium">{integration.name}</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
