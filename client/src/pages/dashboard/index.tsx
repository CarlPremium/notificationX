import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/dashboard/stats-card";
import { NotificationList } from "@/components/dashboard/notification-list";
import { CreateNotificationDialog } from "@/components/dashboard/create-notification-dialog";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import {
  Eye,
  MousePointerClick,
  BellRing,
  Link2,
  Plus,
  ArrowRight,
  Code,
  Zap,
  TrendingUp,
  Sparkles,
} from "lucide-react";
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

  const activeNotifications = notifications.filter(n => n.enabled).length;
  const hasNotifications = notifications.length > 0;

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-bold text-2xl md:text-3xl">Welcome back</h1>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Pro
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Here's what's happening with your notifications today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/install">
            <Button variant="outline" data-testid="button-install-widget">
              <Code className="h-4 w-4 mr-2" />
              Install Widget
            </Button>
          </Link>
          <Button onClick={() => setCreateDialogOpen(true)} data-testid="button-create-notification">
            <Plus className="h-4 w-4 mr-2" />
            Create Notification
          </Button>
        </div>
      </div>

      {!hasNotifications && (
        <Card className="border-card-border bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0 p-4 rounded-2xl bg-primary/10">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="font-semibold text-lg">Get started with social proof</h3>
                <p className="text-muted-foreground">
                  Create your first notification to start building trust and boosting conversions on your website.
                  It only takes a minute to set up.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span>Increase conversions by 15%</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                    <span>Build instant trust</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Code className="h-4 w-4 text-blue-500" />
                    <span>One-line installation</span>
                  </div>
                </div>
              </div>
              <Button onClick={() => setCreateDialogOpen(true)} size="lg" data-testid="button-get-started">
                Create First Notification
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Views"
          value={summaryLoading ? "..." : (summary?.totalViews.toLocaleString() || "0")}
          change="+12%"
          changeType="positive"
          icon={Eye}
          iconColor="text-blue-500"
          iconBg="bg-blue-500/10"
          subtitle="from last week"
        />
        <StatsCard
          title="Total Clicks"
          value={summaryLoading ? "..." : (summary?.totalClicks.toLocaleString() || "0")}
          change="+8%"
          changeType="positive"
          icon={MousePointerClick}
          iconColor="text-emerald-500"
          iconBg="bg-emerald-500/10"
          subtitle="from last week"
        />
        <StatsCard
          title="Active Notifications"
          value={summaryLoading ? "..." : (summary?.activeNotifications || "0")}
          icon={BellRing}
          iconColor="text-amber-500"
          iconBg="bg-amber-500/10"
          subtitle={`of ${notifications.length} total`}
        />
        <StatsCard
          title="Integrations"
          value={summaryLoading ? "..." : (summary?.integrationsConnected || "0")}
          icon={Link2}
          iconColor="text-purple-500"
          iconBg="bg-purple-500/10"
          subtitle="connected"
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

      {hasNotifications && (
        <Card className="border-card-border">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Code className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Ready to go live?</h3>
                  <p className="text-sm text-muted-foreground">
                    Add the widget to your website with just one line of code
                  </p>
                </div>
              </div>
              <Link href="/dashboard/install">
                <Button data-testid="button-view-install-code">
                  View Install Code
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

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
