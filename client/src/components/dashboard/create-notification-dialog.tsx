import { useEffect, useState } from "react";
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
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  Palette,
  Image,
  Zap,
  TrendingUp,
  BookOpen,
  Flame,
  BadgeCheck,
  Layers,
  Check,
} from "lucide-react";
import type { Notification, NotificationType, NotificationPosition, NotificationStyle } from "@shared/schema";
import { notificationTypeLabels, positionLabels, notificationStyleLabels } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  type: z.enum(["sale", "signup", "review", "custom", "visitor"] as const),
  title: z.string().min(1, "Title is required").max(100),
  message: z.string().min(1, "Message is required").max(500),
  style: z.string().default("classic"),
  bgColor: z.string().optional().nullable(),
  textColor: z.string().optional().nullable(),
  accentColor: z.string().optional().nullable(),
  borderColor: z.string().optional().nullable(),
  avatarUrl: z.string().optional().nullable(),
  avatarBorderColor: z.string().optional().nullable(),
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

const styleIcons: Record<string, typeof ShoppingCart> = {
  classic: Layers,
  minimal: Sparkles,
  gradient: Palette,
  glass: Sparkles,
  dark: Monitor,
  accent: Zap,
  "icon-badge": BadgeCheck,
  promo: Flame,
  stats: TrendingUp,
  map: MapPin,
  enrollment: BookOpen,
  "flash-sale": Flame,
  "custom-avatar": Image,
  "brand-icon": BadgeCheck,
  "apple-glass": Sparkles,
  verified: Verified,
};

