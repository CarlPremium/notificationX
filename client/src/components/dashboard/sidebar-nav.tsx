import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Bell,
  LayoutDashboard,
  BellRing,
  Link2,
  BarChart3,
  Settings,
  Code,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Notifications", href: "/dashboard/notifications", icon: BellRing, badge: "3" },
  { name: "Integrations", href: "/dashboard/integrations", icon: Link2 },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Install Widget", href: "/dashboard/install", icon: Code },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

interface SidebarNavProps {
  collapsed?: boolean;
  onCollapse?: () => void;
}

export function SidebarNav({ collapsed, onCollapse }: SidebarNavProps) {
  const [location] = useLocation();

  const NavLink = ({ item }: { item: typeof navItems[0] }) => {
    const Icon = item.icon;
    const isActive =
      location === item.href ||
      (item.href !== "/dashboard" && location.startsWith(item.href));

    const content = (
      <Button
        variant={isActive ? "secondary" : "ghost"}
        className={`w-full justify-start gap-3 relative ${collapsed ? "px-2 justify-center" : ""} ${
          isActive ? "bg-primary/10 text-primary" : ""
        }`}
        data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <Icon className={`h-4 w-4 flex-shrink-0 ${isActive ? "text-primary" : ""}`} />
        {!collapsed && (
          <>
            <span className="flex-1 text-left">{item.name}</span>
            {item.badge && (
              <Badge variant="secondary" className="h-5 px-1.5 text-xs bg-primary/10 text-primary">
                {item.badge}
              </Badge>
            )}
          </>
        )}
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r-full" />
        )}
      </Button>
    );

    if (collapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <Link href={item.href}>{content}</Link>
          </TooltipTrigger>
          <TooltipContent side="right" className="flex items-center gap-2">
            {item.name}
            {item.badge && (
              <Badge variant="secondary" className="h-4 px-1 text-xs">
                {item.badge}
              </Badge>
            )}
          </TooltipContent>
        </Tooltip>
      );
    }

    return <Link href={item.href}>{content}</Link>;
  };

  return (
    <aside
      className={`flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
        collapsed ? "w-[68px]" : "w-[260px]"
      }`}
      data-testid="sidebar-nav"
    >
      <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} p-4 border-b border-sidebar-border`}>
        <Link href="/" className="flex items-center gap-2.5">
          <div className="bg-gradient-to-br from-primary to-primary/80 p-2 rounded-lg flex-shrink-0 shadow-sm">
            <Bell className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight">NotifyX</span>
              <span className="text-[10px] text-muted-foreground leading-none">Social Proof</span>
            </div>
          )}
        </Link>
        {!collapsed && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onCollapse}
            data-testid="button-collapse-sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
      </div>

      {collapsed && (
        <div className="flex justify-center py-2 border-b border-sidebar-border">
          <Button
            variant="ghost"
            size="icon"
            onClick={onCollapse}
            data-testid="button-expand-sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        <div className={`${collapsed ? "hidden" : "block"} px-3 py-2`}>
          <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Menu</span>
        </div>
        {navItems.map((item) => (
          <NavLink key={item.name} item={item} />
        ))}
      </nav>

      <div className="p-3 border-t border-sidebar-border space-y-3">
        {!collapsed && (
          <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg p-3 border border-primary/10">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Pro Plan</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Unlimited notifications & analytics
            </p>
          </div>
        )}

        <div className={`flex items-center ${collapsed ? "justify-center flex-col gap-2" : "justify-between"} px-1`}>
          {!collapsed && <span className="text-xs text-muted-foreground">Theme</span>}
          <ThemeToggle />
        </div>

        <div className={`flex items-center gap-3 p-2 rounded-lg ${collapsed ? "justify-center" : "bg-muted/50"}`}>
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs bg-primary/10 text-primary">JD</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@example.com</p>
            </div>
          )}
        </div>

        {collapsed ? (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Link href="/">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-full"
                  data-testid="button-back-home"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Back to Home</TooltipContent>
          </Tooltip>
        ) : (
          <Link href="/">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-muted-foreground"
              data-testid="button-back-home"
            >
              <LogOut className="h-4 w-4 flex-shrink-0" />
              <span>Back to Home</span>
            </Button>
          </Link>
        )}
      </div>
    </aside>
  );
}
