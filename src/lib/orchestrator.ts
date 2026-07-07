import {
  getRequestById,
  updateRequest,
  addAuditEntry,
  createAgentTask,
  getAgentTasks,
  updateAgentTask,
  getEntitlements,
  createAgentCommunication,
} from "./repo";
import type {
  RequestId,
  SystemId,
  AgentTask,
  EntitlementRequest,
} from "./types";

// ── System keyword mappings for deterministic parsing (Protolite) ──

const SYSTEM_KEYWORDS: Record<string, { systemId: SystemId; code: string }[]> = {
  wire: [
    { systemId: "sys-domestic-wire", code: "domestic_wire" },
    { systemId: "sys-international-wire", code: "international_wire" },
  ],
  "domestic wire": [{ systemId: "sys-domestic-wire", code: "domestic_wire" }],
  "international wire": [{ systemId: "sys-international-wire", code: "international_wire" }],
  ach: [{ systemId: "sys-ach", code: "ach" }],
  lockbox: [{ systemId: "sys-lockbox", code: "lockbox" }],
  rtp: [{ systemId: "sys-rtp", code: "rtp" }],
  "real-time payment": [{ systemId: "sys-rtp", code: "rtp" }],
  "real time payment": [{ systemId: "sys-rtp", code: "rtp" }],
  "cash management": [{ systemId: "sys-cash-mgmt", code: "cash_management" }],
  "account transfer": [{ systemId: "sys-cash-mgmt", code: "cash_management" }],
  "balance reporting": [{ systemId: "sys-cash-mgmt", code: "cash_management" }],
};

const REQUEST_TYPE_KEYWORDS = {
  add_access: ["add", "grant", "give", "needs access", "set up", "enable", "hired", "onboard"],
  remove_access: ["remove", "revoke", "disable", "left the company", "departed", "offboard", "terminate"],
  modify_limits: ["increase", "decrease", "modify", "change limit", "raise", "lower", "update limit"],
} as const;

export interface OrchestratorResult {
  identifiedSystems: { systemId: SystemId; code: string }[];
  requestType: string;
  agentTasks: AgentTask[];
  needsClarification: boolean;
}

/** Parse a request and identify which systems are involved (deterministic for Protolite). */
export function parseRequest(requestText: string): {
  systems: { systemId: SystemId; code: string }[];
  requestType: string;
  ambiguousWire: boolean;
} {
  const lower = requestText.toLowerCase();
  const systemSet = new Map<string, { systemId: SystemId; code: string }>();
  let ambiguousWire = false;

  // Check specific terms first (longer matches), then generic
  const sortedKeywords = Object.entries(SYSTEM_KEYWORDS).sort(
    ([a], [b]) => b.length - a.length
  );

  for (const [keyword, systems] of sortedKeywords) {
    if (lower.includes(keyword)) {
      // "wire" without domestic/international qualifier is ambiguous
      if (keyword === "wire" && !lower.includes("domestic") && !lower.includes("international")) {
        ambiguousWire = true;
      }
      for (const sys of systems) {
        systemSet.set(sys.systemId, sys);
      }
    }
  }

  // Determine request type
  let requestType = "add_access";
  for (const [type, keywords] of Object.entries(REQUEST_TYPE_KEYWORDS)) {
    if (keywords.some((k) => lower.includes(k))) {
      requestType = type;
      break;
    }
  }

  return {
    systems: Array.from(systemSet.values()),
    requestType,
    ambiguousWire,
  };
}

/** Run the full orchestration flow for a request. */
export async function orchestrate(requestId: RequestId): Promise<OrchestratorResult> {
  const request = getRequestById(requestId);
  if (!request) throw new Error("Request not found");

  // Update status
  updateRequest(requestId, { status: "orchestrating" });
  addAuditEntry(requestId, "orchestrator_started", "orchestrator", {
    request_text: request.request_text,
  });

  // Parse the request
  const { systems, requestType, ambiguousWire } = parseRequest(request.request_text);

  // If remove_access and no systems identified, find all user's systems
  let identifiedSystems = systems;
  if (requestType === "remove_access" && systems.length === 0) {
    const { getAllUserEntitlements } = await import("./repo");
    const userEntitlements = getAllUserEntitlements(request.target_user_id);
    const uniqueSystems = new Map<string, { systemId: SystemId; code: string }>();
    for (const ent of userEntitlements) {
      const { getSystemById } = await import("./repo");
      const sys = getSystemById(ent.system_id);
      if (sys) {
        uniqueSystems.set(sys.id, { systemId: sys.id, code: sys.code });
      }
    }
    identifiedSystems = Array.from(uniqueSystems.values());
  }

  // Update request with identified systems
  updateRequest(requestId, {
    request_type: requestType as EntitlementRequest["request_type"],
    identified_systems: identifiedSystems.map((s) => s.systemId),
  });

  addAuditEntry(requestId, "orchestrator_identified_systems", "orchestrator", {
    systems: identifiedSystems.map((s) => s.code),
    request_type: requestType,
    ambiguous_wire: ambiguousWire,
  });

  // Spawn agent tasks
  updateRequest(requestId, { status: "agents_working" });
  const agentTasks: AgentTask[] = [];

  for (const sys of identifiedSystems) {
    const task = createAgentTask({
      request_id: requestId,
      system_id: sys.systemId,
      status: "pending",
      current_state: null,
      proposed_changes: null,
      change_summary: null,
    });
    agentTasks.push(task);

    addAuditEntry(requestId, "agent_spawned", "orchestrator", {
      system_id: sys.systemId,
      system_code: sys.code,
      task_id: task.id,
    });
  }

  // Run each agent
  let needsClarification = false;
  for (const task of agentTasks) {
    const result = await runAgent(task, request, requestType, ambiguousWire);
    if (result.needsClarification) {
      needsClarification = true;
    }
  }

  // Update request status based on results
  if (needsClarification) {
    updateRequest(requestId, { status: "agents_working" });
  } else {
    updateRequest(requestId, { status: "awaiting_review" });
  }

  return { identifiedSystems, requestType, agentTasks: getAgentTasks(requestId), needsClarification };
}

