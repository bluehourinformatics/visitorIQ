import {
  Brain,
  Shield,
  BarChart3,
  Bell,
  Globe,
  Smartphone,
} from "lucide-react";
import type { TenantData, Visitor } from "./types";

export const features = [
  {
    icon: Brain,
    title: "AI-Powered Check-In",
    desc: "Smart visitor recognition and automated categorization using machine learning.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "Role-based access, audit trails, and compliance-ready visitor logs.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    desc: "Live dashboards with visitor trends, peak hours, and behavioral insights.",
  },
  {
    icon: Bell,
    title: "Instant Notifications",
    desc: "Automated host alerts via email, SMS, and WhatsApp when visitors arrive.",
  },
  {
    icon: Globe,
    title: "Multi-Tenant SaaS",
    desc: "Manage multiple locations and organizations from a single platform.",
  },
  {
    icon: Smartphone,
    title: "Kiosk Ready",
    desc: "Tablet-friendly check-in interface for self-service visitor registration.",
  },
];

export const stats = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "< 3s", label: "Avg Check-In" },
  { value: "10K+", label: "Daily Visitors" },
  { value: "500+", label: "Organizations" },
];

export const benefits = [
  "Touchless visitor check-in experience",
  "Pre-registration & QR code invites",
  "Returning visitor recognition",
  "Custom visitor badges & NDAs",
  "Real-time occupancy tracking",
  "GDPR & SOC2 compliant data handling",
];

export type AppRole = "owner" | "admin" | "receptionist" | "viewer";

export interface RolePermissions {
  canManageOrganization: boolean;
  canManageUsers: boolean;
  canManageSecurity: boolean;
  canManageSettings: boolean;
  canCheckInVisitors: boolean;
  canExportData: boolean;
  canViewAnalytics: boolean;
  canViewVisitors: boolean;
  canAddVisitors: boolean;
  canViewNotifications: boolean;
}

export const permissionsByRole: Record<AppRole, RolePermissions> = {
  owner: {
    canManageOrganization: true,
    canManageUsers: true,
    canManageSecurity: true,
    canManageSettings: true,
    canCheckInVisitors: true,
    canExportData: true,
    canViewAnalytics: true,
    canViewVisitors: true,
    canAddVisitors: true,
    canViewNotifications: true,
  },
  admin: {
    canManageOrganization: true,
    canManageUsers: true,
    canManageSecurity: true,
    canManageSettings: true,
    canCheckInVisitors: true,
    canExportData: true,
    canViewAnalytics: true,
    canViewVisitors: true,
    canAddVisitors: true,
    canViewNotifications: true,
  },
  receptionist: {
    canManageOrganization: false,
    canManageUsers: false,
    canManageSecurity: false,
    canManageSettings: false,
    canCheckInVisitors: true,
    canExportData: false,
    canViewAnalytics: false,
    canViewVisitors: true,
    canAddVisitors: true,
    canViewNotifications: true,
  },
  viewer: {
    canManageOrganization: false,
    canManageUsers: false,
    canManageSecurity: false,
    canManageSettings: false,
    canCheckInVisitors: false,
    canExportData: false,
    canViewAnalytics: true,
    canViewVisitors: true,
    canAddVisitors: false,
    canViewNotifications: false,
  },
};

export const roleLabels: Record<AppRole, string> = {
  owner: "Owner",
  admin: "Admin",
  receptionist: "Receptionist",
  viewer: "Viewer",
};

export const mockTenants: TenantData[] = [
  {
    id: "1",
    name: "Acme Corporation",
    plan: "enterprise",
    status: "active",
    mrr: 4990,
    visitors: 1240,
    users: 45,
    createdAt: "2024-08-12",
    revenueChange: 12.5,
  },
  {
    id: "2",
    name: "TechStart Inc.",
    plan: "professional",
    status: "active",
    mrr: 1990,
    visitors: 530,
    users: 18,
    createdAt: "2024-11-03",
    revenueChange: 8.2,
  },
  {
    id: "3",
    name: "GlobalHealth Ltd.",
    plan: "enterprise",
    status: "active",
    mrr: 4990,
    visitors: 2100,
    users: 62,
    createdAt: "2024-06-20",
    revenueChange: -3.1,
  },
  {
    id: "4",
    name: "Nimbus Labs",
    plan: "starter",
    status: "trial",
    mrr: 0,
    visitors: 45,
    users: 3,
    createdAt: "2025-03-01",
    revenueChange: 0,
  },
  {
    id: "5",
    name: "Vertex Finance",
    plan: "professional",
    status: "active",
    mrr: 1990,
    visitors: 780,
    users: 24,
    createdAt: "2024-09-15",
    revenueChange: 15.7,
  },
  {
    id: "6",
    name: "Orbit Media",
    plan: "starter",
    status: "active",
    mrr: 490,
    visitors: 120,
    users: 5,
    createdAt: "2025-01-10",
    revenueChange: 22.0,
  },
  {
    id: "7",
    name: "Redwood Analytics",
    plan: "professional",
    status: "suspended",
    mrr: 0,
    visitors: 0,
    users: 12,
    createdAt: "2024-07-22",
    revenueChange: -100,
  },
  {
    id: "8",
    name: "Crestview Partners",
    plan: "enterprise",
    status: "active",
    mrr: 4990,
    visitors: 950,
    users: 38,
    createdAt: "2024-10-05",
    revenueChange: 5.4,
  },
];

export const allVisitors: Visitor[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@acme.com",
    phone: "+1-555-0101",
    host: "John Smith",
    purpose: "Interview",
    checkIn: "Mar 15, 9:15 AM",
    checkOut: "-",
    status: "checked-in",
    category: "Candidate",
    visits: 1,
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@tech.io",
    phone: "+1-555-0102",
    host: "Lisa Park",
    purpose: "Meeting",
    checkIn: "Mar 15, 10:30 AM",
    checkOut: "Mar 15, 11:45 AM",
    status: "checked-out",
    category: "Client",
    visits: 5,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily@vendor.co",
    phone: "+1-555-0103",
    host: "David Kim",
    purpose: "Delivery",
    checkIn: "Mar 15, 11:00 AM",
    checkOut: "-",
    status: "vip",
    category: "VIP",
    visits: 12,
  },
  {
    id: "4",
    name: "James Wilson",
    email: "jwilson@corp.net",
    phone: "+1-555-0104",
    host: "Anna Lee",
    purpose: "Consultation",
    checkIn: "Mar 16, 2:00 PM",
    checkOut: "-",
    status: "scheduled",
    category: "Visitor",
    visits: 3,
  },
  {
    id: "5",
    name: "Priya Patel",
    email: "priya@startup.dev",
    phone: "+1-555-0105",
    host: "Mark Taylor",
    purpose: "Workshop",
    checkIn: "Mar 15, 3:30 PM",
    checkOut: "-",
    status: "checked-in",
    category: "Guest",
    visits: 2,
  },
  {
    id: "6",
    name: "Tom Bradley",
    email: "tom@logistics.com",
    phone: "+1-555-0106",
    host: "Sue Wang",
    purpose: "Audit",
    checkIn: "Mar 14, 8:00 AM",
    checkOut: "Mar 14, 5:00 PM",
    status: "checked-out",
    category: "Contractor",
    visits: 8,
  },
];
