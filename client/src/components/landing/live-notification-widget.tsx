import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, UserPlus, Star, MapPin, Verified } from "lucide-react";

interface LiveNotification {
  id: number;
  type: "sale" | "signup" | "review";
  name: string;
  action: string;
  product?: string;
  location: string;
  avatar: string;
  time: string;
  rating?: number;
  verified?: boolean;
}

const demoNotifications: LiveNotification[] = [
  {
    id: 1,
    type: "sale",
    name: "Sarah M.",
    action: "just purchased",
    product: "Pro Plan",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    time: "2 minutes ago",
    verified: true,
  },
  {
    id: 2,
    type: "signup",
    name: "Michael Chen",
    action: "joined the community",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    time: "5 minutes ago",
    verified: true,
  },
  {
    id: 3,
    type: "review",
    name: "Emma Wilson",
    action: "left a 5-star review",
    product: '"Amazing tool for conversions!"',
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    time: "8 minutes ago",
    rating: 5,
    verified: true,
  },
  {
    id: 4,
    type: "sale",
    name: "David Park",
    action: "upgraded to",
    product: "Enterprise Plan",
    location: "Seoul, Korea",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    time: "12 minutes ago",
    verified: true,
  },
  {
    id: 5,
    type: "signup",
    name: "Lisa Anderson",
    action: "started free trial",
    location: "Toronto, Canada",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
    time: "15 minutes ago",
  },
];

const typeIcons = {
  sale: ShoppingCart,
  signup: UserPlus,
  review: Star,
};

const typeBgColors = {
  sale: "bg-gradient-to-br from-emerald-400 to-emerald-600",
  signup: "bg-gradient-to-br from-blue-400 to-blue-600",
  review: "bg-gradient-to-br from-amber-400 to-orange-500",
};

export function LiveNotificationWidget() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(showTimer);
  }, [isDismissed]);

  useEffect(() => {
    if (!isVisible || isDismissed) return;

    const hideTimer = setTimeout(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % demoNotifications.length);
        setIsVisible(true);
      }, 1500);
    }, 6000);

    return () => clearTimeout(hideTimer);
  }, [isVisible, currentIndex, isDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    
    setTimeout(() => {
      setIsDismissed(false);
    }, 30000);
  };

  const notification = demoNotifications[currentIndex];
  const Icon = typeIcons[notification.type];

  return (
    <div className="fixed bottom-4 left-4 z-50" data-testid="live-notification-widget">
      <AnimatePresence>
        {isVisible && !isDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, x: -20, scale: 0.95 }}
            transition={{ 
              type: "spring",
              stiffness: 400,
              damping: 25,
            }}
            className="relative max-w-sm"
          >
            <div className="relative overflow-hidden rounded-xl bg-card border border-card-border shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-500 to-pink-500" />
              
              <button
                onClick={handleDismiss}
                className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted transition-colors z-10"
                aria-label="Dismiss notification"
                data-testid="button-dismiss-notification"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>

              <div className="p-4 pr-10">
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={notification.avatar}
                      alt=""
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-background shadow-lg"
                    />
                    <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full ${typeBgColors[notification.type]} shadow-lg`}>
                      <Icon className="h-2.5 w-2.5 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-foreground">{notification.name}</span>
                      {notification.verified && (
                        <Verified className="h-3.5 w-3.5 text-blue-500 fill-blue-500" />
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      {notification.action}{" "}
                      {notification.product && (
                        <span className="font-medium text-primary">{notification.product}</span>
                      )}
                    </p>

                    {notification.rating && (
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < notification.rating! ? "fill-amber-400 text-amber-400" : "text-muted"}`}
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 pt-0.5">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{notification.location}</span>
                      <span className="text-xs text-muted-foreground/60">· {notification.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 6, ease: "linear" }}
                  className="h-full bg-primary"
                />
              </div>
            </div>

            <div className="mt-2 text-center">
              <span className="text-[10px] text-muted-foreground bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
                Powered by <span className="font-semibold text-primary">NotifyX</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
