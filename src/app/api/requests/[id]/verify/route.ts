import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { getRequestById, updateRequest, addAuditEntry } from "@/lib/repo";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

/**
 * POST /api/requests/[id]/verify
 * Runs simulated IDV and fraud check for a request.
 * In Protolite, both always pass.
 */
export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  ensureSeeded();
  const { id } = await params;
  const request = getRequestById(id);

  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  if (request.status !== "submitted") {
    return NextResponse.json(
      { error: "Request has already been verified" },
      { status: 400 }
    );
  }

  // Step 1: IDV
  updateRequest(id, { status: "idv_in_progress" });
  addAuditEntry(id, "idv_started", "system", {
    provider: "LexisNexis Risk Solutions",
  });

  // Simulated IDV pass
  updateRequest(id, { status: "idv_passed", idv_result: "pass" });
  addAuditEntry(id, "idv_completed", "LexisNexis", {
    result: "pass",
    confidence: 0.98,
    verification_method: "document_and_biometric",
  });

  // Step 2: Fraud Check
  updateRequest(id, { status: "fraud_in_progress" });
  addAuditEntry(id, "fraud_started", "system", {
    provider: "Featurespace ARIC",
  });

  // Simulated fraud clear
  updateRequest(id, { status: "fraud_cleared", fraud_result: "clear" });
  addAuditEntry(id, "fraud_completed", "Featurespace", {
    result: "clear",
    risk_score: 0.02,
    signals_checked: ["unusual_entitlement_pattern", "velocity_check", "geo_anomaly"],
    flags: [],
  });

  const updated = getRequestById(id);
  return NextResponse.json({
    request: updated,
    verification: {
      idv: {
        provider: "LexisNexis Risk Solutions",
        result: "pass",
        confidence: 0.98,
      },
      fraud: {
        provider: "Featurespace ARIC",
        result: "clear",
        risk_score: 0.02,
      },
    },
  });
}
