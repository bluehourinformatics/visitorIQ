import { motion } from "framer-motion";
import { Clock, UserCheck, UserPlus, Users } from "lucide-react";
import React from "react";
import RecentVisitorTable from "~/components/dashboard/recent-visitors-table";
import StatusCard from "~/components/dashboard/status-card";
import TenantsTable from "~/components/dashboard/tenants-table";
import VisitorChart from "~/components/dashboard/visitor-chart";
import { roleLabels } from "~/lib/mockData";
import type { VisitorData } from "~/lib/types";

const mockVisitors: VisitorData[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@acme.com",
    host: "John Smith",
    purpose: "Interview",
    checkIn: "9:15 AM",
    status: "checked-in",
    category: "Candidate",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@tech.io",
    host: "Lisa Park",
    purpose: "Meeting",
    checkIn: "10:30 AM",
    checkOut: "11:45 AM",
    status: "checked-out",
    category: "Client",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily@vendor.co",
    host: "David Kim",
    purpose: "Delivery",
    checkIn: "11:00 AM",
    status: "vip",
    category: "VIP",
  },
  {
    id: "4",
    name: "James Wilson",
    email: "jwilson@corp.net",
    host: "Anna Lee",
    purpose: "Consultation",
    checkIn: "2:00 PM",
    status: "scheduled",
    category: "Visitor",
  },
  {
    id: "5",
    name: "Priya Patel",
    email: "priya@startup.dev",
    host: "Mark Taylor",
    purpose: "Workshop",
    checkIn: "3:30 PM",
    status: "checked-in",
    category: "Guest",
  },
];

export default function Dashboard() {
  const isSystemAdmin = true; // role === "admin" || role === "owner";
  const roleLabel = roleLabels["admin"];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-display font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back, {roleLabel}.{" "}
          {isSystemAdmin
            ? "Here's your platform overview."
            : "Here's your visitor overview for today."}
        </p>
      </motion.div>
      {isSystemAdmin ? (
        /* ─── Admin / Owner: Tenant management with revenue ─── */
        <TenantsTable />
      ) : (
        /* ─── Receptionist / Viewer: Visitor-focused dashboard ─── */
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatusCard
              title="Total Visitors Today"
              value={42}
              change="+12% vs yesterday"
              changeType="positive"
              icon={Users}
            />
            <StatusCard
              title="Currently On-Site"
              value={8}
              change="3 expected soon"
              changeType="neutral"
              icon={UserCheck}
            />
            <StatusCard
              title="Pre-Registered"
              value={15}
              change="For tomorrow"
              changeType="neutral"
              icon={UserPlus}
            />
            <StatusCard
              title="Avg. Visit Duration"
              value="47m"
              change="-5m vs last week"
              changeType="positive"
              icon={Clock}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
            <div className="lg:col-span-3">
              <VisitorChart />
            </div>
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl border border-border p-5 h-full shadow">
                <h3 className="font-display font-semibold text-sm mb-4">
                  AI Insights
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      label: "Peak hours today",
                      value: "10 AM – 12 PM",
                      color: "bg-primary/10 text-primary",
                    },
                    {
                      label: "Most visited dept.",
                      value: "Engineering",
                      color: "bg-success/10 text-success",
                    },
                    {
                      label: "Returning visitors",
                      value: "34%",
                      color: "bg-warning/10 text-warning",
                    },
                    {
                      label: "Avg wait time",
                      value: "2.3 min",
                      color: "bg-info/10 text-info",
                    },
                  ].map((insight) => (
                    <div
                      key={insight.label}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <span className="text-sm text-muted-foreground">
                        {insight.label}
                      </span>
                      <span
                        className={`text-sm font-semibold px-2 py-0.5 rounded-md ${insight.color}`}
                      >
                        {insight.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <RecentVisitorTable visitors={mockVisitors} />
        </>
      )}
    </div>
  );
}
