import { motion } from "framer-motion";
import {
  Building2,
  Search,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";
import { mockTenants } from "~/lib/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const planColors: Record<string, string> = {
  starter: "bg-muted text-muted-foreground",
  professional: "bg-primary/10 text-primary",
  enterprise: "bg-success/10 text-success",
};

const statusColors: Record<string, string> = {
  active: "bg-success/10 text-success",
  trial: "bg-warning/10 text-warning",
  suspended: "bg-destructive/10 text-destructive",
  churned: "bg-muted text-muted-foreground",
};

export default function TenantsTable() {
  const [search, setSearch] = useState("");

  const filtered = mockTenants.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalMRR = mockTenants.reduce((sum, t) => sum + t.mrr, 0);
  const activeTenants = mockTenants.filter((t) => t.status === "active").length;
  const trialTenants = mockTenants.filter((t) => t.status === "trial").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      {/* Revenue summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          {
            label: "Total MRR",
            value: `$${totalMRR.toLocaleString()}`,
            sub: `${mockTenants.length} tenants`,
          },
          {
            label: "Active Tenants",
            value: activeTenants,
            sub: `${trialTenants} in trial`,
          },
          {
            label: "Avg. Revenue / Tenant",
            value: `$${Math.round(totalMRR / (activeTenants || 1)).toLocaleString()}`,
            sub: "Per active tenant",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-card rounded-xl border border-border p-4"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <p className="text-xs text-muted-foreground">{card.label}</p>
            <p className="text-xl font-display font-bold mt-1">{card.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {card.sub}
            </p>
          </div>
        ))}
      </div>
      {/* Table */}
      <div
        className="bg-card rounded-xl border border-border"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-display font-semibold text-sm">Tenants</h3>
          </div>
          <div className="relative w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search tenants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-8 text-xs bg-muted border-none"
            />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">Organization</TableHead>
              <TableHead className="text-xs">Plan</TableHead>
              <TableHead className="text-xs">Status</TableHead>
              <TableHead className="text-xs text-right">MRR</TableHead>
              <TableHead className="text-xs text-right">Revenue Δ</TableHead>
              <TableHead className="text-xs text-right">Visitors</TableHead>
              <TableHead className="text-xs text-right">Users</TableHead>
              <TableHead className="text-xs w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((tenant) => (
              <TableRow key={tenant.id}>
                <TableCell className="font-medium text-sm">
                  {tenant.name}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`text-[10px] capitalize ${planColors[tenant.plan]}`}
                  >
                    {tenant.plan}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`text-[10px] capitalize ${statusColors[tenant.status]}`}
                  >
                    {tenant.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-sm font-semibold">
                  {tenant.mrr > 0 ? `$${tenant.mrr.toLocaleString()}` : "—"}
                </TableCell>
                <TableCell className="text-right">
                  {tenant.revenueChange !== 0 ? (
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-medium ${tenant.revenueChange > 0 ? "text-success" : "text-destructive"}`}
                    >
                      {tenant.revenueChange > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {Math.abs(tenant.revenueChange)}%
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="text-right text-sm">
                  {tenant.visitors.toLocaleString()}
                </TableCell>
                <TableCell className="text-right text-sm">
                  {tenant.users}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-xs">
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs">
                        Edit Plan
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs text-destructive">
                        Suspend
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}
