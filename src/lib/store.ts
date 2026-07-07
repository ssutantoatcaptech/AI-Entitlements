import type {
  BankingSystem,
  Company,
  CompanyUser,
  CompanyProduct,
  CompanyRoutingRule,
  Entitlement,
  EntitlementRequest,
  AgentTask,
  AgentCommunication,
  AuditLogEntry,
  CrmRecord,
} from "./types";

/** In-memory data store for the demo. Replaces Supabase when credentials are not configured. */
export interface DataStore {
  banking_systems: BankingSystem[];
  companies: Company[];
  company_users: CompanyUser[];
  company_products: CompanyProduct[];
  company_routing_rules: CompanyRoutingRule[];
  entitlements: Entitlement[];
  requests: EntitlementRequest[];
  agent_tasks: AgentTask[];
  agent_communications: AgentCommunication[];
  audit_log: AuditLogEntry[];
  crm_records: CrmRecord[];
}

function createEmptyStore(): DataStore {
  return {
    banking_systems: [],
    companies: [],
    company_users: [],
    company_products: [],
    company_routing_rules: [],
    entitlements: [],
    requests: [],
    agent_tasks: [],
    agent_communications: [],
    audit_log: [],
    crm_records: [],
  };
}

// Singleton store — persists for the lifetime of the server process
let store: DataStore | null = null;

export function getStore(): DataStore {
  if (!store) {
    store = createEmptyStore();
  }
  return store;
}

export function resetStore(): void {
  store = createEmptyStore();
}

export function loadStore(data: Partial<DataStore>): void {
  const s = getStore();
  for (const key of Object.keys(data) as Array<keyof DataStore>) {
    const value = data[key];
    if (value !== undefined && key in s) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (s as any)[key] = value;
    }
  }
}