/** Run a single system agent for a task. */
async function runAgent(
  task: AgentTask,
  request: EntitlementRequest,
  requestType: string,
  ambiguousWire: boolean
): Promise<{ needsClarification: boolean }> {
  updateAgentTask(task.id, { status: "analyzing" });

  addAuditEntry(request.id, "agent_lookup", task.system_id, {
    task_id: task.id,
    action: "Looking up existing entitlements",
  });

  // Look up current state
  const existing = getEntitlements(request.company_id, request.target_user_id, task.system_id);
  const currentState = existing.length > 0
    ? existing.map((e) => ({
        access_type: e.access_type,
        limits: e.limits,
        status: e.status,
      }))
    : null;

  updateAgentTask(task.id, { current_state: currentState as Record<string, unknown> | null });

  // Check if wire agent needs clarification
  if (
    ambiguousWire &&
    (task.system_id === "sys-domestic-wire" || task.system_id === "sys-international-wire") &&
    requestType === "modify_limits"
  ) {
    // Only ask on one of the wire agents (domestic)
    if (task.system_id === "sys-domestic-wire") {
      updateAgentTask(task.id, { status: "awaiting_clarification" });
      createAgentCommunication({
        agent_task_id: task.id,
        request_id: request.id,
        type: "question",
        sender: "Domestic Wire Agent",
        content:
          "The request mentions a wire limit change, but doesn't specify whether this is for domestic or international wires. Could you please clarify which wire type this limit change applies to?",
      });
      addAuditEntry(request.id, "agent_question_staged", task.system_id, {
        task_id: task.id,
        question: "Domestic or international wire?",
      });
      return { needsClarification: true };
    }
    // Skip the international wire agent for now (pending clarification)
    updateAgentTask(task.id, { status: "awaiting_clarification" });
    return { needsClarification: true };
  }

  // Stage changes based on request type
  const proposed = buildProposedChanges(task, request, requestType);
  updateAgentTask(task.id, {
    status: "changes_staged",
    proposed_changes: proposed.changes as Record<string, unknown>,
    change_summary: proposed.summary,
  });

  addAuditEntry(request.id, "agent_changes_staged", task.system_id, {
    task_id: task.id,
    summary: proposed.summary,
  });

  return { needsClarification: false };
}

function buildProposedChanges(
  task: AgentTask,
  request: EntitlementRequest,
  requestType: string
): { changes: Record<string, unknown>; summary: string } {
  const lower = request.request_text.toLowerCase();

  if (requestType === "remove_access") {
    return {
      changes: { action: "remove", access_type: null, limits: null },
      summary: `Remove all access from ${getSystemName(task.system_id)}`,
    };
  }

  if (requestType === "modify_limits") {
    const limitMatch = lower.match(/\$?([\d,]+)/);
    const newLimit = limitMatch ? parseInt(limitMatch[1].replace(/,/g, ""), 10) : 50000;
    const currentLimits = task.current_state as Array<{ limits: Record<string, number> }> | null;
    const currentLimit = currentLimits?.[0]?.limits?.transaction_limit ?? 0;

    return {
      changes: {
        action: "modify_limit",
        field: "transaction_limit",
        old_value: currentLimit,
        new_value: newLimit,
      },
      summary: `Change transaction limit from $${currentLimit.toLocaleString()} to $${newLimit.toLocaleString()} in ${getSystemName(task.system_id)}`,
    };
  }

  // add_access
  const defaultLimits = getDefaultLimits(task.system_id, lower);
  return {
    changes: {
      action: "add_access",
      access_type: defaultLimits.accessType,
      limits: defaultLimits.limits,
    },
    summary: `Grant ${defaultLimits.accessType} access in ${getSystemName(task.system_id)}${
      defaultLimits.limits ? ` with transaction limit $${Object.values(defaultLimits.limits)[0]?.toLocaleString()}` : ""
    }`,
  };
}

