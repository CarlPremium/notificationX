import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  Copy,
  Eye,
  MousePointerClick,
  ShoppingCart,
  UserPlus,
  Star,
  Users,
  Sparkles,
  TrendingUp,
  BellRing,
} from "lucide-react";
import type { Notification, NotificationType } from "@shared/schema";
import { notificationTypeLabels } from "@shared/schema";

const typeIcons: Record<NotificationType, typeof ShoppingCart> = {
  sale: ShoppingCart,
  signup: UserPlus,
  review: Star,
  visitor: Users,
  custom: Sparkles,
};

const typeColors: Record<NotificationType, { bg: string; text: string; border: string }> = {
  sale: { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-500/20" },
  signup: { bg: "bg-blue-500/10", text: "text-blue-600 dark:text-blue-400", border: "border-blue-500/20" },
  review: { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", border: "border-amber-500/20" },
  custom: { bg: "bg-purple-500/10", text: "text-purple-600 dark:text-purple-400", border: "border-purple-500/20" },
  visitor: { bg: "bg-cyan-500/10", text: "text-cyan-600 dark:text-cyan-400", border: "border-cyan-500/20" },
};

interface NotificationListProps {
  notifications: Notification[];
  onToggle: (id: string, enabled: boolean) => void;
  onEdit: (notification: Notification) => void;
  onDelete: (id: string) => void;
  onDuplicate: (notification: Notification) => void;
  isLoading?: boolean;
}

function NotificationCard({
  notification,
  onToggle,
  onEdit,
  onDelete,
  onDuplicate,
}: {
  notification: Notification;
  onToggle: (id: string, enabled: boolean) => void;
  onEdit: (notification: Notification) => void;
  onDelete: (id: string) => void;
  onDuplicate: (notification: Notification) => void;
}) {
  const notificationType = notification.type as NotificationType;
  const Icon = typeIcons[notificationType] || Sparkles;
  const colors = typeColors[notificationType] || typeColors.custom;
  const ctr = notification.views > 0
    ? ((notification.clicks / notification.views) * 100).toFixed(1)
    : "0.0";

  return (
    <div
      className={`group relative rounded-xl border p-4 transition-all duration-200 hover-elevate ${
        notification.enabled ? "bg-card" : "bg-muted/30"
      }`}
      data-testid={`notification-row-${notification.id}`}
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 p-2.5 rounded-lg ${colors.bg} ${colors.border} border`}>
          <Icon className={`h-5 w-5 ${colors.text}`} />
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold truncate">{notification.name}</h4>
                {notification.enabled ? (
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
                    Active
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="bg-muted text-muted-foreground border-0">
                    Paused
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground truncate mt-0.5">
                {notification.message}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Switch
                checked={notification.enabled}
                onCheckedChange={(checked) => onToggle(notification.id, checked)}
                data-testid={`switch-notification-${notification.id}`}
              />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    data-testid={`button-notification-menu-${notification.id}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(notification)}>
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDuplicate(notification)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onDelete(notification.id)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium">{notification.views.toLocaleString()}</span>
              <span className="text-muted-foreground">views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MousePointerClick className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium">{notification.clicks.toLocaleString()}</span>
              <span className="text-muted-foreground">clicks</span>
            </div>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium">{ctr}%</span>
              <span className="text-muted-foreground">CTR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotificationList({
  notifications,
  onToggle,
  onEdit,
  onDelete,
  onDuplicate,
  isLoading,
}: NotificationListProps) {
  if (isLoading) {
    return (
      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
          <div className="flex items-center gap-2">
            <BellRing className="h-5 w-5 text-muted-foreground" />
            <h3 className="font-semibold text-lg">Your Notifications</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-muted/50 animate-pulse rounded-xl" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (notifications.length === 0) {
    return (
      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
          <div className="flex items-center gap-2">
            <BellRing className="h-5 w-5 text-muted-foreground" />
            <h3 className="font-semibold text-lg">Your Notifications</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-muted/50 flex items-center justify-center">
              <BellRing className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">No notifications yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Create your first notification to start boosting conversions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const activeCount = notifications.filter(n => n.enabled).length;

  return (
    <Card className="border-card-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <div className="flex items-center gap-2">
          <BellRing className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-lg">Your Notifications</h3>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            {activeCount} active
          </Badge>
          <Badge variant="secondary">
            {notifications.length} total
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            onDuplicate={onDuplicate}
          />
        ))}
      </CardContent>
    </Card>
  );
}
