import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { getRequestById } from "@/lib/repo";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  ensureSeeded();
  const { id } = await params;
  const request = getRequestById(id);
  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }
  return NextResponse.json(request);
}
