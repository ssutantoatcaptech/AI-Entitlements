import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { getCompanyContext } from "@/lib/repo";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  ensureSeeded();
  const { id } = await params;
  const context = getCompanyContext(id);
  if (!context) {
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
  }
  return NextResponse.json(context);
}
