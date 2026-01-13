import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Plus } from "lucide-react";
import type { Integration } from "@shared/schema";
import { SiStripe, SiShopify, SiFirebase, SiSupabase } from "react-icons/si";
import { Code } from "lucide-react";

const integrationIcons: Record<string, { icon: any; color: string }> = {
  stripe: { icon: SiStripe, color: "#635BFF" },
  shopify: { icon: SiShopify, color: "#96BF48" },
  firebase: { icon: SiFirebase, color: "#FFCA28" },
  supabase: { icon: SiSupabase, color: "#3ECF8E" },
  woocommerce: { icon: Code, color: "#96588A" },
  custom: { icon: Code, color: "#6366F1" },
};

interface IntegrationCardProps {
  type: Integration["type"];
  name: string;
  description: string;
  connected?: boolean;
  onConnect?: () => void;
  onDisconnect?: () => void;
}

export function IntegrationCard({
  type,
  name,
  description,
  connected = false,
  onConnect,
  onDisconnect,
}: IntegrationCardProps) {
  const { icon: Icon, color } = integrationIcons[type] || integrationIcons.custom;

  return (
    <Card className="border-card-border" data-testid={`integration-card-${type}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-md bg-muted/50">
              <Icon className="h-6 w-6" style={{ color }} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{name}</h3>
                {connected && (
                  <Badge variant="secondary" className="text-emerald-500 bg-emerald-500/10">
                    <Check className="h-3 w-3 mr-1" />
                    Connected
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
          <Button
            variant={connected ? "outline" : "default"}
            size="sm"
            onClick={connected ? onDisconnect : onConnect}
            data-testid={`button-integration-${type}`}
          >
            {connected ? (
              "Disconnect"
            ) : (
              <>
                <Plus className="h-4 w-4 mr-1" />
                Connect
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
