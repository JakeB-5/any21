"use client";

import {
  mockCostTrend,
  mockModelUsage,
  mockDashboardStats,
} from "@/lib/mock-data";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TrendingUp, Activity, DollarSign, Zap } from "lucide-react";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
            {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
          </div>
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const COLORS = {
  violet: "#7c3aed",
  emerald: "#059669",
  amber: "#d97706",
  sky: "#0284c7",
  rose: "#e11d48",
};

const MODEL_COLORS: Record<string, string> = {
  "gpt-4o": COLORS.violet,
  "claude-sonnet-4-6": COLORS.emerald,
  "claude-opus-4-6": COLORS.amber,
  "gpt-4o-mini": COLORS.sky,
  "claude-haiku-4-5": COLORS.rose,
};

function getModelColor(model: string, index: number): string {
  return (
    MODEL_COLORS[model] ??
    Object.values(COLORS)[index % Object.values(COLORS).length]
  );
}

export default function AnalyticsPage() {
  const stats = mockDashboardStats;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-slate-500 mt-1">
          Cost and performance insights for the last 7 days.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Cost"
          value={`$${stats.totalCost.toFixed(2)}`}
          sub={`$${stats.costToday.toFixed(2)} today`}
          icon={DollarSign}
          color="bg-violet-100 text-violet-600"
        />
        <StatCard
          label="Total Runs"
          value={stats.totalRuns.toString()}
          sub={`${stats.runsToday} today`}
          icon={Activity}
          color="bg-emerald-100 text-emerald-600"
        />
        <StatCard
          label="Success Rate"
          value={`${stats.successRate}%`}
          icon={TrendingUp}
          color="bg-sky-100 text-sky-600"
        />
        <StatCard
          label="Avg Latency"
          value={`${(stats.avgLatency / 1000).toFixed(1)}s`}
          icon={Zap}
          color="bg-amber-100 text-amber-600"
        />
      </div>

      {/* Cost over time */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cost Over Time</CardTitle>
          <CardDescription>Daily spend in USD over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart
              data={mockCostTrend}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.violet} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={COLORS.violet} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                formatter={(value) => [`$${Number(value).toFixed(2)}`, "Cost"]}
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="cost"
                stroke={COLORS.violet}
                strokeWidth={2}
                fill="url(#costGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Runs over time */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Runs Over Time</CardTitle>
          <CardDescription>Number of agent runs per day</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={mockCostTrend}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [Number(value), "Runs"]}
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="runs"
                fill={COLORS.emerald}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Model comparison table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Model Comparison</CardTitle>
          <CardDescription>Cost, usage, and run counts by model</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Mini bar chart for cost by model */}
          <ResponsiveContainer width="100%" height={180}>
            <BarChart
              data={mockModelUsage}
              layout="vertical"
              margin={{ top: 0, right: 8, left: 8, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f1f5f9"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <YAxis
                dataKey="model"
                type="category"
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                width={110}
              />
              <Tooltip
                formatter={(value) => [`$${Number(value).toFixed(2)}`, "Cost"]}
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="cost" radius={[0, 4, 4, 0]}>
                {mockModelUsage.map((entry, index) => (
                  <rect
                    key={entry.model}
                    fill={getModelColor(entry.model, index)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* Table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-2 pr-4 font-medium text-slate-500 text-xs uppercase tracking-wide">
                    Model
                  </th>
                  <th className="text-right py-2 px-4 font-medium text-slate-500 text-xs uppercase tracking-wide">
                    Runs
                  </th>
                  <th className="text-right py-2 px-4 font-medium text-slate-500 text-xs uppercase tracking-wide">
                    Tokens
                  </th>
                  <th className="text-right py-2 pl-4 font-medium text-slate-500 text-xs uppercase tracking-wide">
                    Cost
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockModelUsage.map((row, index) => (
                  <tr
                    key={row.model}
                    className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: getModelColor(row.model, index),
                          }}
                        />
                        <span className="font-mono text-slate-700">
                          {row.model}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-600">
                      {row.runs.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-600">
                      {row.tokens.toLocaleString()}
                    </td>
                    <td className="py-2.5 pl-4 text-right font-medium text-slate-800">
                      ${row.cost.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200">
                  <td className="py-2.5 pr-4 font-medium text-slate-700">
                    Total
                  </td>
                  <td className="py-2.5 px-4 text-right font-medium text-slate-700">
                    {mockModelUsage
                      .reduce((s, r) => s + r.runs, 0)
                      .toLocaleString()}
                  </td>
                  <td className="py-2.5 px-4 text-right font-medium text-slate-700">
                    {mockModelUsage
                      .reduce((s, r) => s + r.tokens, 0)
                      .toLocaleString()}
                  </td>
                  <td className="py-2.5 pl-4 text-right font-bold text-slate-900">
                    ${mockModelUsage.reduce((s, r) => s + r.cost, 0).toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
