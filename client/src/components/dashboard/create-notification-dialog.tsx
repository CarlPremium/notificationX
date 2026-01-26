import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ShoppingCart,
  UserPlus,
  Star,
  Users,
  Sparkles,
  Monitor,
  Smartphone,
  Clock,
  MapPin,
  Verified,
} from "lucide-react";
import type { Notification, NotificationType, NotificationPosition } from "@shared/schema";
import { notificationTypeLabels, positionLabels } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  type: z.enum(["sale", "signup", "review", "custom", "visitor"] as const),
  title: z.string().min(1, "Title is required").max(100),
  message: z.string().min(1, "Message is required").max(500),
  position: z.enum(["bottom-left", "bottom-right", "top-left", "top-right"] as const),
  displayDuration: z.number().min(1).max(30),
  delayBetween: z.number().min(1).max(60),
  showOnMobile: z.boolean(),
  enabled: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

const typeIcons: Record<NotificationType, typeof ShoppingCart> = {
  sale: ShoppingCart,
  signup: UserPlus,
  review: Star,
  visitor: Users,
  custom: Sparkles,
};

const typeColors: Record<NotificationType, { bg: string; text: string }> = {
  sale: { bg: "bg-emerald-500/10", text: "text-emerald-500" },
  signup: { bg: "bg-blue-500/10", text: "text-blue-500" },
  review: { bg: "bg-amber-500/10", text: "text-amber-500" },
  visitor: { bg: "bg-purple-500/10", text: "text-purple-500" },
  custom: { bg: "bg-cyan-500/10", text: "text-cyan-500" },
};

interface CreateNotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: FormValues) => void;
  editingNotification?: Notification | null;
  isSubmitting?: boolean;
}

