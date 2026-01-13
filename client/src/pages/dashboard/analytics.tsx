import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, MousePointerClick, TrendingUp, Download } from "lucide-react";
import type { Notification, AnalyticsSummary, DailyAnalytics } from "@shared/schema";
import { notificationTypeLabels } from "@shared/schema";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("7d");

  const { data: summary, isLoading: summaryLoading } = useQuery<AnalyticsSummary>({
    queryKey: ["/api/analytics/summary"],
  });

  const { data: chartData = [], isLoading: chartLoading } = useQuery<DailyAnalytics[]>({
    queryKey: ["/api/analytics/daily", timeRange],
  });

  const { data: notifications = [], isLoading: notificationsLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  const sortedNotifications = [...notifications].sort(
    (a, b) => b.views - a.views
  );

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl">Analytics</h1>
          <p className="text-muted-foreground">
            Track performance and optimize your notifications
          </p>
        </div>
        <Button variant="outline" data-testid="button-export">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Total Views"
          value={summaryLoading ? "..." : (summary?.totalViews.toLocaleString() || "0")}
          change="+12.5% from last period"
          changeType="positive"
          icon={Eye}
          iconColor="text-blue-500"
          iconBg="bg-blue-500/10"
        />
        <StatsCard
          title="Total Clicks"
          value={summaryLoading ? "..." : (summary?.totalClicks.toLocaleString() || "0")}
          change="+8.2% from last period"
          changeType="positive"
          icon={MousePointerClick}
          iconColor="text-emerald-500"
          iconBg="bg-emerald-500/10"
        />
        <StatsCard
          title="Click-Through Rate"
          value={summaryLoading ? "..." : `${summary?.clickThroughRate.toFixed(1)}%`}
          change="+0.3% from last period"
          changeType="positive"
          icon={TrendingUp}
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

      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
          <h3 className="font-semibold text-lg">Top Performing Notifications</h3>
          <Badge variant="secondary">By Views</Badge>
        </CardHeader>
        <CardContent className="p-0">
          {notificationsLoading ? (
            <div className="p-6">
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-muted/50 animate-pulse rounded-md" />
                ))}
              </div>
            </div>
          ) : sortedNotifications.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-muted-foreground">No notifications yet.</p>
              <p className="text-sm text-muted-foreground mt-1">
                Create your first notification to start tracking performance.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-card-border">
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Views</TableHead>
                  <TableHead className="text-right">Clicks</TableHead>
                  <TableHead className="text-right">CTR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedNotifications.slice(0, 10).map((notification) => {
                  const ctr =
                    notification.views > 0
                      ? ((notification.clicks / notification.views) * 100).toFixed(1)
                      : "0.0";
                  return (
                    <TableRow
                      key={notification.id}
                      className="border-card-border"
                      data-testid={`analytics-row-${notification.id}`}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              notification.enabled ? "bg-emerald-500" : "bg-muted-foreground"
                            }`}
                          />
                          <span className="font-medium">{notification.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs">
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
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
