import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/dashboard/stats-card";
import { NotificationList } from "@/components/dashboard/notification-list";
import { CreateNotificationDialog } from "@/components/dashboard/create-notification-dialog";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { Eye, MousePointerClick, BellRing, Link2, Plus } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Notification, AnalyticsSummary, DailyAnalytics } from "@shared/schema";

export default function DashboardHome() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<Notification | null>(null);
  const [timeRange, setTimeRange] = useState("7d");
  const { toast } = useToast();

  const { data: summary, isLoading: summaryLoading } = useQuery<AnalyticsSummary>({
    queryKey: ["/api/analytics/summary"],
  });

  const { data: notifications = [], isLoading: notificationsLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  const { data: chartData = [], isLoading: chartLoading } = useQuery<DailyAnalytics[]>({
    queryKey: ["/api/analytics/daily", timeRange],
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/notifications", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/summary"] });
      setCreateDialogOpen(false);
      toast({
        title: "Notification created",
        description: "Your notification has been created successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create notification. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      apiRequest("PATCH", `/api/notifications/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      setEditingNotification(null);
      toast({
        title: "Notification updated",
        description: "Your notification has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update notification. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/notifications/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/summary"] });
      toast({
        title: "Notification deleted",
        description: "Your notification has been deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete notification. Please try again.",
        variant: "destructive",
      });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      apiRequest("PATCH", `/api/notifications/${id}`, { enabled }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
  });

  const handleCreateSubmit = (data: any) => {
    if (editingNotification) {
      updateMutation.mutate({ id: editingNotification.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (notification: Notification) => {
    setEditingNotification(notification);
  };

  const handleDuplicate = (notification: Notification) => {
    const { id, views, clicks, createdAt, ...rest } = notification;
    createMutation.mutate({ ...rest, name: `${rest.name} (Copy)` });
  };

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl">Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor your notifications and track conversions
          </p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)} data-testid="button-create-notification">
          <Plus className="h-4 w-4 mr-2" />
          Create Notification
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Views"
          value={summaryLoading ? "..." : (summary?.totalViews.toLocaleString() || "0")}
          change="+12% from last week"
          changeType="positive"
          icon={Eye}
          iconColor="text-blue-500"
          iconBg="bg-blue-500/10"
        />
        <StatsCard
          title="Total Clicks"
          value={summaryLoading ? "..." : (summary?.totalClicks.toLocaleString() || "0")}
          change="+8% from last week"
          changeType="positive"
          icon={MousePointerClick}
          iconColor="text-emerald-500"
          iconBg="bg-emerald-500/10"
        />
        <StatsCard
          title="Active Notifications"
          value={summaryLoading ? "..." : (summary?.activeNotifications || "0")}
          icon={BellRing}
          iconColor="text-amber-500"
          iconBg="bg-amber-500/10"
        />
        <StatsCard
          title="Integrations"
          value={summaryLoading ? "..." : (summary?.integrationsConnected || "0")}
          icon={Link2}
          iconColor="text-purple-500"
          iconBg="bg-purple-500/10"
        />
      </div>

      <AnalyticsChart
        data={chartData}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        isLoading={chartLoading}
      />

      <NotificationList
        notifications={notifications}
        onToggle={(id, enabled) => toggleMutation.mutate({ id, enabled })}
        onEdit={handleEdit}
        onDelete={(id) => deleteMutation.mutate(id)}
        onDuplicate={handleDuplicate}
        isLoading={notificationsLoading}
      />

      <CreateNotificationDialog
        open={createDialogOpen || !!editingNotification}
        onOpenChange={(open) => {
          if (!open) {
            setCreateDialogOpen(false);
            setEditingNotification(null);
          }
        }}
        onSubmit={handleCreateSubmit}
        editingNotification={editingNotification}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
      />
    </div>
  );
}
