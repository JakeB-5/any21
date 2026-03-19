import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const run = await prisma.run.findUnique({
      where: { id },
      include: {
        events: { orderBy: { createdAt: "asc" } },
        project: { select: { id: true, name: true } },
      },
    });

    if (!run) {
      return NextResponse.json({ error: "Run not found" }, { status: 404 });
    }

    return NextResponse.json({ data: run });
  } catch (error) {
    console.error("GET /api/v1/runs/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch run" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const {
      status,
      totalTokens,
      promptTokens,
      completionTokens,
      totalCost,
      latencyMs,
      metadata,
    } = body;

    const updateData: Record<string, unknown> = {};
    if (status !== undefined) {
      updateData.status = status;
      if (status === "completed" || status === "failed") {
        updateData.endedAt = new Date();
      }
    }
    if (totalTokens !== undefined) updateData.totalTokens = totalTokens;
    if (promptTokens !== undefined) updateData.promptTokens = promptTokens;
    if (completionTokens !== undefined)
      updateData.completionTokens = completionTokens;
    if (totalCost !== undefined) updateData.totalCost = totalCost;
    if (latencyMs !== undefined) updateData.latencyMs = latencyMs;
    if (metadata !== undefined) updateData.metadata = JSON.stringify(metadata);

    const run = await prisma.run.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ data: run });
  } catch (error) {
    console.error("PATCH /api/v1/runs/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update run" },
      { status: 500 }
    );
  }
}
