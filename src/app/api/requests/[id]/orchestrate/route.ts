import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { orchestrate } from "@/lib/orchestrator";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  ensureSeeded();
  const { id } = await params;

  try {
    const result = await orchestrate(id);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Orchestration failed" },
      { status: 400 }
    );
  }
}
