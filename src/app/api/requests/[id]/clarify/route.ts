import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { handleClarificationResponse } from "@/lib/orchestrator";
import { getAgentTasks, getAgentCommunications } from "@/lib/repo";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  ensureSeeded();
  const { id } = await params;
  const body = await req.json();
  const { task_id, response } = body;

  if (!task_id || !response) {
    return NextResponse.json(
      { error: "Missing task_id or response" },
      { status: 400 }
    );
  }

  try {
    await handleClarificationResponse(id, task_id, response);
    return NextResponse.json({
      tasks: getAgentTasks(id),
      communications: getAgentCommunications(id),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to process response" },
      { status: 400 }
    );
  }
}
