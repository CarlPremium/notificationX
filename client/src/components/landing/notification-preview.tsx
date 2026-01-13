import { useEffect, useState } from "react";
import { ShoppingCart, UserPlus, Star, Users, MapPin, TrendingUp, Crown, Verified, X, Clock, Zap, Gift, Percent, BookOpen, GraduationCap, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

type NotificationStyle = 
  | "classic" 
  | "minimal" 
  | "gradient-border" 
  | "glass" 
  | "dark" 
  | "accent-left"
  | "icon-badge"
  | "promo"
  | "stats"
  | "map"
  | "enrollment"
  | "flash-sale"
  | "custom-avatar"
  | "brand-icon"
  | "apple-glass";

interface NotificationData {
  id: number;
  type: string;
  style: NotificationStyle;
  title?: string;
  name?: string;
  action?: string;
  product?: string;
  location?: string;
  avatar?: string;
  productImage?: string;
  brandIcon?: string;
  brandIconBg?: string;
  avatarBorder?: string;
  time?: string;
  verified?: boolean;
  rating?: number;
  count?: number;
  countLabel?: string;
  subLabel?: string;
  discount?: string;
  originalPrice?: string;
  promoText?: string;
  ctaText?: string;
  ctaColor?: string;
  remaining?: string;
  accentColor?: string;
  showMap?: boolean;
  poweredBy?: boolean;
}

const notifications: NotificationData[] = [
  {
    id: 1,
    style: "gradient-border",
    type: "enrollment",
    name: "Emily S.",
    action: "just enrolled",
    product: "WordPress Plugin Development",
    time: "11 minutes ago",
    brandIcon: "W",
    verified: true,
    accentColor: "purple",
  },
  {
    id: 2,
    style: "classic",
    type: "enrollment",
    name: "Emily S.",
    action: "just enrolled",
    product: "WordPress Plugin Development",
    time: "1 minute ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: 3,
    style: "accent-left",
    type: "enrollment",
    name: "John D.",
    action: "just Enrolled in",
    product: "MySQL and PHP Fundamentals",
    time: "1 minutes ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    accentColor: "purple",
  },
  {
    id: 4,
    style: "icon-badge",
    type: "enrollment",
    name: "John D.",
    action: "just Enrolled in",
    product: "MySQL and PHP Fundamentals",
    time: "1 minutes ago",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    accentColor: "teal",
  },
  {
    id: 5,
    style: "stats",
    type: "stats",
    count: 1020,
    countLabel: "people enrolled",
    product: "Plugin Development",
    subLabel: "in last 7 days",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
    accentColor: "purple",
    poweredBy: true,
  },
  {
    id: 6,
    style: "flash-sale",
    type: "promo",
    title: "Flash Sale: Limited Time Offer!",
    promoText: "Enjoy flat 50% Off on NotifyX PRO",
    subLabel: "Valid till this week",
    discount: "25%",
    remaining: "2 days remaining",
    ctaText: "Grab Now",
    ctaColor: "emerald",
    verified: true,
  },
  {
    id: 7,
    style: "promo",
    type: "promo",
    title: "Hi There!",
    promoText: "Enjoy flat 50% Off on NotifyX PRO",
    subLabel: "Valid till this week",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    remaining: "2 days remaining",
    ctaText: "Get It Now",
    ctaColor: "purple",
  },
  {
    id: 8,
    style: "map",
    type: "enrollment",
    name: "John D.",
    location: "Berlin",
    action: "enrolled",
    product: "Plugin Development",
    time: "1 minutes ago",
    showMap: true,
  },
  {
    id: 9,
    style: "minimal",
    type: "active-users",
    count: 40000,
    countLabel: "people are actively using",
    product: "NotifyX",
    poweredBy: true,
    accentColor: "purple",
  },
  {
    id: 10,
    style: "glass",
    type: "sale",
    name: "Sarah M.",
    action: "just purchased",
    product: "Pro Plan",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    time: "just now",
    verified: true,
  },
  {
    id: 11,
    style: "dark",
    type: "review",
    name: "Marcus T.",
    action: "left a 5-star review",
    product: '"Absolutely game-changing for conversions!"',
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    time: "5 minutes ago",
  },
  {
    id: 12,
    style: "gradient-border",
    type: "signup",
    name: "Alex Chen",
    action: "joined the waitlist",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face",
    time: "2 minutes ago",
    verified: true,
    accentColor: "blue",
  },
  {
    id: 13,
    style: "custom-avatar",
    type: "custom",
    title: "Gym Chad",
    promoText: "Still on couch?",
    avatar: "https://images.unsplash.com/photo-1618641986557-1ecd230959aa?w=80&h=80&fit=crop&crop=face",
    avatarBorder: "#fbbf24",
    time: "just now",
  },
  {
    id: 14,
    style: "brand-icon",
    type: "custom",
    title: "Twitter Revenue in May: $0",
    promoText: "Consider a career shift",
    brandIcon: "X",
    brandIconBg: "black",
  },
  {
    id: 15,
    style: "brand-icon",
    type: "custom",
    title: "Balance: -$1,242.00",
    promoText: "Another subscription you forgot to cancel",
    brandIcon: "W",
    brandIconBg: "emerald",
  },
  {
    id: 16,
    style: "apple-glass",
    type: "sale",
    name: "Emma K.",
    action: "just purchased",
    product: "Premium Bundle",
    location: "Tokyo, Japan",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
    time: "moments ago",
    verified: true,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < rating ? "fill-amber-400 text-amber-400" : "text-muted"}`}
        />
      ))}
    </div>
  );
}

function MapPreview() {
  return (
    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900/30 dark:to-green-900/30 relative flex-shrink-0">
      <div className="absolute inset-0 opacity-60">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M0,50 Q25,30 50,50 T100,50" fill="none" stroke="#93c5fd" strokeWidth="2"/>
          <path d="M0,60 Q25,40 50,60 T100,60" fill="none" stroke="#86efac" strokeWidth="2"/>
          <path d="M20,0 L20,100" stroke="#e5e7eb" strokeWidth="0.5"/>
          <path d="M50,0 L50,100" stroke="#e5e7eb" strokeWidth="0.5"/>
          <path d="M80,0 L80,100" stroke="#e5e7eb" strokeWidth="0.5"/>
        </svg>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-lg">
          <MapPin className="w-3 h-3 text-white" />
        </div>
      </div>
    </div>
  );
}

function BrandIcon({ letter, color = "black" }: { letter: string; color?: string }) {
  return (
    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
      color === "black" ? "bg-zinc-900 dark:bg-white" : `bg-${color}-500`
    }`}>
      <span className={`text-2xl font-bold ${color === "black" ? "text-white dark:text-zinc-900" : "text-white"}`}>
        {letter}
      </span>
    </div>
  );
}

