"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDistanceToNow } from "date-fns";
import { mockRuns } from "@/lib/mock-data";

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

type TabValue = "all" | RunStatus;

export default function RunsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<TabValue>("all");

  const filtered = mockRuns.filter((run) => {
    const matchesSearch =
      run.name.toLowerCase().includes(search.toLowerCase()) ||
      (run.model ?? "").toLowerCase().includes(search.toLowerCase());
    const matchesTab = tab === "all" || run.status === tab;
    return matchesSearch && matchesTab;
  });

  const counts = {
    all: mockRuns.length,
    running: mockRuns.filter((r) => r.status === "running").length,
    completed: mockRuns.filter((r) => r.status === "completed").length,
    failed: mockRuns.filter((r) => r.status === "failed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Runs</h1>
        <p className="text-sm text-slate-500 mt-1">
          All agent runs across your workspace.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search runs or models..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white border-slate-200 text-sm"
          />
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as TabValue)}>
          <TabsList className="bg-slate-100 h-9">
            <TabsTrigger value="all" className="text-xs px-3 h-7">
              All
              <span className="ml-1.5 text-slate-400 font-normal">{counts.all}</span>
            </TabsTrigger>
            <TabsTrigger value="running" className="text-xs px-3 h-7">
              Running
              <span className="ml-1.5 text-slate-400 font-normal">{counts.running}</span>
            </TabsTrigger>
            <TabsTrigger value="completed" className="text-xs px-3 h-7">
              Completed
              <span className="ml-1.5 text-slate-400 font-normal">{counts.completed}</span>
            </TabsTrigger>
            <TabsTrigger value="failed" className="text-xs px-3 h-7">
              Failed
              <span className="ml-1.5 text-slate-400 font-normal">{counts.failed}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Table */}
      <Card className="border-slate-200">
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-400">
              No runs match your filters.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="text-xs text-slate-500 font-medium pl-6">Name</TableHead>
                  <TableHead className="text-xs text-slate-500 font-medium">Status</TableHead>
                  <TableHead className="text-xs text-slate-500 font-medium">Model</TableHead>
                  <TableHead className="text-xs text-slate-500 font-medium text-right">Tokens</TableHead>
                  <TableHead className="text-xs text-slate-500 font-medium text-right">Cost</TableHead>
                  <TableHead className="text-xs text-slate-500 font-medium text-right">Duration</TableHead>
                  <TableHead className="text-xs text-slate-500 font-medium text-right pr-6">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((run) => (
                  <TableRow
                    key={run.id}
                    className="border-slate-100 hover:bg-slate-50/60 cursor-pointer"
                    onClick={() => router.push(`/dashboard/runs/${run.id}`)}
                  >
                    <TableCell className="pl-6 font-medium text-slate-800 text-sm">
                      {run.name}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={run.status} />
                    </TableCell>
                    <TableCell className="text-sm text-slate-500 font-mono">
                      {run.model}
                    </TableCell>
                    <TableCell className="text-sm text-right text-slate-500">
                      {run.totalTokens.toLocaleString()}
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}
