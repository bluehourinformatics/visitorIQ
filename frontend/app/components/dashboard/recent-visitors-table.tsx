import React from "react";
import type { VisitorData } from "~/lib/types";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Link } from "react-router";
import { statusLabel } from "~/lib/utils";

export default function RecentVisitorTable({
  visitors,
}: {
  visitors: VisitorData[];
}) {
  return (
    <div
      className="bg-card rounded-xl border border-border overflow-hidden"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <h3 className="font-display font-semibold text-sm">Recent Visitors</h3>
        <Link
          to={"/visitors"}
          className="text-xs text-primary font-medium hover:underline"
        >
          View all
        </Link>
        {/* <a
          href="/visitors"
          className="text-xs text-primary font-medium hover:underline"
        >
          View all
        </a> */}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-xs font-medium text-muted-foreground px-5 py-3">
                Visitor
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-5 py-3">
                Host
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-5 py-3">
                Purpose
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-5 py-3">
                Check-In
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-5 py-3">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {visitors.map((v) => (
              <tr
                key={v.id}
                className="border-b border-border last:border-none hover:bg-muted/50 transition-colors"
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
                    <div>
                      <p className="text-sm font-medium">{v.name}</p>
                      <p className="text-xs text-muted-foreground">{v.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm">{v.host}</td>
                <td className="px-5 py-3 text-sm text-muted-foreground">
                  {v.purpose}
                </td>
                <td className="px-5 py-3 text-sm text-muted-foreground">
                  {v.checkIn}
                </td>
                <td className="px-5 py-3">
                  <Badge
                    className={
                      v.status === "checked-in"
                        ? "bg-green-100 text-green-500 px-4"
                        : v.status === "scheduled"
                          ? "bg-blue-100 text-blue-500 px-4"
                          : v.status === "vip"
                            ? "bg-red-100 text-red-500"
                            : "bg-muted text-muted-foreground"
                    }
                  >
                    {statusLabel[v.status]}
                  </Badge>
                  {/* <span className={statusBadge[v.status]}>
                    {statusLabel[v.status]}
                  </span> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
