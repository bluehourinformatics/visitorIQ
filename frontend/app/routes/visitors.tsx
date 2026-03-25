import { motion } from "framer-motion";
import { Download, Filter, Search, UserPlus } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { allVisitors, permissionsByRole } from "~/lib/mockData";
import { statusBadge, statusLabel } from "~/lib/utils";

export default function Visitors() {
  const permissions = permissionsByRole["admin"];
  const [search, setSearch] = useState("");
  const filtered = allVisitors.filter(
    (v) =>
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.email.toLowerCase().includes(search.toLowerCase()) ||
      v.host.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
      >
        <div>
          <h1 className="text-2xl font-display font-bold">Visitors</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and track all visitor records
          </p>
        </div>
        <div className="flex gap-2">
          {permissions.canExportData && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-1.5" /> Export
            </Button>
          )}
          {permissions.canAddVisitors && (
            <Button size="sm">
              <UserPlus className="h-4 w-4 mr-1.5" /> Add Visitor
            </Button>
          )}
        </div>
      </motion.div>
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or host..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>
      <div
        className="bg-card rounded-xl border border-border overflow-hidden"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {[
                  "Visitor",
                  "Contact",
                  "Host",
                  "Purpose",
                  "Check-In",
                  "Status",
                  "Visits",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs font-medium text-muted-foreground px-5 py-3"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr
                  key={v.id}
                  className="border-b border-border last:border-none hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                          {v.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-sm">{v.email}</p>
                    <p className="text-xs text-muted-foreground">{v.phone}</p>
                  </td>
                  <td className="px-5 py-3 text-sm">{v.host}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">
                    {v.purpose}
                  </td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">
                    {v.checkIn}
                  </td>
                  <td className="px-5 py-3">
                    <span className={statusBadge[v.status]}>
                      {statusLabel[v.status]}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">
                    {v.visits}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-8 text-sm text-muted-foreground"
                  >
                    No visitors found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