function getDefaultLimits(systemId: SystemId, requestText: string) {
  const limitMatch = requestText.match(/\$?([\d,]+)/);
  const specifiedLimit = limitMatch ? parseInt(limitMatch[1].replace(/,/g, ""), 10) : null;

  switch (systemId) {
    case "sys-domestic-wire":
      return {
        accessType: "send_receive",
        limits: { transaction_limit: specifiedLimit ?? 15000, daily_limit: specifiedLimit ? specifiedLimit * 3 : 50000 },
      };
    case "sys-international-wire":
      return {
        accessType: "send_receive",
        limits: { transaction_limit: specifiedLimit ?? 10000, daily_limit: specifiedLimit ? specifiedLimit * 3 : 40000 },
      };
    case "sys-ach":
      return {
        accessType: "originate_credit_debit",
        limits: { batch_limit: specifiedLimit ?? 100000, per_transaction: specifiedLimit ?? 25000 },
      };
    case "sys-lockbox":
      return { accessType: "image_data_access", limits: null };
    case "sys-rtp":
      return {
        accessType: "send_receive",
        limits: { per_transaction_limit: specifiedLimit ?? 25000 },
      };
    case "sys-cash-mgmt":
      return { accessType: "transfers_reporting", limits: null };
    default:
      return { accessType: "standard", limits: null };
  }
}

function getSystemName(systemId: SystemId): string {
  const names: Record<string, string> = {
    "sys-domestic-wire": "Domestic Wire Transfer System",
    "sys-international-wire": "International Wire Transfer System",
    "sys-ach": "ACH Payment System",
    "sys-lockbox": "Lockbox System",
    "sys-rtp": "Real-Time Payments (RTP) System",
    "sys-cash-mgmt": "Cash Management System",
  };
  return names[systemId] ?? systemId;
}

/** Handle a clarifying question response — re-run the agent with new context. */
export async function handleClarificationResponse(
  requestId: RequestId,
  taskId: string,
  response: string
): Promise<void> {
  const request = getRequestById(requestId);
  if (!request) throw new Error("Request not found");

  createAgentCommunication({
    agent_task_id: taskId,
    request_id: requestId,
    type: "response",
    sender: "customer",
    content: response,
  });

  addAuditEntry(requestId, "agent_response_received", "customer", {
    task_id: taskId,
    response,
  });

  const lower = response.toLowerCase();
  const tasks = getAgentTasks(requestId);

  // Determine which wire system the customer meant
  const isDomestic = lower.includes("domestic") || lower.includes("both");
  const isInternational = lower.includes("international") || lower.includes("both");

  for (const task of tasks) {
    if (task.status !== "awaiting_clarification") continue;

    if (task.system_id === "sys-domestic-wire" && isDomestic) {
      const proposed = buildProposedChanges(task, request, request.request_type ?? "modify_limits");
      updateAgentTask(task.id, {
        status: "changes_staged",
        proposed_changes: proposed.changes as Record<string, unknown>,
        change_summary: proposed.summary,
      });
      addAuditEntry(requestId, "agent_changes_staged", task.system_id, { summary: proposed.summary });
    } else if (task.system_id === "sys-domestic-wire" && !isDomestic) {
      updateAgentTask(task.id, {
        status: "changes_staged",
        proposed_changes: { action: "no_change", reason: "Customer specified international only" } as Record<string, unknown>,
        change_summary: "No changes needed — customer specified international wire only",
      });
    }

    if (task.system_id === "sys-international-wire" && isInternational) {
      const proposed = buildProposedChanges(task, request, request.request_type ?? "modify_limits");
      updateAgentTask(task.id, {
        status: "changes_staged",
        proposed_changes: proposed.changes as Record<string, unknown>,
        change_summary: proposed.summary,
      });
      addAuditEntry(requestId, "agent_changes_staged", task.system_id, { summary: proposed.summary });
    } else if (task.system_id === "sys-international-wire" && !isInternational) {
      updateAgentTask(task.id, {
        status: "changes_staged",
        proposed_changes: { action: "no_change", reason: "Customer specified domestic only" } as Record<string, unknown>,
        change_summary: "No changes needed — customer specified domestic wire only",
      });
    }
  }

  // Check if all tasks are now staged
  const updatedTasks = getAgentTasks(requestId);
  const allStaged = updatedTasks.every((t) => t.status === "changes_staged");
  if (allStaged) {
    updateRequest(requestId, { status: "awaiting_review" });
  }
}
