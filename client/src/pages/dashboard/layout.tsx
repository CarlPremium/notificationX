import { useState } from "react";
import { Route, Switch } from "wouter";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import DashboardHome from "./index";
import NotificationsPage from "./notifications";
import IntegrationsPage from "./integrations";
import AnalyticsPage from "./analytics";
import InstallPage from "./install";
import SettingsPage from "./settings";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav collapsed={collapsed} onCollapse={() => setCollapsed(!collapsed)} />
      <main className="flex-1 overflow-auto">
        <Switch>
          <Route path="/dashboard" component={DashboardHome} />
          <Route path="/dashboard/notifications" component={NotificationsPage} />
          <Route path="/dashboard/integrations" component={IntegrationsPage} />
          <Route path="/dashboard/analytics" component={AnalyticsPage} />
          <Route path="/dashboard/install" component={InstallPage} />
          <Route path="/dashboard/settings" component={SettingsPage} />
        </Switch>
      </main>
    </div>
  );
}