const colorPresets = [
  { name: "Default", bg: null, text: null, accent: null, border: null },
  { name: "Ocean", bg: "#0f172a", text: "#f8fafc", accent: "#3b82f6", border: "#3b82f6" },
  { name: "Forest", bg: "#14532d", text: "#f0fdf4", accent: "#22c55e", border: "#22c55e" },
  { name: "Sunset", bg: "#7c2d12", text: "#fff7ed", accent: "#f97316", border: "#f97316" },
  { name: "Purple", bg: "#581c87", text: "#faf5ff", accent: "#a855f7", border: "#a855f7" },
  { name: "Rose", bg: "#881337", text: "#fff1f2", accent: "#f43f5e", border: "#f43f5e" },
];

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

  const getStyleClasses = (style: string) => {
    switch (style) {
      case "minimal":
        return "bg-card border-0 shadow-sm";
      case "gradient":
        return "bg-card border-2 border-transparent bg-gradient-to-r from-primary/20 to-primary/5";
      case "glass":
        return "bg-white/80 dark:bg-black/50 backdrop-blur-xl border-white/20";
      case "dark":
        return "bg-gray-900 text-white border-gray-700";
      case "accent":
        return "bg-primary/5 border-2 border-primary";
      case "apple-glass":
        return "bg-white/60 dark:bg-white/10 backdrop-blur-2xl border-white/30 shadow-xl";
      case "verified":
        return "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800";
      case "promo":
        return "bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0";
      case "flash-sale":
        return "bg-gradient-to-r from-red-500 to-orange-500 text-white border-0";
      default:
        return "bg-card border shadow-lg";
    }
  };

  const hasCustomColors = values.bgColor || values.textColor || values.borderColor;
  const customStyles: React.CSSProperties = {
    ...(values.bgColor && { backgroundColor: values.bgColor }),
    ...(values.textColor && { color: values.textColor }),
    ...(values.borderColor && { borderColor: values.borderColor }),
  };

  return (
    <div className="relative w-full h-[220px] bg-gradient-to-br from-muted/30 to-muted/50 rounded-lg overflow-hidden border">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDBNIDAgMjAgTCA0MCAyMCBNIDIwIDAgTCAyMCA0MCBNIDAgMzAgTCA0MCAzMCBNIDMwIDAgTCAzMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDEyOCwxMjgsMTI4LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" />
      
      <div className="absolute top-2 left-2">
        <Badge variant="secondary" className="text-[10px]">
          {notificationStyleLabels[values.style as NotificationStyle] || "Classic"}
        </Badge>
      </div>
      
      <div
        className={`absolute ${
          values.position === "bottom-left" ? "bottom-3 left-3" :
          values.position === "bottom-right" ? "bottom-3 right-3" :
          values.position === "top-left" ? "top-8 left-3" :
          "top-8 right-3"
        }`}
      >
        <div 
          className={`rounded-xl p-3 w-[240px] animate-in slide-in-from-bottom-2 duration-300 ${getStyleClasses(values.style)}`}
          style={hasCustomColors ? customStyles : undefined}
        >
          <div className="flex items-start gap-2.5">
            <div className="relative flex-shrink-0">
              {values.avatarUrl ? (
                <div 
                  className="w-10 h-10 rounded-full overflow-hidden"
                  style={{ 
                    boxShadow: `0 0 0 2px ${values.avatarBorderColor || values.accentColor || 'hsl(var(--primary))'}` 
                  }}
                >
                  <img src={values.avatarUrl} alt="" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div 
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center"
                  style={values.accentColor ? { backgroundColor: values.accentColor + "20" } : undefined}
                >
                  <span className="text-sm font-semibold" style={{ color: values.accentColor || undefined }}>SM</span>
                </div>
              )}
              <div 
                className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${colors.bg} flex items-center justify-center`}
                style={values.accentColor ? { backgroundColor: values.accentColor + "20" } : undefined}
              >
                <Icon className={`w-2.5 h-2.5 ${colors.text}`} style={{ color: values.accentColor || undefined }} />
              </div>
            </div>
            <div className="flex-1 min-w-0 space-y-0.5">
              <div className="flex items-center gap-1">
                <p className="text-xs font-semibold truncate" style={{ color: values.textColor || undefined }}>
                  {values.title || "Notification Title"}
                </p>
                {values.style === "verified" && (
                  <Verified className="w-3 h-3 text-blue-500 flex-shrink-0" />
                )}
              </div>
              <p 
                className="text-[10px] text-muted-foreground line-clamp-2"
                style={{ color: values.textColor ? values.textColor + "99" : undefined }}
              >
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

function StyleSelector({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const styles = Object.keys(notificationStyleLabels) as NotificationStyle[];
  
  return (
    <ScrollArea className="h-[180px] pr-3">
      <div className="grid grid-cols-2 gap-2">
        {styles.map((style) => {
          const Icon = styleIcons[style] || Layers;
          const isSelected = value === style;
          return (
            <Button
              key={style}
              type="button"
              variant={isSelected ? "default" : "outline"}
              size="sm"
              className="justify-start gap-2 h-auto py-2"
              onClick={() => onChange(style)}
              data-testid={`style-${style}`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              <span className="text-xs truncate">{notificationStyleLabels[style]}</span>
              {isSelected && <Check className="h-3 w-3 ml-auto flex-shrink-0" />}
            </Button>
          );
        })}
      </div>
    </ScrollArea>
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

function ColorPicker({ label, value, onChange, placeholder, testId }: { 
  label: string; 
  value: string | null | undefined; 
  onChange: (v: string | null) => void;
  placeholder?: string;
  testId?: string;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-xs">{label}</Label>
      <div className="flex gap-2">
        <div className="relative">
          <input
            type="color"
            value={value || "#000000"}
            onChange={(e) => onChange(e.target.value)}
            className="w-9 h-9 rounded-md border cursor-pointer bg-transparent"
            data-testid={testId ? `${testId}-picker` : undefined}
          />
        </div>
        <Input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value || null)}
          placeholder={placeholder || "#000000"}
          className="flex-1 font-mono text-xs"
          data-testid={testId ? `${testId}-input` : undefined}
        />
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onChange(null)}
            data-testid={testId ? `${testId}-clear` : undefined}
          >
            ×
          </Button>
        )}
      </div>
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
      style: "classic",
      bgColor: null,
      textColor: null,
      accentColor: null,
      borderColor: null,
      avatarUrl: null,
      avatarBorderColor: null,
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
        style: editingNotification.style || "classic",
        bgColor: editingNotification.bgColor || null,
        textColor: editingNotification.textColor || null,
        accentColor: editingNotification.accentColor || null,
        borderColor: editingNotification.borderColor || null,
        avatarUrl: editingNotification.avatarUrl || null,
        avatarBorderColor: editingNotification.avatarBorderColor || null,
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
        style: "classic",
        bgColor: null,
        textColor: null,
        accentColor: null,
        borderColor: null,
        avatarUrl: null,
        avatarBorderColor: null,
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

  const applyColorPreset = (preset: typeof colorPresets[0]) => {
    form.setValue("bgColor", preset.bg);
    form.setValue("textColor", preset.text);
    form.setValue("accentColor", preset.accent);
    form.setValue("borderColor", preset.border);
  };

  const watchedValues = form.watch();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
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
            Customize your notification style, colors, and content with real-time preview.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto space-y-6 pr-2">
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                  Live Preview
                </h4>
                <LivePreview values={watchedValues} />
              </div>

              <Tabs defaultValue="content" className="w-full">
                <TabsList className="w-full grid grid-cols-4">
                  <TabsTrigger value="content" data-testid="tab-content">Content</TabsTrigger>
                  <TabsTrigger value="style" data-testid="tab-style">Style</TabsTrigger>
                  <TabsTrigger value="colors" data-testid="tab-colors">Colors</TabsTrigger>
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

                <TabsContent value="style" className="space-y-4 pt-4">
                  <FormField
                    control={form.control}
                    name="style"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Notification Style</FormLabel>
                        <FormDescription>
                          Choose from 16 premium notification styles
                        </FormDescription>
                        <StyleSelector value={field.value} onChange={field.onChange} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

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
                </TabsContent>

                <TabsContent value="colors" className="space-y-4 pt-4">
                  <div>
                    <Label className="text-sm font-medium">Color Presets</Label>
                    <p className="text-xs text-muted-foreground mb-3">Quick apply a color scheme</p>
                    <div className="flex flex-wrap gap-2">
                      {colorPresets.map((preset) => (
                        <Button
                          key={preset.name}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => applyColorPreset(preset)}
                          className="gap-2"
                          data-testid={`button-preset-${preset.name.toLowerCase()}`}
                        >
                          {preset.bg ? (
                            <div 
                              className="w-4 h-4 rounded-full border"
                              style={{ backgroundColor: preset.bg }}
                            />
                          ) : (
                            <div className="w-4 h-4 rounded-full border bg-card" />
                          )}
                          {preset.name}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <ColorPicker
                      label="Background Color"
                      value={watchedValues.bgColor}
                      onChange={(v) => form.setValue("bgColor", v)}
                      placeholder="Default"
                      testId="color-bg"
                    />
                    <ColorPicker
                      label="Text Color"
                      value={watchedValues.textColor}
                      onChange={(v) => form.setValue("textColor", v)}
                      placeholder="Default"
                      testId="color-text"
                    />
                    <ColorPicker
                      label="Accent Color"
                      value={watchedValues.accentColor}
                      onChange={(v) => form.setValue("accentColor", v)}
                      placeholder="Primary"
                      testId="color-accent"
                    />
                    <ColorPicker
                      label="Border Color"
                      value={watchedValues.borderColor}
                      onChange={(v) => form.setValue("borderColor", v)}
                      placeholder="Default"
                      testId="color-border"
                    />
                  </div>

                  <Card className="border-dashed">
                    <CardContent className="p-4 space-y-4">
                      <div className="flex items-center gap-2">
                        <Image className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-sm">Custom Avatar</span>
                      </div>
                      <FormField
                        control={form.control}
                        name="avatarUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs">Avatar Image URL</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://example.com/avatar.jpg"
                                value={field.value || ""}
                                onChange={(e) => field.onChange(e.target.value || null)}
                                data-testid="input-avatar-url"
                              />
                            </FormControl>
                            <FormDescription className="text-[11px]">
                              Use a custom profile picture or brand logo
                            </FormDescription>
                          </FormItem>
                        )}
                      />
                      <ColorPicker
                        label="Avatar Border Color"
                        value={watchedValues.avatarBorderColor}
                        onChange={(v) => form.setValue("avatarBorderColor", v)}
                        placeholder="Accent color"
                        testId="color-avatar-border"
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="settings" className="space-y-4 pt-4">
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
            </div>

            <div className="flex justify-end gap-3 pt-4 mt-4 border-t">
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
