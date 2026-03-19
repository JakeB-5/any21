import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const run = await prisma.run.findUnique({ where: { id } });
    if (!run) {
      return NextResponse.json({ error: "Run not found" }, { status: 404 });
    }

    const events = await prisma.event.findMany({
      where: { runId: id },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ data: events });
  } catch (error) {
    console.error("GET /api/v1/runs/[id]/events error:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const run = await prisma.run.findUnique({ where: { id } });
    if (!run) {
      return NextResponse.json({ error: "Run not found" }, { status: 404 });
    }

    const {
      type,
      name,
      input,
      output,
      model,
      tokens,
      cost,
      latencyMs,
      parentId,
      level,
    } = body;

    if (!type) {
      return NextResponse.json(
        { error: "Event type is required" },
        { status: 400 }
      );
    }

    const event = await prisma.event.create({
      data: {
        runId: id,
        type,
        name,
        input: typeof input === "object" ? JSON.stringify(input) : input,
        output: typeof output === "object" ? JSON.stringify(output) : output,
        model,
        tokens: tokens ?? 0,
        cost: cost ?? 0,
        latencyMs: latencyMs ?? 0,
        parentId,
        level: level ?? 0,
      },
    });

    return NextResponse.json({ data: event }, { status: 201 });
  } catch (error) {
    console.error("POST /api/v1/runs/[id]/events error:", error);
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    );
  }
}
