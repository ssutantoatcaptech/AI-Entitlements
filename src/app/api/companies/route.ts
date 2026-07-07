import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { getCompanies } from "@/lib/repo";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

export async function GET() {
  ensureSeeded();
  const companies = getCompanies();
  return NextResponse.json(companies);
}
