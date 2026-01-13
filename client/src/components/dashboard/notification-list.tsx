import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2, Copy } from "lucide-react";
import type { Notification, NotificationType } from "@shared/schema";
import { notificationTypeLabels } from "@shared/schema";

const typeColors: Record<NotificationType, string> = {
  sale: "bg-emerald-500/10 text-emerald-500",
  signup: "bg-blue-500/10 text-blue-500",
  review: "bg-amber-500/10 text-amber-500",
  custom: "bg-purple-500/10 text-purple-500",
  visitor: "bg-cyan-500/10 text-cyan-500",
};

interface NotificationListProps {
  notifications: Notification[];
  onToggle: (id: string, enabled: boolean) => void;
  onEdit: (notification: Notification) => void;
  onDelete: (id: string) => void;
  onDuplicate: (notification: Notification) => void;
  isLoading?: boolean;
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
          <h3 className="font-semibold text-lg">Your Notifications</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted/50 animate-pulse rounded-md" />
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
          <h3 className="font-semibold text-lg">Your Notifications</h3>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">No notifications yet.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Create your first notification to start boosting conversions.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-card-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <h3 className="font-semibold text-lg">Your Notifications</h3>
        <Badge variant="secondary">{notifications.length} total</Badge>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-card-border">
              <TableHead className="w-[40px]">Status</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Views</TableHead>
              <TableHead className="text-right">Clicks</TableHead>
              <TableHead className="text-right">CTR</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {notifications.map((notification) => {
              const ctr = notification.views > 0
                ? ((notification.clicks / notification.views) * 100).toFixed(1)
                : "0.0";
              return (
                <TableRow
                  key={notification.id}
                  className="border-card-border"
                  data-testid={`notification-row-${notification.id}`}
                >
                  <TableCell>
                    <Switch
                      checked={notification.enabled}
                      onCheckedChange={(checked) => onToggle(notification.id, checked)}
                      data-testid={`switch-notification-${notification.id}`}
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{notification.name}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                        {notification.message}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={typeColors[notification.type]}>
                      {notificationTypeLabels[notification.type]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {notification.views.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {notification.clicks.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {ctr}%
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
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
                        <DropdownMenuItem
                          onClick={() => onDelete(notification.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
