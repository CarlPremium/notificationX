import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { DailyAnalytics } from "@shared/schema";

interface AnalyticsChartProps {
  data: DailyAnalytics[];
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
  isLoading?: boolean;
}

export function AnalyticsChart({
  data,
  timeRange,
  onTimeRangeChange,
  isLoading,
}: AnalyticsChartProps) {
  if (isLoading) {
    return (
      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
          <h3 className="font-semibold text-lg">Performance Overview</h3>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] bg-muted/50 animate-pulse rounded-md" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-card-border" data-testid="analytics-chart">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <h3 className="font-semibold text-lg">Performance Overview</h3>
        <Select value={timeRange} onValueChange={onTimeRangeChange}>
          <SelectTrigger className="w-[140px]" data-testid="select-time-range">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                }}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
                tickFormatter={(value) => value.toLocaleString()}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
                labelFormatter={(value) => {
                  const date = new Date(value);
                  return date.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  });
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="views"
                name="Views"
                stroke="hsl(217 91% 60%)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="clicks"
                name="Clicks"
                stroke="hsl(142 76% 36%)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
