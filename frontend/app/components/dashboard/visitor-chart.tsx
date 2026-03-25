import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", visitors: 24 },
  { day: "Tue", visitors: 38 },
  { day: "Wed", visitors: 32 },
  { day: "Thu", visitors: 45 },
  { day: "Fri", visitors: 52 },
  { day: "Sat", visitors: 18 },
  { day: "Sun", visitors: 12 },
];

export default function VisitorChart() {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-sm">
          Weekly Visitor Trend
        </h3>
        <span className="text-xs text-muted-foreground">Last 7 days</span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="visitorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="hsl(220, 72%, 50%)"
                stopOpacity={0.2}
              />
              <stop
                offset="100%"
                stopColor="hsl(220, 72%, 50%)"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 90%)" />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 12 }}
            stroke="hsl(220, 10%, 46%)"
          />
          <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
          <Tooltip
            contentStyle={{
              background: "hsl(0, 0%, 100%)",
              border: "1px solid hsl(220, 14%, 90%)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Area
            type="monotone"
            dataKey="visitors"
            stroke="hsl(220, 72%, 50%)"
            strokeWidth={2}
            fill="url(#visitorGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
