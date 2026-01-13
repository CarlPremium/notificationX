import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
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
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Notifications", href: "/dashboard/notifications", icon: BellRing },
  { name: "Integrations", href: "/dashboard/integrations", icon: Link2 },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Install Code", href: "/dashboard/install", icon: Code },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

interface SidebarNavProps {
  collapsed?: boolean;
  onCollapse?: () => void;
}

export function SidebarNav({ collapsed, onCollapse }: SidebarNavProps) {
  const [location] = useLocation();

  return (
    <aside
      className={`flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-200 ${
        collapsed ? "w-[60px]" : "w-[240px]"
      }`}
      data-testid="sidebar-nav"
    >
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-md flex-shrink-0">
            <Bell className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && <span className="font-bold">NotifyX</span>}
        </Link>
        {!collapsed && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={onCollapse}
            data-testid="button-collapse-sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            location === item.href ||
            (item.href !== "/dashboard" && location.startsWith(item.href));

          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${collapsed ? "px-2" : ""}`}
                data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && <span>{item.name}</span>}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-sidebar-border space-y-1">
        <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} px-2`}>
          {!collapsed && <span className="text-sm text-muted-foreground">Theme</span>}
          <ThemeToggle />
        </div>
        <Link href="/">
          <Button
            variant="ghost"
            className={`w-full justify-start gap-3 text-muted-foreground ${
              collapsed ? "px-2" : ""
            }`}
            data-testid="button-back-home"
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>Back to Home</span>}
          </Button>
        </Link>
      </div>
    </aside>
  );
}
