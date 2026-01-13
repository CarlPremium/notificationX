import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNotificationSchema, insertIntegrationSchema, insertWebhookEventSchema } from "@shared/schema";
import { z } from "zod";
import * as fs from "fs";
import * as path from "path";

const stripeWebhookSchema = z.object({
  project_id: z.string().optional(),
  type: z.string(),
  data: z.object({
    object: z.object({
      customer_email: z.string().optional(),
      customer_name: z.string().optional(),
      amount: z.number().optional(),
      amount_total: z.number().optional(),
      currency: z.string().optional(),
      metadata: z.record(z.string()).optional(),
    }).passthrough(),
  }),
});

const genericWebhookSchema = z.object({
  project_id: z.string().min(1, "project_id is required"),
  event_type: z.string(),
  customer_name: z.string().optional(),
  customer_email: z.string().optional(),
  customer_location: z.string().optional(),
  product_name: z.string().optional(),
  amount: z.string().optional(),
  currency: z.string().optional(),
  rating: z.number().optional(),
  review_text: z.string().optional(),
  title: z.string().optional(),
  message: z.string().optional(),
  icon: z.string().optional(),
  icon_border: z.string().optional(),
  icon_bg: z.string().optional(),
  metadata: z.record(z.any()).optional(),
});

const shopifyWebhookSchema = z.object({
  project_id: z.string().optional(),
  id: z.number().optional(),
  email: z.string().optional(),
  total_price: z.string().optional(),
  currency: z.string().optional(),
  customer: z.object({
    first_name: z.string().optional(),
    last_name: z.string().optional(),
    email: z.string().optional(),
  }).optional(),
  shipping_address: z.object({
    city: z.string().optional(),
    country: z.string().optional(),
  }).optional(),
  line_items: z.array(z.object({
    title: z.string().optional(),
    price: z.string().optional(),
    quantity: z.number().optional(),
  })).optional(),
}).passthrough();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  await storage.seedDataIfEmpty();

  app.get("/widget.js", (req, res) => {
    res.setHeader("Content-Type", "application/javascript");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "public, max-age=3600");
    
    const widgetPath = path.join(process.cwd(), "public", "widget.js");
    
    if (fs.existsSync(widgetPath)) {
      const widgetCode = fs.readFileSync(widgetPath, "utf-8");
      res.send(widgetCode);
    } else {
      res.status(404).send("// Widget not found");
    }
  });
  
  app.get("/api/notifications", async (req, res) => {
    try {
      const notifications = await storage.getNotifications();
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.get("/api/notifications/:id", async (req, res) => {
    try {
      const notification = await storage.getNotification(req.params.id);
      if (!notification) {
        return res.status(404).json({ error: "Notification not found" });
      }
      res.json(notification);
    } catch (error) {
      console.error("Error fetching notification:", error);
      res.status(500).json({ error: "Failed to fetch notification" });
    }
  });

  app.post("/api/notifications", async (req, res) => {
    try {
      const parseResult = insertNotificationSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid request body", 
          details: parseResult.error.flatten() 
        });
      }

      const notification = await storage.createNotification(parseResult.data);
      res.status(201).json(notification);
    } catch (error) {
      console.error("Error creating notification:", error);
      res.status(500).json({ error: "Failed to create notification" });
    }
  });

  const updateNotificationSchema = insertNotificationSchema.partial();

  app.patch("/api/notifications/:id", async (req, res) => {
    try {
      const parseResult = updateNotificationSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid request body", 
          details: parseResult.error.flatten() 
        });
      }

      const notification = await storage.updateNotification(req.params.id, parseResult.data);
      if (!notification) {
        return res.status(404).json({ error: "Notification not found" });
      }
      res.json(notification);
    } catch (error) {
      console.error("Error updating notification:", error);
      res.status(500).json({ error: "Failed to update notification" });
    }
  });

  app.delete("/api/notifications/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteNotification(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Notification not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting notification:", error);
      res.status(500).json({ error: "Failed to delete notification" });
    }
  });

  app.get("/api/integrations", async (req, res) => {
    try {
      const integrations = await storage.getIntegrations();
      res.json(integrations);
    } catch (error) {
      console.error("Error fetching integrations:", error);
      res.status(500).json({ error: "Failed to fetch integrations" });
    }
  });

  app.post("/api/integrations", async (req, res) => {
    try {
      const parseResult = insertIntegrationSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid request body", 
          details: parseResult.error.flatten() 
        });
      }

      const integration = await storage.createIntegration(parseResult.data);
      res.status(201).json(integration);
    } catch (error) {
      console.error("Error creating integration:", error);
      res.status(500).json({ error: "Failed to create integration" });
    }
  });

  app.delete("/api/integrations/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteIntegration(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Integration not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting integration:", error);
      res.status(500).json({ error: "Failed to delete integration" });
    }
  });

  app.get("/api/analytics/summary", async (req, res) => {
    try {
      const summary = await storage.getAnalyticsSummary();
      res.json(summary);
    } catch (error) {
      console.error("Error fetching analytics summary:", error);
      res.status(500).json({ error: "Failed to fetch analytics summary" });
    }
  });

  app.get("/api/analytics/daily", async (req, res) => {
    try {
      const range = (req.query.range as string) || "7d";
      const data = await storage.getDailyAnalytics(range);
      res.json(data);
    } catch (error) {
      console.error("Error fetching daily analytics:", error);
      res.status(500).json({ error: "Failed to fetch daily analytics" });
    }
  });

  app.post("/api/webhooks/stripe", async (req, res) => {
    try {
      const parseResult = stripeWebhookSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid webhook payload" });
      }

      const { project_id, type, data } = parseResult.data;
      const obj = data.object;
      
      const projectId = project_id || obj.metadata?.project_id || "px_demo_123abc";

      let eventType = "purchase";
      if (type.includes("subscription")) eventType = "subscription";
      if (type.includes("customer.created")) eventType = "signup";

      const event = await storage.createWebhookEvent({
        projectId,
        source: "stripe",
        eventType,
        customerName: obj.customer_name || obj.metadata?.customer_name,
        customerEmail: obj.customer_email || obj.metadata?.email,
        customerLocation: obj.metadata?.location,
        productName: obj.metadata?.product_name,
        amount: obj.amount_total ? (obj.amount_total / 100).toFixed(2) : obj.amount ? (obj.amount / 100).toFixed(2) : undefined,
        currency: obj.currency?.toUpperCase(),
        metadata: JSON.stringify(obj.metadata),
      });

      res.json({ success: true, eventId: event.id });
    } catch (error) {
      console.error("Error processing Stripe webhook:", error);
      res.status(500).json({ error: "Failed to process webhook" });
    }
  });

  app.post("/api/webhooks/shopify", async (req, res) => {
    try {
      const parseResult = shopifyWebhookSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid webhook payload",
          details: parseResult.error.flatten()
        });
      }

      const body = parseResult.data;
      const projectId = body.project_id || "px_demo_123abc";
      
      const event = await storage.createWebhookEvent({
        projectId,
        source: "shopify",
        eventType: "purchase",
        customerName: body.customer?.first_name ? `${body.customer.first_name} ${body.customer.last_name || ""}`.trim() : undefined,
        customerEmail: body.customer?.email || body.email,
        customerLocation: body.shipping_address?.city ? `${body.shipping_address.city}, ${body.shipping_address.country}` : undefined,
        productName: body.line_items?.[0]?.title,
        amount: body.total_price,
        currency: body.currency,
        metadata: JSON.stringify(body),
      });

      res.json({ success: true, eventId: event.id });
    } catch (error) {
      console.error("Error processing Shopify webhook:", error);
      res.status(500).json({ error: "Failed to process webhook" });
    }
  });

  app.post("/api/webhooks/generic", async (req, res) => {
    try {
      const parseResult = genericWebhookSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid webhook payload",
          details: parseResult.error.flatten()
        });
      }

      const data = parseResult.data;
      const event = await storage.createWebhookEvent({
        projectId: data.project_id,
        source: "custom",
        eventType: data.event_type,
        customerName: data.customer_name,
        customerEmail: data.customer_email,
        customerLocation: data.customer_location,
        productName: data.product_name,
        amount: data.amount,
        currency: data.currency,
        rating: data.rating,
        reviewText: data.review_text,
        title: data.title,
        message: data.message,
        icon: data.icon,
        iconBorder: data.icon_border,
        iconBg: data.icon_bg,
        metadata: data.metadata ? JSON.stringify(data.metadata) : undefined,
      });

      res.json({ success: true, eventId: event.id });
    } catch (error) {
      console.error("Error processing generic webhook:", error);
      res.status(500).json({ error: "Failed to process webhook" });
    }
  });

  app.get("/api/webhooks/events", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const events = await storage.getRecentWebhookEvents(limit);
      res.json(events);
    } catch (error) {
      console.error("Error fetching webhook events:", error);
      res.status(500).json({ error: "Failed to fetch webhook events" });
    }
  });

  app.get("/api/widget/notifications", async (req, res) => {
    try {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
      
      const projectId = req.query.projectId as string;
      
      if (!projectId) {
        return res.status(400).json({ error: "projectId is required" });
      }

      const notifications = await storage.getWidgetNotifications(projectId);
      res.json({ 
        projectId,
        notifications,
        count: notifications.length 
      });
    } catch (error) {
      console.error("Error fetching widget notifications:", error);
      res.status(500).json({ error: "Failed to fetch widget notifications" });
    }
  });

  app.post("/api/widget/track", async (req, res) => {
    try {
      res.setHeader("Access-Control-Allow-Origin", "*");
      const { notificationId, action } = req.body;
      res.json({ success: true });
    } catch (error) {
      console.error("Error tracking widget action:", error);
      res.status(500).json({ error: "Failed to track action" });
    }
  });

  return httpServer;
}
