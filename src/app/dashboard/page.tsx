"use client";

import {
  Activity,
  DollarSign,
  Timer,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { formatDistanceToNow } from "date-fns";
import {
  mockDashboardStats,
  mockCostTrend,
  mockRuns,
} from "@/lib/mock-data";

const STATUS_CONFIG = {
  completed: { label: "Completed", className: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  running: { label: "Running", className: "bg-blue-100 text-blue-700 border-blue-200" },
  failed: { label: "Failed", className: "bg-red-100 text-red-700 border-red-200" },
} as const;

type RunStatus = keyof typeof STATUS_CONFIG;

function StatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status as RunStatus] ?? {
    label: status,
    className: "bg-slate-100 text-slate-700 border-slate-200",
  };
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}

const statCards = [
  {
    title: "Total Runs",
    value: mockDashboardStats.totalRuns.toLocaleString(),
    icon: Activity,
    trend: "+15 today",
    up: true,
  },
  {
    title: "Total Cost",
    value: `$${mockDashboardStats.totalCost.toFixed(2)}`,
    icon: DollarSign,
    trend: "+$3.20 today",
    up: false,
  },
  {
    title: "Avg Latency",
    value: `${(mockDashboardStats.avgLatency / 1000).toFixed(1)}s`,
    icon: Timer,
    trend: "-0.4s vs yesterday",
    up: true,
  },
  {
    title: "Success Rate",
    value: `${mockDashboardStats.successRate}%`,
    icon: CheckCircle2,
    trend: "+1.2% vs yesterday",
    up: true,
  },
];

const recentRuns = mockRuns.slice(0, 5);

export default function DashboardPage() {
  const budgetPct = Math.min(
    (mockDashboardStats.budgetUsed / mockDashboardStats.budgetLimit) * 100,
    100
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Overview</h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor your agent runs, costs, and performance.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(({ title, value, icon: Icon, trend, up }) => (
          <Card key={title} className="border-slate-200">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    {title}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {value}
                  </p>
                </div>
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Icon className="w-4 h-4 text-slate-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                {up ? (
                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-amber-500" />
                )}
                <span className="text-xs text-slate-500">{trend}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Budget + Chart row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Cost trend chart */}
        <Card className="xl:col-span-2 border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">
              Cost Trend (7 days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={mockCostTrend} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  }}
                  formatter={(v) => [`$${Number(v).toFixed(2)}`, "Cost"]}
                />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#7c3aed", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Budget usage */}
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">
              Budget Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-2xl font-bold text-slate-900">
                  ${mockDashboardStats.budgetUsed.toFixed(2)}
                </span>
                <span className="text-sm text-slate-400">
                  / ${mockDashboardStats.budgetLimit.toFixed(2)}
                </span>
              </div>
              {/* Progress bar */}
              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all"
                  style={{ width: `${budgetPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {budgetPct.toFixed(1)}% of monthly budget used
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Remaining</span>
                <span className="font-medium text-slate-800">
                  ${(mockDashboardStats.budgetLimit - mockDashboardStats.budgetUsed).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Today</span>
                <span className="font-medium text-slate-800">
                  ${mockDashboardStats.costToday.toFixed(2)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent runs */}
      <Card className="border-slate-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-slate-700">
            Recent Runs
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="text-xs text-slate-500 font-medium pl-6">Name</TableHead>
                <TableHead className="text-xs text-slate-500 font-medium">Status</TableHead>
                <TableHead className="text-xs text-slate-500 font-medium">Model</TableHead>
                <TableHead className="text-xs text-slate-500 font-medium text-right">Cost</TableHead>
                <TableHead className="text-xs text-slate-500 font-medium text-right">Duration</TableHead>
                <TableHead className="text-xs text-slate-500 font-medium text-right pr-6">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentRuns.map((run) => (
                <TableRow key={run.id} className="border-slate-100 hover:bg-slate-50/60">
                  <TableCell className="pl-6 font-medium text-slate-800 text-sm">
                    {run.name}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={run.status} />
                  </TableCell>
                  <TableCell className="text-sm text-slate-500 font-mono">
                    {run.model}
                  </TableCell>
                  <TableCell className="text-sm text-right text-slate-700">
                    ${run.totalCost.toFixed(4)}
                  </TableCell>
                  <TableCell className="text-sm text-right text-slate-500">
                    {run.latencyMs >= 1000
                      ? `${(run.latencyMs / 1000).toFixed(1)}s`
                      : `${run.latencyMs}ms`}
                  </TableCell>
                  <TableCell className="text-sm text-right text-slate-400 pr-6">
                    {formatDistanceToNow(run.createdAt, { addSuffix: true })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
