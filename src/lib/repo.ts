import { getStore } from "./store";
import type {
  Company,
  CompanyId,
  CompanyUser,
  CompanyProduct,
  CompanyRoutingRule,
  BankingSystem,
  SystemId,
  Entitlement,
  EntitlementRequest,
  RequestId,
  AgentTask,
  AgentCommunication,
  AuditLogEntry,
  AuditAction,
  CrmRecord,
  UserId,
} from "./types";

function uuid(): string {
  return crypto.randomUUID();
}

function now(): string {
  return new Date().toISOString();
}

// ── Companies ──

export function getCompanies(): Company[] {
  return getStore().companies;
}

export function getCompanyById(id: CompanyId): Company | undefined {
  return getStore().companies.find((c) => c.id === id);
}

export function getCompanyByName(name: string): Company | undefined {
  return getStore().companies.find(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );
}

// ── Company Users ──

export function getCompanyUsers(companyId: CompanyId): CompanyUser[] {
  return getStore().company_users.filter((u) => u.company_id === companyId);
}

export function getAuthorizedSigners(companyId: CompanyId): CompanyUser[] {
  return getStore().company_users.filter(
    (u) => u.company_id === companyId && u.is_authorized_signer
  );
}

export function getUserById(userId: UserId): CompanyUser | undefined {
  return getStore().company_users.find((u) => u.id === userId);
}

// ── Company Products ──

export function getCompanyProducts(companyId: CompanyId): CompanyProduct[] {
  return getStore().company_products.filter((p) => p.company_id === companyId);
}

// ── Company Routing Rules ──

export function getCompanyRoutingRules(
  companyId: CompanyId
): CompanyRoutingRule[] {
  return getStore().company_routing_rules.filter(
    (r) => r.company_id === companyId
  );
}

// ── Banking Systems ──

export function getBankingSystems(): BankingSystem[] {
  return getStore().banking_systems;
}

export function getSystemById(id: SystemId): BankingSystem | undefined {
  return getStore().banking_systems.find((s) => s.id === id);
}

export function getSystemByCode(code: string): BankingSystem | undefined {
  return getStore().banking_systems.find((s) => s.code === code);
}

// ── Entitlements ──

export function getEntitlements(
  companyId: CompanyId,
  userId: UserId,
  systemId?: SystemId
): Entitlement[] {
  return getStore().entitlements.filter(
    (e) =>
      e.company_id === companyId &&
      e.user_id === userId &&
      e.status === "active" &&
      (systemId ? e.system_id === systemId : true)
  );
}

export function getAllUserEntitlements(userId: UserId): Entitlement[] {
  return getStore().entitlements.filter(
    (e) => e.user_id === userId && e.status === "active"
  );
}

export function createEntitlement(
  data: Omit<Entitlement, "id" | "created_at" | "updated_at">
): Entitlement {
  const entitlement: Entitlement = {
    ...data,
    id: uuid(),
    created_at: now(),
    updated_at: now(),
  };
  getStore().entitlements.push(entitlement);
  return entitlement;
}

export function updateEntitlement(
  id: string,
  updates: Partial<Entitlement>
): Entitlement | undefined {
  const store = getStore();
  const idx = store.entitlements.findIndex((e) => e.id === id);
  if (idx === -1) return undefined;
  store.entitlements[idx] = {
    ...store.entitlements[idx],
    ...updates,
    updated_at: now(),
  };
  return store.entitlements[idx];
}

// ── Requests ──

export function getRequests(): EntitlementRequest[] {
  return getStore().requests;
}

export function getRequestById(
  id: RequestId
): EntitlementRequest | undefined {
  return getStore().requests.find((r) => r.id === id);
}

export function createRequest(
  data: Omit<EntitlementRequest, "id" | "created_at" | "updated_at">
): EntitlementRequest {
  const request: EntitlementRequest = {
    ...data,
    id: uuid(),
    created_at: now(),
    updated_at: now(),
  };
  getStore().requests.push(request);
  return request;
}

export function updateRequest(
  id: RequestId,
  updates: Partial<EntitlementRequest>
): EntitlementRequest | undefined {
  const store = getStore();
  const idx = store.requests.findIndex((r) => r.id === id);
  if (idx === -1) return undefined;
  store.requests[idx] = {
    ...store.requests[idx],
    ...updates,
    updated_at: now(),
  };
  return store.requests[idx];
}

// ── Agent Tasks ──

export function getAgentTasks(requestId: RequestId): AgentTask[] {
  return getStore().agent_tasks.filter((t) => t.request_id === requestId);
}

export function getAgentTask(id: string): AgentTask | undefined {
  return getStore().agent_tasks.find((t) => t.id === id);
}

export function createAgentTask(
  data: Omit<AgentTask, "id" | "created_at" | "updated_at">
): AgentTask {
  const task: AgentTask = {
    ...data,
    id: uuid(),
    created_at: now(),
    updated_at: now(),
  };
  getStore().agent_tasks.push(task);
  return task;
}

export function updateAgentTask(
  id: string,
  updates: Partial<AgentTask>
): AgentTask | undefined {
  const store = getStore();
  const idx = store.agent_tasks.findIndex((t) => t.id === id);
  if (idx === -1) return undefined;
  store.agent_tasks[idx] = {
    ...store.agent_tasks[idx],
    ...updates,
    updated_at: now(),
  };
  return store.agent_tasks[idx];
}

// ── Agent Communications ──

export function getAgentCommunications(
  requestId: RequestId
): AgentCommunication[] {
  return getStore().agent_communications.filter(
    (c) => c.request_id === requestId
  );
}

export function createAgentCommunication(
  data: Omit<AgentCommunication, "id" | "created_at">
): AgentCommunication {
  const comm: AgentCommunication = {
    ...data,
    id: uuid(),
    created_at: now(),
  };
  getStore().agent_communications.push(comm);
  return comm;
}

// ── Audit Log ──

export function getAuditLog(requestId: RequestId): AuditLogEntry[] {
  return getStore()
    .audit_log.filter((e) => e.request_id === requestId)
    .sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
}

export function addAuditEntry(
  requestId: RequestId,
  action: AuditAction,
  actor: string,
  details?: Record<string, unknown>
): AuditLogEntry {
  const entry: AuditLogEntry = {
    id: uuid(),
    request_id: requestId,
    action,
    actor,
    details: details ?? null,
    created_at: now(),
  };
  getStore().audit_log.push(entry);
  return entry;
}

// ── CRM Records ──

export function createCrmRecord(
  data: Omit<CrmRecord, "id" | "created_at">
): CrmRecord {
  const record: CrmRecord = {
    ...data,
    id: uuid(),
    created_at: now(),
  };
  getStore().crm_records.push(record);
  return record;
}

// ── MDM Context (compound query) ──

export interface MdmContext {
  company: Company;
  users: CompanyUser[];
  authorizedSigners: CompanyUser[];
  products: CompanyProduct[];
  routingRules: CompanyRoutingRule[];
  systems: BankingSystem[];
}

export function getCompanyContext(companyId: CompanyId): MdmContext | null {
  const company = getCompanyById(companyId);
  if (!company) return null;

  const products = getCompanyProducts(companyId);
  const systemIds = products.filter((p) => p.is_active).map((p) => p.system_id);
  const allSystems = getBankingSystems();
  const systems = allSystems.filter((s) => systemIds.includes(s.id));

  return {
    company,
    users: getCompanyUsers(companyId),
    authorizedSigners: getAuthorizedSigners(companyId),
    products,
    routingRules: getCompanyRoutingRules(companyId),
    systems,
  };
}
