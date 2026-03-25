export interface VisitorData {
  id: string;
  name: string;
  email: string;
  host: string;
  purpose: string;
  checkIn: string;
  checkOut?: string;
  status: "checked-in" | "checked-out" | "scheduled" | "vip";
  category: string;
}

export interface TenantData {
  id: string;
  name: string;
  plan: "starter" | "professional" | "enterprise";
  status: "active" | "trial" | "suspended" | "churned";
  mrr: number;
  visitors: number;
  users: number;
  createdAt: string;
  revenueChange: number;
}

export interface Visitor {
  id: string;
  name: string;
  email: string;
  phone: string;
  host: string;
  purpose: string;
  checkIn: string;
  checkOut: string;
  status: "checked-in" | "checked-out" | "scheduled" | "vip";
  category: string;
  visits: number;
}

export type PlanType = "free" | "pro" | "enterprise";

export interface TenantBase {
  name: string;
  industry: string;
  size: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  slug: string;
  settings: Record<string, any>;
  is_active: boolean;
  plan: PlanType;
}

export interface Tenant extends TenantBase {
  id: string; // UUID string
  created_at: string; // ISO Date string
  updated_at: string; // ISO Date string
}

// Useful for your Update forms in React
export type TenantUpdate = Partial<TenantBase>;