function AvatarWithBadge({ 
  src, 
  accentColor = "purple",
  showBadge = true 
}: { 
  src?: string; 
  accentColor?: string;
  showBadge?: boolean;
}) {
  const ringColors: Record<string, string> = {
    purple: "ring-purple-400",
    teal: "ring-teal-400",
    blue: "ring-blue-400",
    emerald: "ring-emerald-400",
    amber: "ring-amber-400",
  };

  const bgColors: Record<string, string> = {
    purple: "bg-purple-100 dark:bg-purple-900/30",
    teal: "bg-teal-100 dark:bg-teal-900/30",
    blue: "bg-blue-100 dark:bg-blue-900/30",
    emerald: "bg-emerald-100 dark:bg-emerald-900/30",
    amber: "bg-amber-100 dark:bg-amber-900/30",
  };

  const iconBgColors: Record<string, string> = {
    purple: "bg-purple-500",
    teal: "bg-teal-500",
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
  };

  return (
    <div className="relative flex-shrink-0">
      {src ? (
        <img
          src={src}
          alt=""
          className={`h-12 w-12 rounded-full object-cover ring-2 ${ringColors[accentColor]} shadow-md`}
        />
      ) : (
        <div className={`h-12 w-12 rounded-full ${bgColors[accentColor]} flex items-center justify-center`}>
          <Users className="h-6 w-6 text-muted-foreground" />
        </div>
      )}
      {showBadge && (
        <div className={`absolute -top-1 -left-1 p-1 rounded-full ${iconBgColors[accentColor]} shadow-lg`}>
          <Bell className="h-2.5 w-2.5 text-white" />
        </div>
      )}
    </div>
  );
}

