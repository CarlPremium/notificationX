import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  icon: text("icon"),
  style: text("style").notNull().default("classic"),
  bgColor: text("bg_color"),
  textColor: text("text_color"),
  accentColor: text("accent_color"),
  borderColor: text("border_color"),
  avatarUrl: text("avatar_url"),
  avatarBorderColor: text("avatar_border_color"),
  enabled: boolean("enabled").notNull().default(true),
  position: text("position").notNull().default("bottom-left"),
  displayDuration: integer("display_duration").notNull().default(5),
  delayBetween: integer("delay_between").notNull().default(10),
  showOnMobile: boolean("show_on_mobile").notNull().default(true),
  views: integer("views").notNull().default(0),
  clicks: integer("clicks").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  views: true,
  clicks: true,
  createdAt: true,
});

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;

export const integrations = pgTable("integrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  enabled: boolean("enabled").notNull().default(true),
  apiKey: text("api_key"),
  webhookUrl: text("webhook_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertIntegrationSchema = createInsertSchema(integrations).omit({
  id: true,
  enabled: true,
  createdAt: true,
});

export type InsertIntegration = z.infer<typeof insertIntegrationSchema>;
export type Integration = typeof integrations.$inferSelect;

export type NotificationType = "sale" | "signup" | "review" | "custom" | "visitor";
export type NotificationPosition = "bottom-left" | "bottom-right" | "top-left" | "top-right";
export type NotificationStyle = "classic" | "minimal" | "gradient" | "glass" | "dark" | "accent" | "icon-badge" | "promo" | "stats" | "map" | "enrollment" | "flash-sale" | "custom-avatar" | "brand-icon" | "apple-glass" | "verified";

export const notificationStyleLabels: Record<NotificationStyle, string> = {
  classic: "Classic",
  minimal: "Minimal",
  gradient: "Gradient Border",
  glass: "Glass",
  dark: "Dark Mode",
  accent: "Accent Border",
  "icon-badge": "Icon Badge",
  promo: "Promotional",
  stats: "Stats Counter",
  map: "Map Preview",
  enrollment: "Enrollment",
  "flash-sale": "Flash Sale",
  "custom-avatar": "Custom Avatar",
  "brand-icon": "Brand Icon",
  "apple-glass": "Apple Glass",
  verified: "Verified Badge",
};

export interface AnalyticsSummary {
  totalViews: number;
  totalClicks: number;
  clickThroughRate: number;
  activeNotifications: number;
  integrationsConnected: number;
}

export interface DailyAnalytics {
  date: string;
  views: number;
  clicks: number;
}

export const notificationTypeLabels: Record<NotificationType, string> = {
  sale: "Sales Alert",
  signup: "Sign-up Notification",
  review: "Review Alert",
  custom: "Custom Notification",
  visitor: "Live Visitor Count",
};

export const positionLabels: Record<NotificationPosition, string> = {
  "bottom-left": "Bottom Left",
  "bottom-right": "Bottom Right",
  "top-left": "Top Left",
  "top-right": "Top Right",
};

export const webhookEvents = pgTable("webhook_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: text("project_id").notNull().default("px_demo_123abc"),
  source: text("source").notNull(),
  eventType: text("event_type").notNull(),
  customerName: text("customer_name"),
  customerEmail: text("customer_email"),
  customerLocation: text("customer_location"),
  productName: text("product_name"),
  amount: text("amount"),
  currency: text("currency"),
  rating: integer("rating"),
  reviewText: text("review_text"),
  title: text("title"),
  message: text("message"),
  icon: text("icon"),
  iconBorder: text("icon_border"),
  iconBg: text("icon_bg"),
  metadata: text("metadata"),
  processed: boolean("processed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertWebhookEventSchema = createInsertSchema(webhookEvents).omit({
  id: true,
  processed: true,
  createdAt: true,
});

export type InsertWebhookEvent = z.infer<typeof insertWebhookEventSchema>;
export type WebhookEvent = typeof webhookEvents.$inferSelect;

export interface WidgetNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  name?: string;
  location?: string;
  product?: string;
  amount?: string;
  rating?: number;
  time: string;
  avatar?: string;
}
