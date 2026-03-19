'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Brain,
  Wrench,
  Clock,
  Coins,
  Zap,
  BarChart3,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

import { mockRuns, mockTraceEvents } from '@/lib/mock-data'
import { TraceEvent } from '@/components/trace-event'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'

// Status badge styling
function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    completed: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    running: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20 animate-pulse',
    failed: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
  }
  const labels: Record<string, string> = {
    completed: 'Completed',
    running: 'Running',
    failed: 'Failed',
  }
  return (
    <Badge className={`border text-xs ${styles[status] ?? ''}`}>
      {labels[status] ?? status}
    </Badge>
  )
}

function formatDuration(ms: number): string {
  if (ms >= 60000) return `${Math.floor(ms / 60000)}m ${Math.floor((ms % 60000) / 1000)}s`
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)}s`
  return `${ms}ms`
}

function formatCost(cost: number): string {
  return `$${cost.toFixed(4)}`
}

// Metrics tab sub-components
function TokenBreakdownCard({ run }: { run: typeof mockRuns[0] }) {
  const promptPct = Math.round((run.promptTokens / run.totalTokens) * 100)
  const completionPct = 100 - promptPct

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Brain className="size-4 text-blue-500" />
          Token Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Prompt tokens</span>
            <span className="font-mono font-medium">{run.promptTokens.toLocaleString()}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-blue-500"
              style={{ width: `${promptPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Completion tokens</span>
            <span className="font-mono font-medium">{run.completionTokens.toLocaleString()}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-purple-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between text-sm font-medium">
            <span>Total tokens</span>
            <span className="font-mono">{run.totalTokens.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function CostPerStepChart({ events }: { events: typeof mockTraceEvents }) {
  const data = events
    .filter((e) => e.cost > 0)
    .map((e) => ({
      name: e.name.length > 18 ? e.name.slice(0, 18) + '…' : e.name,
      cost: parseFloat(e.cost.toFixed(4)),
      type: e.type,
    }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Coins className="size-4 text-amber-500" />
          Cost per Step
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              className="fill-muted-foreground"
            />
            <YAxis
              tickFormatter={(v) => `$${v}`}
              tick={{ fontSize: 11 }}
              className="fill-muted-foreground"
            />
            <Tooltip
              formatter={(value) => [`$${Number(value ?? 0).toFixed(4)}`, 'Cost']}
              contentStyle={{
                fontSize: 12,
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 8,
              }}
            />
            <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
              {data.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.type === 'llm' ? '#3b82f6' : '#14b8a6'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-sm bg-blue-500" />
            LLM call
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-sm bg-teal-500" />
            Tool call
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

function LatencyWaterfallChart({ events }: { events: typeof mockTraceEvents }) {
  // Compute cumulative start offsets for waterfall
  let offset = 0
  const data = events.map((e) => {
    const item = {
      name: e.name.length > 16 ? e.name.slice(0, 16) + '…' : e.name,
      offset,
      latency: e.latencyMs,
      type: e.type,
    }
    offset += e.latencyMs
    return item
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Zap className="size-4 text-yellow-500" />
          Latency Waterfall
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 4, right: 16, left: 4, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
            <XAxis
              type="number"
              tickFormatter={(v) => `${v}ms`}
              tick={{ fontSize: 11 }}
              className="fill-muted-foreground"
            />
            <YAxis
              type="category"
              dataKey="name"
              width={110}
              tick={{ fontSize: 11 }}
              className="fill-muted-foreground"
            />
            <Tooltip
              formatter={(value, name) => {
                if (name === 'latency') return [`${Number(value ?? 0)}ms`, 'Duration']
                return [Number(value ?? 0), String(name)]
              }}
              contentStyle={{
                fontSize: 12,
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 8,
              }}
            />
            {/* Invisible offset bar to create waterfall effect */}
            <Bar dataKey="offset" stackId="a" fill="transparent" />
            <Bar dataKey="latency" stackId="a" radius={[0, 4, 4, 0]}>
              {data.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.type === 'llm' ? '#3b82f6' : '#14b8a6'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default function RunDetailPage() {
  const { id } = useParams<{ id: string }>()
  const run = mockRuns.find((r) => r.id === id)

  if (!run) return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Run not found</p>
    </div>
  )

  // Associate trace events with this run (all use mockTraceEvents for demo)
  const events = mockTraceEvents

  const llmEvents = events.filter((e) => e.type === 'llm')
  const toolEvents = events.filter((e) => e.type === 'tool')

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav bar */}
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-6 py-3">
          <Link href="/dashboard/runs" className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
            <ArrowLeft className="size-4" />
            Runs
          </Link>
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium truncate">{run.name}</span>
          <StatusBadge status={run.status} />
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{run.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Run ID: {run.id}</p>
        </div>

        {/* Metadata row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <Card size="sm">
            <CardContent className="flex flex-col gap-1 py-3">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Brain className="size-3" /> Model
              </span>
              <span className="font-mono text-sm font-medium truncate">{run.model}</span>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col gap-1 py-3">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Coins className="size-3" /> Total Cost
              </span>
              <span className="font-mono text-sm font-medium">{formatCost(run.totalCost)}</span>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col gap-1 py-3">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <BarChart3 className="size-3" /> Tokens
              </span>
              <span className="font-mono text-sm font-medium">{run.totalTokens.toLocaleString()}</span>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col gap-1 py-3">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="size-3" /> Duration
              </span>
              <span className="font-mono text-sm font-medium">{formatDuration(run.latencyMs)}</span>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col gap-1 py-3">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Zap className="size-3" /> Started
              </span>
              <span className="text-sm font-medium">
                {run.startedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="trace">
          <TabsList>
            <TabsTrigger value="trace">
              Trace
              <Badge className="ml-1.5 bg-muted text-muted-foreground border-0 text-[10px] h-4 px-1">
                {events.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="raw">Raw</TabsTrigger>
          </TabsList>

          {/* Trace Tab */}
          <TabsContent value="trace" className="mt-4">
            {/* Summary bar */}
            <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Brain className="size-3.5 text-blue-500" />
                <strong className="text-foreground">{llmEvents.length}</strong> LLM calls
              </span>
              <span className="flex items-center gap-1.5">
                <Wrench className="size-3.5 text-teal-500" />
                <strong className="text-foreground">{toolEvents.length}</strong> tool calls
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                Total {formatDuration(run.latencyMs)}
              </span>
            </div>

            {/* Event list */}
            <div>
              {events.map((event, index) => (
                <TraceEvent
                  key={event.id}
                  event={event as Parameters<typeof TraceEvent>[0]['event']}
                  index={index}
                  isLast={index === events.length - 1}
                />
              ))}
            </div>
          </TabsContent>

          {/* Metrics Tab */}
          <TabsContent value="metrics" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <TokenBreakdownCard run={run} />
              <CostPerStepChart events={events} />
              <div className="md:col-span-2">
                <LatencyWaterfallChart events={events} />
              </div>
            </div>
          </TabsContent>

          {/* Raw Tab */}
          <TabsContent value="raw" className="mt-4">
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="text-sm text-muted-foreground">
                  Raw event data — {events.length} events
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <pre className="max-h-[600px] overflow-auto p-4 text-xs leading-relaxed text-foreground/80 font-mono">
                  {JSON.stringify(
                    events.map((e) => ({
                      ...e,
                      createdAt: e.createdAt.toISOString(),
                    })),
                    null,
                    2
                  )}
                </pre>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
