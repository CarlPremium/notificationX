import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationList } from "@/components/dashboard/notification-list";
import { CreateNotificationDialog } from "@/components/dashboard/create-notification-dialog";
import {
  Plus,
  ShoppingCart,
  UserPlus,
  Star,
  Users,
  Sparkles,
  BellRing,
  ArrowRight,
} from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Notification, NotificationType } from "@shared/schema";

const notificationTemplates = [
  {
    type: "sale" as NotificationType,
    icon: ShoppingCart,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    title: "Sales Alert",
    description: "Show real-time purchase notifications",
    template: {
      name: "Sales Alert",
      type: "sale" as NotificationType,
      title: "New Purchase",
      message: "{{name}} from {{location}} just purchased {{product}}",
    },
  },
  {
    type: "signup" as NotificationType,
    icon: UserPlus,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    title: "Sign-up Alert",
    description: "Display new user registrations",
    template: {
      name: "Sign-up Alert",
      type: "signup" as NotificationType,
      title: "New Sign-up",
      message: "{{name}} just joined from {{location}}",
    },
  },
  {
    type: "review" as NotificationType,
    icon: Star,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    title: "Review Alert",
    description: "Showcase customer reviews",
    template: {
      name: "Review Alert",
      type: "review" as NotificationType,
      title: "New 5-Star Review",
      message: '"{{review}}" - {{name}}',
    },
  },
  {
    type: "visitor" as NotificationType,
    icon: Users,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    title: "Live Visitors",
    description: "Show current visitor count",
    template: {
      name: "Live Visitors",
      type: "visitor" as NotificationType,
      title: "Live Now",
      message: "{{count}} people are viewing this page",
    },
  },
  {
    type: "custom" as NotificationType,
    icon: Sparkles,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    title: "Custom Alert",
    description: "Create your own notification",
    template: {
      name: "Custom Alert",
      type: "custom" as NotificationType,
      title: "",
      message: "",
    },
  },
];

export default function NotificationsPage() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<Notification | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<typeof notificationTemplates[0] | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  const { toast } = useToast();

  const { data: notifications = [], isLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return n.enabled;
    if (activeTab === "inactive") return !n.enabled;
    return true;
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/notifications", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      setCreateDialogOpen(false);
      setSelectedTemplate(null);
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
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/notifications/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      toast({ title: "Notification deleted" });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      apiRequest("PATCH", `/api/notifications/${id}`, { enabled }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
  });

  const handleTemplateSelect = (template: typeof notificationTemplates[0]) => {
    setSelectedTemplate(template);
    setCreateDialogOpen(true);
  };

  const handleCreateSubmit = (data: any) => {
    if (editingNotification) {
      updateMutation.mutate({ id: editingNotification.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const activeCount = notifications.filter(n => n.enabled).length;
  const inactiveCount = notifications.filter(n => !n.enabled).length;

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BellRing className="h-6 w-6 text-primary" />
            <h1 className="font-bold text-2xl md:text-3xl">Notifications</h1>
          </div>
          <p className="text-muted-foreground">
            Create and manage your social proof notifications
          </p>
        </div>
        <Button
          onClick={() => {
            setSelectedTemplate(null);
            setCreateDialogOpen(true);
          }}
          data-testid="button-create-new"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create New
        </Button>
      </div>

      <div>
        <h2 className="font-semibold text-lg mb-4">Quick Start Templates</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {notificationTemplates.map((template) => {
            const Icon = template.icon;
            return (
              <Card
                key={template.type}
                className={`border hover-elevate cursor-pointer transition-all group ${template.border}`}
                onClick={() => handleTemplateSelect(template)}
                data-testid={`template-${template.type}`}
              >
                <CardContent className="p-4">
                  <div className={`${template.bg} ${template.color} p-3 rounded-lg w-fit mb-3 transition-transform group-hover:scale-110`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-medium text-sm">{template.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {template.description}
                  </p>
                  <div className="flex items-center gap-1 mt-3 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Use template</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all" className="gap-2">
                All
                <Badge variant="secondary" className="h-5 px-1.5">
                  {notifications.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="active" data-testid="tab-active" className="gap-2">
                Active
                <Badge variant="secondary" className="h-5 px-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  {activeCount}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="inactive" data-testid="tab-inactive" className="gap-2">
                Paused
                <Badge variant="secondary" className="h-5 px-1.5">
                  {inactiveCount}
                </Badge>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <NotificationList
          notifications={filteredNotifications}
          onToggle={(id, enabled) => toggleMutation.mutate({ id, enabled })}
          onEdit={setEditingNotification}
          onDelete={(id) => deleteMutation.mutate(id)}
          onDuplicate={(n) => {
            const { id, views, clicks, createdAt, ...rest } = n;
            createMutation.mutate({ ...rest, name: `${rest.name} (Copy)` });
          }}
          isLoading={isLoading}
        />
      </div>

      <CreateNotificationDialog
        open={createDialogOpen || !!editingNotification}
        onOpenChange={(open) => {
          if (!open) {
            setCreateDialogOpen(false);
            setEditingNotification(null);
            setSelectedTemplate(null);
          }
        }}
        onSubmit={handleCreateSubmit}
        editingNotification={
          editingNotification ||
          (selectedTemplate
            ? ({
                ...selectedTemplate.template,
                id: "",
                enabled: true,
                position: "bottom-left",
                displayDuration: 5,
                delayBetween: 10,
                showOnMobile: true,
                views: 0,
                clicks: 0,
                createdAt: new Date(),
                icon: null,
                style: "classic",
                bgColor: null,
                textColor: null,
                accentColor: null,
                borderColor: null,
                avatarUrl: null,
                avatarBorderColor: null,
              } as Notification)
            : null)
        }
        isSubmitting={createMutation.isPending || updateMutation.isPending}
      />
    </div>
  );
}