function LivePreview({ values }: { values: FormValues }) {
  const Icon = typeIcons[values.type];
  const colors = typeColors[values.type];
  
  const processedMessage = values.message
    .replace("{{name}}", "Sarah M.")
    .replace("{{location}}", "New York, USA")
    .replace("{{product}}", "Premium Plan")
    .replace("{{review}}", "Amazing product!")
    .replace("{{count}}", "127");

  return (
    <div className="relative w-full h-[200px] bg-gradient-to-br from-muted/30 to-muted/50 rounded-lg overflow-hidden border">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDBNIDAgMjAgTCA0MCAyMCBNIDIwIDAgTCAyMCA0MCBNIDAgMzAgTCA0MCAzMCBNIDMwIDAgTCAzMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDEyOCwxMjgsMTI4LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" />
      
      <div
        className={`absolute ${
          values.position === "bottom-left" ? "bottom-3 left-3" :
          values.position === "bottom-right" ? "bottom-3 right-3" :
          values.position === "top-left" ? "top-3 left-3" :
          "top-3 right-3"
        }`}
      >
        <div className="bg-card border shadow-lg rounded-xl p-3 w-[220px] animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-start gap-2.5">
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">SM</span>
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${colors.bg} flex items-center justify-center`}>
                <Icon className={`w-2.5 h-2.5 ${colors.text}`} />
              </div>
            </div>
            <div className="flex-1 min-w-0 space-y-0.5">
              <p className="text-xs font-semibold truncate">
                {values.title || "Notification Title"}
              </p>
              <p className="text-[10px] text-muted-foreground line-clamp-2">
                {processedMessage || "Your message preview..."}
              </p>
              <div className="flex items-center gap-1 pt-0.5">
                <MapPin className="w-2 h-2 text-muted-foreground" />
                <span className="text-[9px] text-muted-foreground">New York</span>
                <span className="text-[9px] text-muted-foreground">· just now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PositionSelector({ value, onChange }: { value: NotificationPosition; onChange: (v: NotificationPosition) => void }) {
  const positions: { value: NotificationPosition; label: string }[] = [
    { value: "top-left", label: "TL" },
    { value: "top-right", label: "TR" },
    { value: "bottom-left", label: "BL" },
    { value: "bottom-right", label: "BR" },
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {positions.map((pos) => (
        <Button
          key={pos.value}
          type="button"
          variant={value === pos.value ? "default" : "outline"}
          size="lg"
          className="relative"
          onClick={() => onChange(pos.value)}
          data-testid={`position-${pos.value}`}
        >
          <div className="w-full h-full flex items-center justify-center relative">
            <div className="absolute inset-1 border border-dashed border-current/30 rounded">
              <div
                className={`absolute w-2 h-1.5 rounded-sm ${value === pos.value ? "bg-primary-foreground" : "bg-current"} ${
                  pos.value === "top-left" ? "top-0.5 left-0.5" :
                  pos.value === "top-right" ? "top-0.5 right-0.5" :
                  pos.value === "bottom-left" ? "bottom-0.5 left-0.5" :
                  "bottom-0.5 right-0.5"
                }`}
              />
            </div>
          </div>
          <span className="sr-only">{positionLabels[pos.value]}</span>
        </Button>
      ))}
    </div>
  );
}

export function CreateNotificationDialog({
  open,
  onOpenChange,
  onSubmit,
  editingNotification,
  isSubmitting,
}: CreateNotificationDialogProps) {
  const isEditing = !!editingNotification;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "sale" as NotificationType,
      title: "",
      message: "",
      position: "bottom-left" as NotificationPosition,
      displayDuration: 5,
      delayBetween: 10,
      showOnMobile: true,
      enabled: true,
    },
  });

  useEffect(() => {
    if (editingNotification) {
      form.reset({
        name: editingNotification.name,
        type: editingNotification.type as NotificationType,
        title: editingNotification.title,
        message: editingNotification.message,
        position: editingNotification.position as NotificationPosition,
        displayDuration: editingNotification.displayDuration,
        delayBetween: editingNotification.delayBetween,
        showOnMobile: editingNotification.showOnMobile,
        enabled: editingNotification.enabled,
      });
    } else {
      form.reset({
        name: "",
        type: "sale",
        title: "",
        message: "",
        position: "bottom-left",
        displayDuration: 5,
        delayBetween: 10,
        showOnMobile: true,
        enabled: true,
      });
    }
  }, [editingNotification, form]);

  const handleSubmit = (data: FormValues) => {
    onSubmit(data);
    if (!isEditing) {
      form.reset();
    }
  };

  const watchedValues = form.watch();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {isEditing ? "Edit Notification" : "Create Notification"}
            {watchedValues.enabled && (
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500">
                Active
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update your notification settings and preview changes in real-time."
              : "Design your social proof notification with live preview."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                  Live Preview
                </h4>
                <LivePreview values={watchedValues} />
              </div>
            </div>

            <Tabs defaultValue="content" className="w-full">
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="content" data-testid="tab-content">Content</TabsTrigger>
                <TabsTrigger value="display" data-testid="tab-display">Display</TabsTrigger>
                <TabsTrigger value="settings" data-testid="tab-settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Internal Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Homepage Sales Alert"
                          {...field}
                          data-testid="input-notification-name"
                        />
                      </FormControl>
                      <FormDescription>
                        Only visible to you in the dashboard
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notification Type</FormLabel>
                      <div className="grid grid-cols-5 gap-2">
                        {(Object.keys(notificationTypeLabels) as NotificationType[]).map((type) => {
                          const Icon = typeIcons[type];
                          return (
                            <Button
                              key={type}
                              type="button"
                              variant={field.value === type ? "default" : "outline"}
                              size="sm"
                              className="flex-col gap-1 py-2"
                              onClick={() => field.onChange(type)}
                              data-testid={`type-${type}`}
                            >
                              <Icon className="h-4 w-4" />
                              <span className="text-[10px]">{notificationTypeLabels[type]}</span>
                            </Button>
                          );
                        })}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., New Purchase"
                          {...field}
                          data-testid="input-notification-title"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message Template</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="{{name}} from {{location}} just purchased {{product}}"
                          className="resize-none min-h-[80px]"
                          {...field}
                          data-testid="textarea-notification-message"
                        />
                      </FormControl>
                      <FormDescription className="flex flex-wrap gap-1.5">
                        <span>Variables:</span>
                        <Badge variant="secondary" className="text-[10px] h-5">{"{{name}}"}</Badge>
                        <Badge variant="secondary" className="text-[10px] h-5">{"{{location}}"}</Badge>
                        <Badge variant="secondary" className="text-[10px] h-5">{"{{product}}"}</Badge>
                        <Badge variant="secondary" className="text-[10px] h-5">{"{{review}}"}</Badge>
                        <Badge variant="secondary" className="text-[10px] h-5">{"{{count}}"}</Badge>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>

              <TabsContent value="display" className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Screen Position</FormLabel>
                      <PositionSelector value={field.value} onChange={field.onChange} />
                      <FormDescription>
                        Where the notification appears on the screen
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="displayDuration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                          Display Duration
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type="number"
                              min={1}
                              max={30}
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                              data-testid="input-display-duration"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">sec</span>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delayBetween"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                          Delay Between
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type="number"
                              min={1}
                              max={60}
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                              data-testid="input-delay-between"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">sec</span>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>

              <TabsContent value="settings" className="space-y-4 pt-4">
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="showOnMobile"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="flex items-center gap-2 cursor-pointer">
                            <Smartphone className="h-4 w-4 text-muted-foreground" />
                            Show on mobile devices
                          </FormLabel>
                          <FormDescription>
                            Display notifications on phones and tablets
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-show-on-mobile"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="enabled"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="flex items-center gap-2 cursor-pointer">
                            <Verified className="h-4 w-4 text-muted-foreground" />
                            Enable notification
                          </FormLabel>
                          <FormDescription>
                            Start showing this notification on your website
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-enabled"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-3 pt-2 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} data-testid="button-save">
                {isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Create Notification"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
