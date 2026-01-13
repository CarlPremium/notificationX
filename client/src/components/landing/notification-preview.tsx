import { useEffect, useState } from "react";
import { ShoppingCart, UserPlus, Star, Users, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NotificationData {
  id: number;
  type: "sale" | "signup" | "review" | "visitor";
  title: string;
  message: string;
  time: string;
  avatar?: string;
}

const notifications: NotificationData[] = [
  {
    id: 1,
    type: "sale",
    title: "New Purchase",
    message: "Sarah from New York just purchased Pro Plan",
    time: "2 minutes ago",
  },
  {
    id: 2,
    type: "signup",
    title: "New Sign-up",
    message: "Michael joined the waitlist",
    time: "5 minutes ago",
  },
  {
    id: 3,
    type: "review",
    title: "5-Star Review",
    message: '"Amazing product! Best purchase ever" - Emma',
    time: "8 minutes ago",
  },
  {
    id: 4,
    type: "visitor",
    title: "Live Visitors",
    message: "127 people are viewing this page",
    time: "Just now",
  },
  {
    id: 5,
    type: "sale",
    title: "New Purchase",
    message: "James from London just purchased Enterprise",
    time: "12 minutes ago",
  },
];

const typeIcons = {
  sale: ShoppingCart,
  signup: UserPlus,
  review: Star,
  visitor: Users,
};

const typeColors = {
  sale: "bg-emerald-500",
  signup: "bg-blue-500",
  review: "bg-amber-500",
  visitor: "bg-purple-500",
};

export function NotificationPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % notifications.length);
        setIsVisible(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const notification = notifications[currentIndex];
  const Icon = typeIcons[notification.type];

  return (
    <div className="relative w-full max-w-sm">
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-card border border-card-border rounded-lg p-4 shadow-lg"
          >
            <div className="flex items-start gap-3">
              <div className={`${typeColors[notification.type]} p-2 rounded-md`}>
                <Icon className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Bell className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground">
                    NotifyX
                  </span>
                </div>
                <p className="font-semibold text-sm mt-1">{notification.title}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {notification.message}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {notification.time}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="flex justify-center gap-1 mt-4">
        {notifications.map((_, index) => (
          <div
            key={index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-6 bg-primary"
                : "w-1.5 bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
