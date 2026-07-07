import { NextResponse } from "next/server";
import { getStore, loadStore } from "@/lib/store";
import { SEED_DATA } from "@/lib/seed";
import {
  getRequestById,
  updateRequest,
  getAgentTasks,
  updateAgentTask,
  getEntitlements,
  createEntitlement,
  updateEntitlement,
  addAuditEntry,
  getAuditLog,
  getAgentCommunications,
  getCompanyContext,
} from "@/lib/repo";

function ensureSeeded() {
  const store = getStore();
  if (store.banking_systems.length === 0) {
    loadStore(SEED_DATA);
  }
}

/** POST /api/requests/[id]/approve — Approve staged changes and provision */
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  ensureSeeded();
  const { id } = await params;
  const body = await req.json();
  const { action, approved_by, rejection_reason } = body;

  const request = getRequestById(id);
  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  if (action === "reject") {
    updateRequest(id, {
      status: "rejected",
      approved_by: approved_by || "Bank Colleague",
      rejection_reason: rejection_reason || "Rejected by reviewer",
    });
    addAuditEntry(id, "human_rejected", approved_by || "Bank Colleague", {
      reason: rejection_reason,
    });
    return NextResponse.json({ status: "rejected" });
  }

  // Approve and provision
  updateRequest(id, {
    status: "approved",
    approved_by: approved_by || "Bank Colleague",
  });
  addAuditEntry(id, "human_approved", approved_by || "Bank Colleague", {});

  // Provision each agent task
  updateRequest(id, { status: "provisioning" });
  addAuditEntry(id, "provisioning_started", "system", {});

  const tasks = getAgentTasks(id);
  for (const task of tasks) {
    if (task.status !== "changes_staged") continue;

    const changes = task.proposed_changes as Record<string, unknown> | null;
    if (!changes || changes.action === "no_change") {
      updateAgentTask(task.id, { status: "provisioned" });
      continue;
    }

    if (changes.action === "add_access") {
      createEntitlement({
        system_id: task.system_id,
        company_id: request.company_id,
        user_id: request.target_user_id,
        access_type: (changes.access_type as string) || "standard",
        limits: (changes.limits as Record<string, number>) || null,
        is_temporary: false,
        effective_until: null,
        original_value: null,
        status: "active",
      });
    } else if (changes.action === "modify_limit") {
      const existing = getEntitlements(
        request.company_id,
        request.target_user_id,
        task.system_id
      );
      if (existing.length > 0) {
        const ent = existing[0];
        const newLimits: Record<string, number> = { ...(ent.limits ?? {}) };
        const field = changes.field as string;
        newLimits[field] = changes.new_value as number;
        updateEntitlement(ent.id, { limits: newLimits });
      }
    } else if (changes.action === "remove") {
      const existing = getEntitlements(
        request.company_id,
        request.target_user_id,
        task.system_id
      );
      for (const ent of existing) {
        updateEntitlement(ent.id, { status: "removed" });
      }
    }

    addAuditEntry(id, "provisioning_write", task.system_id, {
      task_id: task.id,
      action: changes.action,
    });

    updateAgentTask(task.id, { status: "provisioned" });
  }

  updateRequest(id, { status: "provisioned" });
  addAuditEntry(id, "provisioning_completed", "system", {});
  addAuditEntry(id, "request_completed", "system", {});

  return NextResponse.json({ status: "provisioned" });
}

/** GET /api/requests/[id]/approve — Get full request detail for review */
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

  const tasks = getAgentTasks(id);
  const communications = getAgentCommunications(id);
  const auditLog = getAuditLog(id);
  const companyContext = getCompanyContext(request.company_id);

  return NextResponse.json({
    request,
    tasks,
    communications,
    auditLog,
    companyContext,
  });
}
