import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Save, Copy, Check, RefreshCw } from "lucide-react";

const settingsSchema = z.object({
  projectName: z.string().min(1).max(100),
  defaultPosition: z.enum(["bottom-left", "bottom-right", "top-left", "top-right"]),
  defaultDuration: z.number().min(1).max(30),
  defaultDelay: z.number().min(1).max(60),
  showOnMobile: z.boolean(),
  removeWatermark: z.boolean(),
  gdprCompliance: z.boolean(),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const [copiedApiKey, setCopiedApiKey] = useState(false);
  const { toast } = useToast();

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      projectName: "My Project",
      defaultPosition: "bottom-left",
      defaultDuration: 5,
      defaultDelay: 10,
      showOnMobile: true,
      removeWatermark: false,
      gdprCompliance: true,
    },
  });

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText("nx_live_abc123xyz789");
    setCopiedApiKey(true);
    toast({
      title: "API Key copied",
      description: "Your API key has been copied to clipboard.",
    });
    setTimeout(() => setCopiedApiKey(false), 2000);
  };

  const onSubmit = (data: SettingsFormValues) => {
    toast({
      title: "Settings saved",
      description: "Your settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="font-bold text-2xl md:text-3xl">Settings</h1>
        <p className="text-muted-foreground">
          Manage your project settings and preferences
        </p>
      </div>

      <Card className="border-card-border">
        <CardHeader>
          <h3 className="font-semibold text-lg">API Credentials</h3>
          <CardDescription>
            Use these credentials to integrate NotifyX with your backend
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Project ID</label>
            <div className="p-3 bg-muted/30 rounded-md border border-border flex items-center justify-between gap-4">
              <code className="text-sm font-mono">px_demo_123abc</code>
              <Badge variant="secondary">Demo</Badge>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">API Key</label>
            <div className="p-3 bg-muted/30 rounded-md border border-border flex items-center justify-between gap-4">
              <code className="text-sm font-mono">nx_live_abc123xyz789</code>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyApiKey}
                  data-testid="button-copy-api-key"
                >
                  {copiedApiKey ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
                <Button variant="ghost" size="sm" data-testid="button-regenerate-key">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Keep this key secret. Never expose it in client-side code.
            </p>
          </div>
        </CardContent>
      </Card>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="border-card-border">
            <CardHeader>
              <h3 className="font-semibold text-lg">General Settings</h3>
              <CardDescription>Configure your project defaults</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="projectName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-project-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              <div className="grid sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="defaultPosition"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Default Position</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-default-position">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="bottom-left">Bottom Left</SelectItem>
                          <SelectItem value="bottom-right">Bottom Right</SelectItem>
                          <SelectItem value="top-left">Top Left</SelectItem>
                          <SelectItem value="top-right">Top Right</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Default position for new notifications
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="defaultDuration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display Duration (seconds)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          max={30}
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          data-testid="input-default-duration"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="defaultDelay"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delay Between (seconds)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          max={60}
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          data-testid="input-default-delay"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardHeader>
              <h3 className="font-semibold text-lg">Display Options</h3>
              <CardDescription>Control how notifications appear</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="showOnMobile"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <FormLabel>Show on Mobile</FormLabel>
                      <FormDescription>
                        Display notifications on mobile devices
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-show-mobile"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <Separator />

              <FormField
                control={form.control}
                name="removeWatermark"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <FormLabel>Remove Branding</FormLabel>
                        <Badge variant="secondary" className="text-xs">
                          Pro
                        </Badge>
                      </div>
                      <FormDescription>
                        Remove "Powered by NotifyX" from notifications
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-remove-watermark"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <Separator />

              <FormField
                control={form.control}
                name="gdprCompliance"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <FormLabel>GDPR Compliance Mode</FormLabel>
                      <FormDescription>
                        Hide location data to comply with GDPR regulations
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-gdpr"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" data-testid="button-save-settings">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
