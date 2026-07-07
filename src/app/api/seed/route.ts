import { loadStore, resetStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { NextResponse } from "next/server";

export async function POST() {
  resetStore();
  loadStore(SEED_DATA);
  return NextResponse.json({
    success: true,
    summary: {
      banking_systems: SEED_DATA.banking_systems.length,
      companies: SEED_DATA.companies.length,
      company_users: SEED_DATA.company_users.length,
      company_products: SEED_DATA.company_products.length,
      company_routing_rules: SEED_DATA.company_routing_rules.length,
      entitlements: SEED_DATA.entitlements.length,
    },
  });
}

export async function GET() {
  // Auto-seed on first GET if store is empty
  const { getStore } = await import("@/lib/store");
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
  return NextResponse.json({
    seeded: true,
    summary: {
      banking_systems: store.banking_systems.length,
      companies: store.companies.length,
      company_users: store.company_users.length,
      entitlements: store.entitlements.length,
    },
  });
}
