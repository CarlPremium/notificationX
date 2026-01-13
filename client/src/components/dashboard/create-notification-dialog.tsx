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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

interface CreateNotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: FormValues) => void;
  editingNotification?: Notification | null;
  isSubmitting?: boolean;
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
    defaultValues: editingNotification
      ? {
          name: editingNotification.name,
          type: editingNotification.type,
          title: editingNotification.title,
          message: editingNotification.message,
          position: editingNotification.position,
          displayDuration: editingNotification.displayDuration,
          delayBetween: editingNotification.delayBetween,
          showOnMobile: editingNotification.showOnMobile,
          enabled: editingNotification.enabled,
        }
      : {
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

  const handleSubmit = (data: FormValues) => {
    onSubmit(data);
    if (!isEditing) {
      form.reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Notification" : "Create Notification"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update your notification settings."
              : "Create a new social proof notification."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="My Sales Notification"
                      {...field}
                      data-testid="input-notification-name"
                    />
                  </FormControl>
                  <FormDescription>
                    Internal name for this notification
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
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-notification-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {(Object.entries(notificationTypeLabels) as [NotificationType, string][]).map(
                        ([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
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
                      placeholder="New Purchase"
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
                      className="resize-none"
                      {...field}
                      data-testid="textarea-notification-message"
                    />
                  </FormControl>
                  <FormDescription>
                    Use {"{{name}}"}, {"{{location}}"}, {"{{product}}"} as placeholders
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="position"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Position</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-notification-position">
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {(Object.entries(positionLabels) as [NotificationPosition, string][]).map(
                        ([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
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
                    <FormLabel>Display Duration (s)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        max={30}
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        data-testid="input-display-duration"
                      />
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
                    <FormLabel>Delay Between (s)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        max={60}
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        data-testid="input-delay-between"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <FormField
                control={form.control}
                name="showOnMobile"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-3">
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-show-on-mobile"
                      />
                    </FormControl>
                    <FormLabel className="!mt-0">Show on mobile</FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="enabled"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-3">
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-enabled"
                      />
                    </FormControl>
                    <FormLabel className="!mt-0">Enabled</FormLabel>
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-3">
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
                {isSubmitting ? "Saving..." : isEditing ? "Update" : "Create"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
