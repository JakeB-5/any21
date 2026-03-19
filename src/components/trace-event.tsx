'use client'

import { useState } from 'react'
import { Brain, Wrench, ChevronDown, ChevronRight, Clock, Coins } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type TraceEventData = {
  id: string
  type: 'llm' | 'tool'
  name: string
  model?: string
  input: string
  output: string
  tokens: number
  cost: number
  latencyMs: number
  level: number
  createdAt: Date
}

type TraceEventProps = {
  event: TraceEventData
  index: number
  isLast: boolean
}

function formatLatency(ms: number): string {
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)}s`
  return `${ms}ms`
}

function formatCost(cost: number): string {
  if (cost === 0) return '$0.00'
  return `$${cost.toFixed(4)}`
}

function formatTokens(tokens: number): string {
  if (tokens === 0) return '—'
  return tokens.toLocaleString()
}

function tryFormatJSON(str: string): string {
  try {
    return JSON.stringify(JSON.parse(str), null, 2)
  } catch {
    return str
  }
}

export function TraceEvent({ event, index, isLast }: TraceEventProps) {
  const [expanded, setExpanded] = useState(false)

  const isLLM = event.type === 'llm'
  const isTool = event.type === 'tool'

  const accentColor = isLLM
    ? 'border-blue-500/40 bg-blue-500/5'
    : 'border-teal-500/40 bg-teal-500/5'

  const iconBg = isLLM
    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
    : 'bg-teal-500/10 text-teal-600 dark:text-teal-400'

  const badgeClass = isLLM
    ? 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20'
    : 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20'

  return (
    <div className="relative flex gap-3">
      {/* Timeline connector */}
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2',
            isLLM
              ? 'border-blue-500/50 bg-blue-500/10'
              : 'border-teal-500/50 bg-teal-500/10'
          )}
        >
          {isLLM ? (
            <Brain className="size-3.5 text-blue-600 dark:text-blue-400" />
          ) : (
            <Wrench className="size-3.5 text-teal-600 dark:text-teal-400" />
          )}
        </div>
        {!isLast && (
          <div className="mt-1 w-px flex-1 bg-gradient-to-b from-border to-transparent" />
        )}
      </div>

      {/* Event card */}
      <div className="mb-4 flex-1">
        <Card
          className={cn(
            'cursor-pointer border transition-all duration-200 hover:shadow-md',
            accentColor,
            expanded && 'shadow-md'
          )}
          onClick={() => setExpanded(!expanded)}
        >
          <CardContent className="p-0">
            {/* Summary row */}
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {expanded ? (
                  <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
                )}
                <span className="truncate text-sm font-medium">{event.name}</span>
                <Badge
                  className={cn('shrink-0 border text-[10px] uppercase tracking-wide', badgeClass)}
                >
                  {event.type}
                </Badge>
                {event.model && (
                  <span className="hidden truncate text-xs text-muted-foreground sm:inline">
                    {event.model}
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                {event.tokens > 0 && (
                  <span className="hidden items-center gap-1 sm:flex">
                    <span className="font-mono">{formatTokens(event.tokens)}</span>
                    <span className="text-muted-foreground/60">tok</span>
                  </span>
                )}
                {event.cost > 0 && (
                  <span className="hidden items-center gap-1 sm:flex">
                    <Coins className="size-3" />
                    <span className="font-mono">{formatCost(event.cost)}</span>
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Clock className="size-3" />
                  <span className="font-mono">{formatLatency(event.latencyMs)}</span>
                </span>
              </div>
            </div>

            {/* Expanded content */}
            {expanded && (
              <div className="border-t px-4 pb-4 pt-3" onClick={(e) => e.stopPropagation()}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {/* Input */}
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Input
                      </span>
                    </div>
                    <pre className="max-h-48 overflow-auto rounded-lg bg-muted/50 p-3 text-xs leading-relaxed text-foreground/80 font-mono whitespace-pre-wrap break-all">
                      {tryFormatJSON(event.input)}
                    </pre>
                  </div>

                  {/* Output */}
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500/60" />
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Output
                      </span>
                    </div>
                    <pre className="max-h-48 overflow-auto rounded-lg bg-muted/50 p-3 text-xs leading-relaxed text-foreground/80 font-mono whitespace-pre-wrap break-all">
                      {tryFormatJSON(event.output)}
                    </pre>
                  </div>
                </div>

                {/* Footer stats for mobile / detail */}
                <div className="mt-3 flex flex-wrap gap-4 border-t pt-3 text-xs text-muted-foreground">
                  {event.model && (
                    <span>
                      <span className="font-medium text-foreground/60">Model: </span>
                      {event.model}
                    </span>
                  )}
                  {event.tokens > 0 && (
                    <span>
                      <span className="font-medium text-foreground/60">Tokens: </span>
                      {formatTokens(event.tokens)}
                    </span>
                  )}
                  {event.cost > 0 && (
                    <span>
                      <span className="font-medium text-foreground/60">Cost: </span>
                      {formatCost(event.cost)}
                    </span>
                  )}
                  <span>
                    <span className="font-medium text-foreground/60">Latency: </span>
                    {formatLatency(event.latencyMs)}
                  </span>
                  <span>
                    <span className="font-medium text-foreground/60">Time: </span>
                    {event.createdAt.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
