import { 
  users, notifications, integrations,
  type User, type InsertUser, 
  type Notification, type InsertNotification,
  type Integration, type InsertIntegration,
  type AnalyticsSummary, type DailyAnalytics 
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, count } from "drizzle-orm";

function normalizeNotification(n: any): Notification {
  return {
    ...n,
    views: Number(n.views),
    clicks: Number(n.clicks),
    displayDuration: Number(n.displayDuration),
    delayBetween: Number(n.delayBetween),
  };
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getNotifications(): Promise<Notification[]>;
  getNotification(id: string): Promise<Notification | undefined>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  updateNotification(id: string, data: Partial<InsertNotification>): Promise<Notification | undefined>;
  deleteNotification(id: string): Promise<boolean>;
  
  getIntegrations(): Promise<Integration[]>;
  getIntegration(id: string): Promise<Integration | undefined>;
  createIntegration(integration: InsertIntegration): Promise<Integration>;
  deleteIntegration(id: string): Promise<boolean>;
  
  getAnalyticsSummary(): Promise<AnalyticsSummary>;
  getDailyAnalytics(range: string): Promise<DailyAnalytics[]>;
  
  seedDataIfEmpty(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getNotifications(): Promise<Notification[]> {
    const result = await db.select().from(notifications).orderBy(desc(notifications.createdAt));
    return result.map(normalizeNotification);
  }

  async getNotification(id: string): Promise<Notification | undefined> {
    const [notification] = await db.select().from(notifications).where(eq(notifications.id, id));
    return notification ? normalizeNotification(notification) : undefined;
  }

  async createNotification(data: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(notifications).values(data).returning();
    return normalizeNotification(notification);
  }

  async updateNotification(id: string, data: Partial<InsertNotification>): Promise<Notification | undefined> {
    const [notification] = await db
      .update(notifications)
      .set(data)
      .where(eq(notifications.id, id))
      .returning();
    return notification ? normalizeNotification(notification) : undefined;
  }

  async deleteNotification(id: string): Promise<boolean> {
    const result = await db.delete(notifications).where(eq(notifications.id, id)).returning();
    return result.length > 0;
  }

  async getIntegrations(): Promise<Integration[]> {
    return db.select().from(integrations).orderBy(desc(integrations.createdAt));
  }

  async getIntegration(id: string): Promise<Integration | undefined> {
    const [integration] = await db.select().from(integrations).where(eq(integrations.id, id));
    return integration || undefined;
  }

  async createIntegration(data: InsertIntegration): Promise<Integration> {
    const [integration] = await db.insert(integrations).values(data).returning();
    return integration;
  }

  async deleteIntegration(id: string): Promise<boolean> {
    const result = await db.delete(integrations).where(eq(integrations.id, id)).returning();
    return result.length > 0;
  }

  async getAnalyticsSummary(): Promise<AnalyticsSummary> {
    const allNotifications = await this.getNotifications();
    const allIntegrations = await this.getIntegrations();

    const totalViews = allNotifications.reduce((sum, n) => sum + n.views, 0);
    const totalClicks = allNotifications.reduce((sum, n) => sum + n.clicks, 0);
    const clickThroughRate = totalViews > 0 ? (totalClicks / totalViews) * 100 : 0;
    const activeNotifications = allNotifications.filter((n) => n.enabled).length;
    const integrationsConnected = allIntegrations.filter((i) => i.enabled).length;

    return {
      totalViews,
      totalClicks,
      clickThroughRate,
      activeNotifications,
      integrationsConnected,
    };
  }

  async getDailyAnalytics(range: string): Promise<DailyAnalytics[]> {
    const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
    const data: DailyAnalytics[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const views = Math.floor(Math.random() * 2000) + 500;
      const clicks = Math.floor(views * (Math.random() * 0.1 + 0.05));

      data.push({
        date: date.toISOString().split("T")[0],
        views,
        clicks,
      });
    }

    return data;
  }

  async seedDataIfEmpty(): Promise<void> {
    const [countResult] = await db.select({ count: count() }).from(notifications);
    if (countResult.count > 0) return;

    const sampleNotifications = [
      {
        name: "Sales Alert - Pro Plan",
        type: "sale",
        title: "New Purchase",
        message: "{{name}} from {{location}} just purchased {{product}}",
        enabled: true,
        position: "bottom-left",
        displayDuration: 5,
        delayBetween: 10,
        showOnMobile: true,
        views: 12450,
        clicks: 892,
      },
      {
        name: "New User Sign-up",
        type: "signup",
        title: "Welcome!",
        message: "{{name}} just joined from {{location}}",
        enabled: true,
        position: "bottom-right",
        displayDuration: 4,
        delayBetween: 15,
        showOnMobile: true,
        views: 8320,
        clicks: 456,
      },
      {
        name: "5-Star Reviews",
        type: "review",
        title: "New Review",
        message: '"{{review}}" - {{name}}',
        enabled: false,
        position: "bottom-left",
        displayDuration: 6,
        delayBetween: 20,
        showOnMobile: false,
        views: 3200,
        clicks: 187,
      },
    ];

    await db.insert(notifications).values(sampleNotifications);

    const [integrationCount] = await db.select({ count: count() }).from(integrations);
    if (integrationCount.count === 0) {
      await db.insert(integrations).values({
        name: "Stripe",
        type: "stripe",
      });
    }
  }
}

export const storage = new DatabaseStorage();
