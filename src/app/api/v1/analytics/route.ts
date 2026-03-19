import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get("days") ?? "7", 10);

    const since = new Date();
    since.setDate(since.getDate() - days);

    const [totalRuns, completedRuns, failedRuns, allRuns] = await Promise.all([
      prisma.run.count({ where: { createdAt: { gte: since } } }),
      prisma.run.count({
        where: { createdAt: { gte: since }, status: "completed" },
      }),
      prisma.run.count({
        where: { createdAt: { gte: since }, status: "failed" },
      }),
      prisma.run.findMany({
        where: { createdAt: { gte: since } },
        select: {
          model: true,
          totalCost: true,
          totalTokens: true,
          latencyMs: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    // Aggregate cost and runs per day
    const dailyMap: Record<string, { cost: number; runs: number }> = {};
    for (const run of allRuns) {
      const date = run.createdAt.toISOString().split("T")[0];
      if (!dailyMap[date]) dailyMap[date] = { cost: 0, runs: 0 };
      dailyMap[date].cost += run.totalCost;
      dailyMap[date].runs += 1;
    }
    const costTrend = Object.entries(dailyMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, { cost, runs }]) => ({ date, cost, runs }));

    // Model comparison
    const modelMap: Record<
      string,
      { cost: number; runs: number; tokens: number }
    > = {};
    for (const run of allRuns) {
      const model = run.model ?? "unknown";
      if (!modelMap[model]) modelMap[model] = { cost: 0, runs: 0, tokens: 0 };
      modelMap[model].cost += run.totalCost;
      modelMap[model].runs += 1;
      modelMap[model].tokens += run.totalTokens;
    }
    const modelUsage = Object.entries(modelMap).map(
      ([model, { cost, runs, tokens }]) => ({ model, cost, runs, tokens })
    );

    const totalCost = allRuns.reduce((sum, r) => sum + r.totalCost, 0);
    const avgLatency =
      allRuns.length > 0
        ? allRuns.reduce((sum, r) => sum + r.latencyMs, 0) / allRuns.length
        : 0;
    const successRate =
      totalRuns > 0 ? (completedRuns / totalRuns) * 100 : 0;

    return NextResponse.json({
      data: {
        summary: {
          totalRuns,
          completedRuns,
          failedRuns,
          totalCost,
          avgLatency,
          successRate,
        },
        costTrend,
        modelUsage,
      },
    });
  } catch (error) {
    console.error("GET /api/v1/analytics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