function NotificationCard({ notification }: { notification: NotificationData }) {
  const accentColors: Record<string, { border: string; bg: string; text: string }> = {
    purple: { border: "border-l-purple-500", bg: "bg-purple-500", text: "text-purple-600 dark:text-purple-400" },
    teal: { border: "border-l-teal-500", bg: "bg-teal-500", text: "text-teal-600 dark:text-teal-400" },
    blue: { border: "border-l-blue-500", bg: "bg-blue-500", text: "text-blue-600 dark:text-blue-400" },
    emerald: { border: "border-l-emerald-500", bg: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
    amber: { border: "border-l-amber-500", bg: "bg-amber-500", text: "text-amber-600 dark:text-amber-400" },
  };

  const accent = accentColors[notification.accentColor || "purple"];

  if (notification.style === "gradient-border") {
    return (
      <div className="relative rounded-xl p-[2px] bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 shadow-xl">
        <div className="bg-card rounded-xl p-4">
          <div className="absolute top-3 right-3">
            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
              <Verified className="w-3 h-3 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            {notification.brandIcon ? (
              <BrandIcon letter={notification.brandIcon} />
            ) : (
              <AvatarWithBadge src={notification.avatar} accentColor={notification.accentColor} />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-semibold">{notification.name}</span>{" "}
                <span className="text-muted-foreground">{notification.action}</span>
              </p>
              <p className="font-semibold text-foreground">{notification.product}</p>
              <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "classic") {
    return (
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-lg">
        <div className="flex items-center gap-3">
          {notification.avatar && (
            <img
              src={notification.avatar}
              alt=""
              className="h-14 w-14 rounded-md object-cover shadow-md"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground">
              <span className="font-semibold">{notification.name}</span>{" "}
              <span className="text-muted-foreground">{notification.action}</span>
            </p>
            <p className="font-semibold text-foreground">{notification.product}</p>
            <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "accent-left") {
    return (
      <div className={`bg-card border-l-4 ${accent.border} rounded-xl p-4 shadow-lg`}>
        <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <AvatarWithBadge src={notification.avatar} accentColor={notification.accentColor} showBadge={false} />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground">
              <span className="font-semibold">{notification.name}</span>{" "}
              <span className="text-muted-foreground">{notification.action}</span>
            </p>
            <p className={`font-semibold ${accent.text}`}>{notification.product}</p>
            <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "icon-badge") {
    return (
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-lg">
        <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <AvatarWithBadge src={notification.avatar} accentColor={notification.accentColor} />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground">
              <span className="font-semibold">{notification.name}</span>
              {notification.location && (
                <span className="text-muted-foreground"> from {notification.location}</span>
              )}
            </p>
            <p className="text-sm text-muted-foreground">
              {notification.action}{" "}
              <span className={`font-semibold ${accent.text}`}>{notification.product}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "stats") {
    return (
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-lg">
        <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
        <div className="absolute -top-2 -left-2">
          <div className={`p-1.5 rounded-full ${accent.bg} shadow-lg`}>
            <Bell className="h-3 w-3 text-white" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <AvatarWithBadge src={notification.avatar} accentColor={notification.accentColor} showBadge={false} />
          <div className="flex-1 min-w-0">
            <p className="text-foreground">
              <span className={`text-xl font-bold ${accent.text}`}>{notification.count?.toLocaleString()}</span>{" "}
              <span className={`font-semibold ${accent.text}`}>{notification.countLabel}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              in <span className="font-medium text-foreground">{notification.product}</span> {notification.subLabel}
            </p>
            {notification.poweredBy && (
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <Bell className="w-3 h-3" /> by NotifyX
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "flash-sale") {
    return (
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-4 shadow-lg">
        {notification.verified && (
          <div className="absolute top-3 right-12">
            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
              <Verified className="w-3 h-3 text-white" />
            </div>
          </div>
        )}
        <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-3 text-center shadow-lg">
              <span className="text-[10px] font-bold text-white bg-emerald-500 px-1.5 py-0.5 rounded absolute -top-2 left-1/2 -translate-x-1/2">
                {notification.ctaText}
              </span>
              <p className="text-2xl font-bold text-white mt-1">{notification.discount}</p>
              <p className="text-xs text-white/80">OFF</p>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-foreground">{notification.title}</p>
            <p className="text-sm text-purple-600 dark:text-purple-400">{notification.promoText}</p>
            <p className="text-xs text-muted-foreground">{notification.subLabel}</p>
            <div className="flex items-center gap-2 mt-2">
              <Clock className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{notification.remaining}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "promo") {
    return (
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-lg">
        <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          {notification.avatar && (
            <img
              src={notification.avatar}
              alt=""
              className="h-12 w-12 rounded-full object-cover ring-2 ring-purple-400 shadow-md"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className="font-bold text-foreground">{notification.title}</p>
            <p className="text-sm text-purple-600 dark:text-purple-400">{notification.promoText}</p>
            <p className="text-xs text-muted-foreground">{notification.subLabel}</p>
          </div>
          <Button 
            size="sm" 
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs"
          >
            {notification.ctaText}
          </Button>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <Clock className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{notification.remaining}</span>
        </div>
      </div>
    );
  }

  if (notification.style === "map") {
    return (
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <MapPreview />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground">
              <span className="font-semibold">{notification.name}</span>
              {notification.location && (
                <span className="text-muted-foreground"> from {notification.location}</span>
              )}
              {" "}{notification.action}
            </p>
            <p className="font-semibold text-primary">{notification.product}</p>
            <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "minimal") {
    return (
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-lg">
        <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${accent.bg} shadow-lg`}>
            <Bell className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-foreground">
              <span className="font-bold">{notification.count ? `${Math.floor(notification.count / 1000)}K+` : ""}</span>{" "}
              {notification.countLabel}
            </p>
            <p className={`text-sm ${accent.text}`}>{notification.product}</p>
            {notification.poweredBy && (
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Bell className="w-3 h-3" /> by NotifyX
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "glass") {
    return (
      <div className="relative overflow-hidden rounded-xl p-4 shadow-2xl bg-card/80 backdrop-blur-xl border border-white/20 dark:border-white/10">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-medium">LIVE</span>
          </div>
        </div>
        <div className="relative flex items-start gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={notification.avatar}
              alt=""
              className="h-12 w-12 rounded-full object-cover ring-2 ring-background shadow-lg"
            />
            {notification.verified && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center shadow">
                <Verified className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <p className="font-semibold text-foreground">
              {notification.name}{" "}
              <span className="font-normal text-muted-foreground">{notification.action}</span>
            </p>
            <p className="text-sm">
              <span className="font-semibold text-primary">{notification.product}</span>
            </p>
            {notification.location && (
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{notification.location}</span>
                <span className="text-xs text-muted-foreground/60">· {notification.time}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "dark") {
    return (
      <div className="bg-zinc-900 text-white border border-zinc-800 rounded-xl p-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={notification.avatar}
              alt=""
              className="h-12 w-12 rounded-full object-cover ring-2 ring-zinc-700 shadow-lg"
            />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <p className="font-semibold text-white">
              {notification.name}{" "}
              <span className="font-normal text-zinc-400">{notification.action}</span>
            </p>
            {notification.rating && <StarRating rating={notification.rating} />}
            <p className="text-sm italic text-zinc-300">{notification.product}</p>
            <p className="text-xs text-zinc-500">{notification.time}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "custom-avatar") {
    return (
      <div className="bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/30 rounded-xl p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div 
            className="relative flex-shrink-0 rounded-full p-0.5"
            style={{ backgroundColor: notification.avatarBorder || "#fbbf24" }}
          >
            <img
              src={notification.avatar}
              alt=""
              className="h-11 w-11 rounded-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-foreground">{notification.title}</p>
            <p className="text-sm text-muted-foreground">{notification.promoText}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "brand-icon") {
    const bgColorMap: Record<string, string> = {
      black: "bg-zinc-900 dark:bg-white",
      emerald: "bg-emerald-400",
      blue: "bg-blue-500",
      purple: "bg-purple-500",
    };
    const textColorMap: Record<string, string> = {
      black: "text-white dark:text-zinc-900",
      emerald: "text-white",
      blue: "text-white",
      purple: "text-white",
    };
    const borderMap: Record<string, string> = {
      emerald: "border-emerald-200 dark:border-emerald-800/30",
      black: "border-zinc-200 dark:border-zinc-700",
      blue: "border-blue-200 dark:border-blue-800/30",
      purple: "border-purple-200 dark:border-purple-800/30",
    };
    const bgMap: Record<string, string> = {
      emerald: "bg-emerald-50/80 dark:bg-emerald-950/20",
      black: "bg-zinc-50/80 dark:bg-zinc-900/30",
      blue: "bg-blue-50/80 dark:bg-blue-950/20",
      purple: "bg-purple-50/80 dark:bg-purple-950/20",
    };
    const iconBg = notification.brandIconBg || "black";
    
    return (
      <div className={`${bgMap[iconBg]} border ${borderMap[iconBg]} rounded-xl p-4 shadow-lg`}>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${bgColorMap[iconBg]}`}>
            <span className={`text-xl font-bold ${textColorMap[iconBg]}`}>
              {notification.brandIcon}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-foreground">{notification.title}</p>
            <p className="text-sm text-muted-foreground">{notification.promoText}</p>
          </div>
        </div>
      </div>
    );
  }

  if (notification.style === "apple-glass") {
    return (
      <div className="relative overflow-hidden rounded-2xl p-4 shadow-2xl backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 border border-white/40 dark:border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-transparent dark:from-white/5 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/20" />
        <div className="relative flex items-start gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={notification.avatar}
              alt=""
              className="h-11 w-11 rounded-full object-cover shadow-lg ring-1 ring-white/30"
            />
            {notification.verified && (
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center shadow ring-2 ring-white/50 dark:ring-zinc-900/50">
                <Verified className="w-2.5 h-2.5 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 space-y-0.5">
            <p className="font-semibold text-zinc-900 dark:text-white">
              {notification.name}{" "}
              <span className="font-normal text-zinc-500 dark:text-zinc-400">{notification.action}</span>
            </p>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{notification.product}</p>
            {notification.location && (
              <div className="flex items-center gap-1 pt-0.5">
                <MapPin className="h-3 w-3 text-zinc-400 dark:text-zinc-500" />
                <span className="text-xs text-zinc-500 dark:text-zinc-400">{notification.location}</span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">· {notification.time}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export function NotificationPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % notifications.length);
        setIsVisible(true);
      }, 350);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const notification = notifications[currentIndex];

  const styleLabels: Record<NotificationStyle, string> = {
    "classic": "Classic",
    "minimal": "Minimal",
    "gradient-border": "Gradient Border",
    "glass": "Glassmorphism",
    "dark": "Dark Mode",
    "accent-left": "Accent Border",
    "icon-badge": "Icon Badge",
    "promo": "Promo CTA",
    "stats": "Stats Counter",
    "map": "Map Preview",
    "enrollment": "Enrollment",
    "flash-sale": "Flash Sale",
    "custom-avatar": "Custom Avatar",
    "brand-icon": "Brand Icon",
    "apple-glass": "Apple Glass",
  };

  return (
    <div className="relative w-full max-w-sm">
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ 
              duration: 0.35, 
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <NotificationCard notification={notification} />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="flex justify-center items-center gap-1.5 mt-6 flex-wrap max-w-xs mx-auto">
        {notifications.map((n, index) => (
          <button
            key={n.id}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsVisible(true);
              }, 200);
            }}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? "w-6 h-2 bg-primary"
                : "w-2 h-2 bg-muted hover:bg-muted-foreground/50"
            }`}
            aria-label={`View notification ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <span className="text-xs text-muted-foreground">
          Theme: <span className="font-semibold text-primary">{styleLabels[notification.style]}</span>
        </span>
        <span className="text-xs text-muted-foreground ml-2">
          ({currentIndex + 1}/{notifications.length})
        </span>
      </div>
    </div>
  );
}
