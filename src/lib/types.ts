// ── Core ID types ──
export type CompanyId = string;
export type UserId = string;
export type SystemId = string;
export type RequestId = string;
export type EntitlementId = string;

// ── Banking Systems ──
export interface BankingSystem {
  id: SystemId;
  name: string;
  code: string;
  description: string;
  is_active: boolean;
}

// ── MDM: Companies ──
export interface Company {
  id: CompanyId;
  name: string;
  industry: string;
  rm_id: string | null;
  rm_name: string | null;
  created_at: string;
}

// ── MDM: Company Users ──
export interface CompanyUser {
  id: UserId;
  company_id: CompanyId;
  name: string;
  role: string;
  email: string;
  is_authorized_signer: boolean;
  status: "active" | "inactive";
}

// ── MDM: Company Products ──
export interface CompanyProduct {
  company_id: CompanyId;
  system_id: SystemId;
  is_active: boolean;
  enrolled_date: string;
}

// ── MDM: Company Routing Rules ──
export type RoutingRuleType =
  | "require_rm_approval"
  | "require_dual_approval"
  | "block_product"
  | "limit_ceiling";

export interface CompanyRoutingRule {
  id: string;
  company_id: CompanyId;
  rule_type: RoutingRuleType;
  condition: string;
  action: string;
}

// ── Entitlements (per-system) ──
export interface Entitlement {
  id: EntitlementId;
  system_id: SystemId;
  company_id: CompanyId;
  user_id: UserId;
  access_type: string;
  limits: Record<string, number> | null;
  is_temporary: boolean;
  effective_until: string | null;
  original_value: Record<string, number> | null;
  status: "active" | "pending" | "removed";
  created_at: string;
  updated_at: string;
}

// ── Requests ──
export type RequestStatus =
  | "submitted"
  | "idv_in_progress"
  | "idv_passed"
  | "idv_failed"
  | "fraud_in_progress"
  | "fraud_cleared"
  | "fraud_flagged"
  | "orchestrating"
  | "agents_working"
  | "awaiting_review"
  | "awaiting_rm_approval"
  | "approved"
  | "rejected"
  | "provisioning"
  | "provisioned"
  | "failed";

export type RequestType =
  | "add_access"
  | "remove_access"
  | "modify_limits"
  | "multi_product_onboarding";

export interface EntitlementRequest {
  id: RequestId;
  company_id: CompanyId;
  requestor_id: UserId;
  target_user_id: UserId;
  request_text: string;
  request_type: RequestType | null;
  status: RequestStatus;
  idv_result: "pass" | "fail" | null;
  fraud_result: "clear" | "flagged" | "blocked" | null;
  identified_systems: SystemId[];
  approved_by: string | null;
  rejection_reason: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// ── Agent Tasks ──
export type AgentTaskStatus =
  | "pending"
  | "analyzing"
  | "awaiting_clarification"
  | "changes_staged"
  | "approved"
  | "rejected"
  | "provisioned"
  | "failed";

export interface AgentTask {
  id: string;
  request_id: RequestId;
  system_id: SystemId;
  status: AgentTaskStatus;
  current_state: Record<string, unknown> | null;
  proposed_changes: Record<string, unknown> | null;
  change_summary: string | null;
  created_at: string;
  updated_at: string;
}

// ── Agent Communications ──
export type CommunicationType =
  | "question"
  | "response"
  | "human_override"
  | "notification";

export interface AgentCommunication {
  id: string;
  agent_task_id: string;
  request_id: RequestId;
  type: CommunicationType;
  sender: string;
  content: string;
  created_at: string;
}

// ── Audit Log ──
export type AuditAction =
  | "request_submitted"
  | "idv_started"
  | "idv_completed"
  | "fraud_started"
  | "fraud_completed"
  | "orchestrator_started"
  | "orchestrator_identified_systems"
  | "agent_spawned"
  | "agent_lookup"
  | "agent_question_staged"
  | "agent_question_sent"
  | "agent_response_received"
  | "agent_changes_staged"
  | "human_approved"
  | "human_rejected"
  | "rm_escalated"
  | "rm_approved"
  | "rm_rejected"
  | "provisioning_started"
  | "provisioning_write"
  | "provisioning_completed"
  | "crm_write"
  | "request_completed";

export interface AuditLogEntry {
  id: string;
  request_id: RequestId;
  action: AuditAction;
  actor: string;
  details: Record<string, unknown> | null;
  created_at: string;
}

// ── CRM Records ──
export interface CrmRecord {
  id: string;
  request_id: RequestId;
  company_id: CompanyId;
  summary: string;
  changes: Record<string, unknown>;
  created_at: string;
}
