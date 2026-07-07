import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import { createRequest, addAuditEntry } from "@/lib/repo";
import type { RequestStatus } from "@/lib/types";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

export async function POST(req: Request) {
  ensureSeeded();

  const body = await req.json();
  const { company_id, requestor_id, target_user_id, request_text } = body;

  if (!company_id || !requestor_id || !target_user_id || !request_text) {
    return NextResponse.json(
      { error: "Missing required fields: company_id, requestor_id, target_user_id, request_text" },
      { status: 400 }
    );
  }

  const request = createRequest({
    company_id,
    requestor_id,
    target_user_id,
    request_text,
    request_type: null,
    status: "submitted" as RequestStatus,
    idv_result: null,
    fraud_result: null,
    identified_systems: [],
    approved_by: null,
    rejection_reason: null,
    notes: null,
  });

  addAuditEntry(request.id, "request_submitted", "system", {
    company_id,
    requestor_id,
    target_user_id,
    request_text,
  });

  return NextResponse.json(request, { status: 201 });
}

export async function GET() {
  ensureSeeded();
  const { getRequests } = await import("@/lib/repo");
  return NextResponse.json(getRequests());
}
