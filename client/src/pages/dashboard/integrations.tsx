import { useQuery, useMutation } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { IntegrationCard } from "@/components/dashboard/integration-card";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Integration } from "@shared/schema";

const availableIntegrations = [
  {
    type: "stripe" as const,
    name: "Stripe",
    description: "Automatically track purchases and display sales notifications.",
  },
  {
    type: "shopify" as const,
    name: "Shopify",
    description: "Connect your Shopify store for real-time order notifications.",
  },
  {
    type: "woocommerce" as const,
    name: "WooCommerce",
    description: "Integrate with your WordPress WooCommerce store.",
  },
  {
    type: "firebase" as const,
    name: "Firebase",
    description: "Track authentication events and user sign-ups.",
  },
  {
    type: "supabase" as const,
    name: "Supabase",
    description: "Connect to your Supabase backend for real-time updates.",
  },
  {
    type: "custom" as const,
    name: "Custom Webhook",
    description: "Send events from any source using our REST API.",
  },
];

export default function IntegrationsPage() {
  const { toast } = useToast();

  const { data: integrations = [], isLoading } = useQuery<Integration[]>({
    queryKey: ["/api/integrations"],
  });

  const connectMutation = useMutation({
    mutationFn: (data: { type: Integration["type"]; name: string }) =>
      apiRequest("POST", "/api/integrations", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/integrations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/summary"] });
      toast({
        title: "Integration connected",
        description: "The integration has been connected successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to connect integration. Please try again.",
        variant: "destructive",
      });
    },
  });

  const disconnectMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/integrations/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/integrations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/summary"] });
      toast({
        title: "Integration disconnected",
        description: "The integration has been disconnected.",
      });
    },
  });

  const connectedTypes = new Set(integrations.map((i) => i.type));

  if (isLoading) {
    return (
      <div className="p-6 md:p-8 space-y-8">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl">Integrations</h1>
          <p className="text-muted-foreground">
            Connect your favorite tools to automate notifications
          </p>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-muted/50 animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="font-bold text-2xl md:text-3xl">Integrations</h1>
        <p className="text-muted-foreground">
          Connect your favorite tools to automate notifications
        </p>
      </div>

      <Card className="border-card-border bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h3 className="font-semibold">Webhook Integration</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Use our REST API to send events from any source. Perfect for custom backends and services.
              </p>
              <div className="mt-4 p-3 bg-background rounded-md border border-border">
                <p className="text-xs text-muted-foreground mb-1">Your Webhook URL</p>
                <code className="text-sm font-mono break-all">
                  https://api.notifyx.dev/v1/events/your-project-id
                </code>
              </div>
            </div>
            <Badge variant="secondary">API Ready</Badge>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="font-semibold text-lg mb-4">Available Integrations</h2>
        <div className="space-y-4">
          {availableIntegrations.map((integration) => {
            const connected = connectedTypes.has(integration.type);
            const existingIntegration = integrations.find(
              (i) => i.type === integration.type
            );

            return (
              <IntegrationCard
                key={integration.type}
                type={integration.type}
                name={integration.name}
                description={integration.description}
                connected={connected}
                onConnect={() =>
                  connectMutation.mutate({
                    type: integration.type,
                    name: integration.name,
                  })
                }
                onDisconnect={() => {
                  if (existingIntegration) {
                    disconnectMutation.mutate(existingIntegration.id);
                  }
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
