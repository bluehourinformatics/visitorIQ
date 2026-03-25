import { motion } from "framer-motion";
import {
  ExternalLink,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { useTenants } from "~/hooks/use-tenants";
import { permissionsByRole } from "~/lib/mockData";
import { formatDate } from "~/lib/utils";

const planColors: Record<string, string> = {
  free: "bg-muted text-muted-foreground",
  pro: "bg-primary/10 text-primary",
  enterprise: "bg-success/10 text-success",
};

export default function Organizations() {
  const permissions = permissionsByRole["admin"];
  const [search, setSearch] = useState<string | undefined>(undefined);
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const {
    data: tenants,
    isLoading,
    isError,
  } = useTenants(search!, planFilter, statusFilter, 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-red-500">Error!!!!</p>
      </div>
    );
  }

  if (!permissions.canManageOrganization) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-muted-foreground">
          You don't have permission to view this page.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-2xl font-display font-bold">Organizations</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage all tenant organizations across the platform.
          </p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          Add Organization
        </Button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-xl border border-border"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-border">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search organizations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-8 text-xs bg-muted border-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Select value={planFilter} onValueChange={setPlanFilter}>
              <SelectTrigger className="h-8 w-30 text-xs">
                <SelectValue placeholder="Plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">
                  All Plans
                </SelectItem>
                <SelectItem value="free" className="text-xs">
                  Free
                </SelectItem>
                <SelectItem value="pro" className="text-xs">
                  Professional
                </SelectItem>
                <SelectItem value="enterprise" className="text-xs">
                  Enterprise
                </SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-8 w-30 text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">
                  All Status
                </SelectItem>
                <SelectItem value="active" className="text-xs">
                  Active
                </SelectItem>
                <SelectItem value="suspended" className="text-xs">
                  Suspended
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">Organization</TableHead>
              <TableHead className="text-xs">Plan</TableHead>
              <TableHead className="text-xs">Status</TableHead>
              <TableHead className="text-xs">Address</TableHead>
              <TableHead className="text-xs">Industry</TableHead>
              <TableHead className="text-xs">Created At</TableHead>
              {/* <TableHead className="text-xs text-right">MRR</TableHead>
              <TableHead className="text-xs text-right">Users</TableHead>
              <TableHead className="text-xs text-right">Visitors</TableHead>
              <TableHead className="text-xs">Location</TableHead> */}
              <TableHead className="text-xs w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tenants.map((org: any) => (
              <TableRow key={org.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
                        {org.name
                          .split(" ")
                          .map((w: string) => w[0])
                          .join("")
                          .slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{org.name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {org.owner} · {org.ownerEmail}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`text-[10px] capitalize ${planColors[org.plan]}`}
                  >
                    {org.plan}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={org.is_active === true ? "outline" : "destructive"}
                    className={`text-[10px] capitalize`}
                  >
                    {org.is_active === true ? "active" : "suspended"}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm">{org.address}</TableCell>
                <TableCell className="text-sm">{org.industry}</TableCell>
                <TableCell className="text-sm">
                  {formatDate(org.created_at)}
                </TableCell>
                {/* <TableCell className="text-right text-sm font-semibold">
                  {org.mrr > 0 ? `$${org.mrr.toLocaleString()}` : "—"}
                </TableCell>
                <TableCell className="text-right text-sm">
                  {org.activeUsers}/{org.maxUsers}
                </TableCell>
                <TableCell className="text-right text-sm">
                  {org.totalVisitors.toLocaleString()}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {org.location}
                </TableCell> */}
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-xs gap-2">
                        <ExternalLink className="h-3 w-3" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2">
                        <Settings className="h-3 w-3" />
                        Edit Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs gap-2 text-destructive">
                        <Trash2 className="h-3 w-3" />
                        Suspend
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {tenants.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center text-sm text-muted-foreground py-8"
                >
                  No organizations found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  );
}
