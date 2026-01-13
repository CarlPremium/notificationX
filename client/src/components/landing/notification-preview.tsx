import { useEffect, useState } from "react";
import { ShoppingCart, UserPlus, Star, Users, MapPin, CheckCircle2, TrendingUp, Heart, Zap, Crown, Verified } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type NotificationStyle = "classic" | "minimal" | "gradient" | "glass" | "dark" | "accent";

interface NotificationData {
  id: number;
  type: "sale" | "signup" | "review" | "visitor" | "trending" | "premium";
  style: NotificationStyle;
  title: string;
  message: string;
  subtext: string;
  location?: string;
  avatar: string;
  verified?: boolean;
  rating?: number;
  count?: number;
  product?: string;
  price?: string;
}

const notifications: NotificationData[] = [
  {
    id: 1,
    type: "sale",
    style: "gradient",
    title: "New Purchase",
    message: "Sarah M.",
    subtext: "just purchased",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    product: "Pro Plan",
    price: "$99",
    verified: true,
  },
  {
    id: 2,
    type: "signup",
    style: "glass",
    title: "New Member",
    message: "Michael Chen",
    subtext: "joined the community",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    verified: true,
  },
  {
    id: 3,
    type: "review",
    style: "accent",
    title: "5-Star Review",
    message: "Emma Wilson",
    subtext: '"Best tool for our startup!"',
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    verified: true,
  },
  {
    id: 4,
    type: "visitor",
    style: "dark",
    title: "Live Activity",
    message: "Hot right now",
    subtext: "people viewing this page",
    count: 147,
    avatar: "",
  },
  {
    id: 5,
    type: "trending",
    style: "minimal",
    title: "Trending",
    message: "Enterprise Plan",
    subtext: "12 purchases in last hour",
    avatar: "",
  },
  {
    id: 6,
    type: "premium",
    style: "classic",
    title: "VIP Purchase",
    message: "David Park",
    subtext: "upgraded to",
    location: "Seoul, Korea",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    product: "Enterprise",
    price: "$299/mo",
    verified: true,
  },
];

const typeIcons = {
  sale: ShoppingCart,
  signup: UserPlus,
  review: Star,
  visitor: Users,
  trending: TrendingUp,
  premium: Crown,
};

const typeIconBg = {
  sale: "bg-gradient-to-br from-emerald-400 to-emerald-600",
  signup: "bg-gradient-to-br from-blue-400 to-blue-600",
  review: "bg-gradient-to-br from-amber-400 to-orange-500",
  visitor: "bg-gradient-to-br from-purple-400 to-purple-600",
  trending: "bg-gradient-to-br from-rose-400 to-pink-600",
  premium: "bg-gradient-to-br from-yellow-400 to-amber-500",
};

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

function NotificationCard({ notification }: { notification: NotificationData }) {
  const Icon = typeIcons[notification.type];

  const baseStyles = "relative overflow-hidden rounded-xl p-4 shadow-2xl";
  
  const styleVariants: Record<NotificationStyle, string> = {
    classic: "bg-card border border-card-border",
    minimal: "bg-background border border-border",
    gradient: "bg-gradient-to-r from-card via-card to-primary/5 border border-primary/20",
    glass: "bg-card/80 backdrop-blur-xl border border-white/20 dark:border-white/10",
    dark: "bg-zinc-900 text-white border border-zinc-800",
    accent: "bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20",
  };

  const isDark = notification.style === "dark";

  return (
    <div className={`${baseStyles} ${styleVariants[notification.style]}`}>
      {notification.style === "gradient" && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
      )}
      {notification.style === "accent" && (
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      )}
      
      <div className="relative flex items-start gap-3">
        {notification.avatar ? (
          <div className="relative flex-shrink-0">
            <img
              src={notification.avatar}
              alt=""
              className="h-12 w-12 rounded-full object-cover ring-2 ring-background shadow-lg"
            />
            <div className={`absolute -bottom-1 -right-1 p-1 rounded-full ${typeIconBg[notification.type]} shadow-lg`}>
              <Icon className="h-2.5 w-2.5 text-white" />
            </div>
          </div>
        ) : (
          <div className={`flex-shrink-0 p-3 rounded-xl ${typeIconBg[notification.type]} shadow-lg`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        )}
        
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? "text-zinc-400" : "text-muted-foreground"}`}>
              {notification.title}
            </span>
            {notification.verified && (
              <Verified className="h-3.5 w-3.5 text-blue-500 fill-blue-500" />
            )}
          </div>
          
          <div className={`font-semibold ${isDark ? "text-white" : "text-foreground"}`}>
            {notification.count ? (
              <span className="flex items-center gap-2">
                <span className="text-2xl font-bold">{notification.count}</span>
                <span className="text-sm font-normal">{notification.subtext}</span>
              </span>
            ) : (
              <>
                <span>{notification.message}</span>
                {notification.product && (
                  <span className={`${isDark ? "text-zinc-300" : "text-muted-foreground"} font-normal`}>
                    {" "}{notification.subtext}{" "}
                    <span className="font-semibold text-primary">{notification.product}</span>
                    {notification.price && (
                      <span className="ml-1 text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
                        {notification.price}
                      </span>
                    )}
                  </span>
                )}
              </>
            )}
          </div>
          
          {notification.rating && <StarRating rating={notification.rating} />}
          
          {notification.type === "review" && notification.subtext && !notification.product && (
            <p className={`text-sm italic ${isDark ? "text-zinc-300" : "text-muted-foreground"}`}>
              {notification.subtext}
            </p>
          )}
          
          {notification.type === "trending" && (
            <div className="flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              <span className={`text-xs ${isDark ? "text-zinc-400" : "text-muted-foreground"}`}>
                {notification.subtext}
              </span>
            </div>
          )}
          
          {notification.location && (
            <div className="flex items-center gap-1 pt-1">
              <MapPin className={`h-3 w-3 ${isDark ? "text-zinc-500" : "text-muted-foreground"}`} />
              <span className={`text-xs ${isDark ? "text-zinc-500" : "text-muted-foreground"}`}>
                {notification.location}
              </span>
              <span className={`text-xs ${isDark ? "text-zinc-600" : "text-muted-foreground/60"}`}>
                · just now
              </span>
            </div>
          )}
        </div>
      </div>
      
      {notification.style !== "minimal" && (
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-medium">LIVE</span>
          </div>
        </div>
      )}
    </div>
  );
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
      }, 400);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const notification = notifications[currentIndex];

  return (
    <div className="relative w-full max-w-sm">
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 30, scale: 0.9, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.95, rotateX: 10 }}
            transition={{ 
              duration: 0.4, 
              ease: [0.23, 1, 0.32, 1],
              opacity: { duration: 0.3 }
            }}
            style={{ perspective: 1000 }}
          >
            <NotificationCard notification={notification} />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="flex justify-center items-center gap-2 mt-6">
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
                ? "w-8 h-2 bg-primary"
                : "w-2 h-2 bg-muted hover:bg-muted-foreground/50"
            }`}
            aria-label={`View notification ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <span className="text-xs text-muted-foreground">
          Style: <span className="font-medium capitalize text-foreground">{notification.style}</span>
        </span>
      </div>
    </div>
  );
}
