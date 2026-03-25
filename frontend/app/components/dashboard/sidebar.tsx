import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  BarChart3,
  Bell,
  Building2,
  Shield,
  Settings,
} from "lucide-react";
import { permissionsByRole, roleLabels } from "~/lib/mockData";
import { NavLink } from "../nav-link";
import { useLocation } from "react-router";

const permissions = permissionsByRole["admin"];

const mainItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    visible: true,
  },
  {
    title: "Visitors",
    url: "/visitors",
    icon: Users,
    visible: permissions.canViewVisitors,
  },
  {
    title: "Check-In",
    url: "/check-in",
    icon: UserPlus,
    visible: permissions.canCheckInVisitors,
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3,
    visible: permissions.canViewAnalytics,
  },
];

const systemItems = [
  {
    title: "Notifications",
    url: "/notifications",
    icon: Bell,
    visible: permissions.canViewNotifications,
  },
  {
    title: "Organizations",
    url: "/organizations",
    icon: Building2,
    visible: permissions.canManageOrganization,
  },
  {
    title: "Security",
    url: "/security",
    icon: Shield,
    visible: permissions.canManageSecurity,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    visible: permissions.canManageSettings,
  },
];

export default function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  const location = useLocation();

  const isActive = (path: string) =>
    path === "/dashboard"
      ? location.pathname === "/dashboard"
      : location.pathname.startsWith(path);

  const roleLabel = roleLabels["admin"];
  const visibleMain = mainItems.filter((i) => i.visible);
  const visibleSystem = systemItems.filter((i) => i.visible);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Shield className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="font-display text-sm font-bold text-sidebar-accent-foreground">
                VisitorIQ
              </h1>
              <p className="text-[10px] text-sidebar-foreground">
                {roleLabel} View
              </p>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url} end={item.url === "/dashboard"}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {visibleSystem.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>System</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {visibleSystem.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                      <NavLink to={item.url}>
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4">
        {!collapsed && (
          <div className="rounded-lg bg-sidebar-accent p-3">
            <p className="text-xs font-medium text-sidebar-accent-foreground">
              Free Plan
            </p>
            <p className="text-[10px] text-sidebar-foreground mt-0.5">
              5/50 visitors this month
            </p>
            <div className="mt-2 h-1.5 rounded-full bg-sidebar-border overflow-hidden">
              <div className="h-full w-[10%] rounded-full bg-primary" />
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
