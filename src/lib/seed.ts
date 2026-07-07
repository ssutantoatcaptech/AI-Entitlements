import type { DataStore } from "./store";
import type {
  BankingSystem,
  Company,
  CompanyUser,
  CompanyProduct,
  CompanyRoutingRule,
  Entitlement,
} from "./types";

// ── Banking Systems (6 core for Protolite) ──

const SYSTEMS: BankingSystem[] = [
  {
    id: "sys-domestic-wire",
    name: "Domestic Wire Transfer System",
    code: "domestic_wire",
    description:
      "Manages domestic (USD) wire transfer entitlements including send/receive permissions, transaction limits, and approval thresholds.",
    is_active: true,
  },
  {
    id: "sys-international-wire",
    name: "International Wire Transfer System",
    code: "international_wire",
    description:
      "Manages international wire transfer entitlements including currency permissions, SWIFT routing, beneficiary management, and country-specific limits.",
    is_active: true,
  },
  {
    id: "sys-ach",
    name: "ACH Payment System",
    code: "ach",
    description:
      "Manages ACH payment entitlements including credit/debit origination, SEC codes (PPD, CCD, CTX), batch processing permissions, and NACHA limits.",
    is_active: true,
  },
  {
    id: "sys-lockbox",
    name: "Lockbox System",
    code: "lockbox",
    description:
      "Manages lockbox service entitlements including image access, data transmission, exception processing, and remittance file delivery.",
    is_active: true,
  },
  {
    id: "sys-rtp",
    name: "Real-Time Payments (RTP) System",
    code: "rtp",
    description:
      "Manages real-time payment entitlements including send/receive permissions, request for payment, and per-transaction limits within the RTP network.",
    is_active: true,
  },
  {
    id: "sys-cash-mgmt",
    name: "Cash Management System",
    code: "cash_management",
    description:
      "Manages cash management entitlements including account transfers, balance reporting, sweep configurations, and zero-balance account access.",
    is_active: true,
  },
];

// ── Companies ──

const COMPANIES: Company[] = [
  {
    id: "comp-ford",
    name: "Ford Motor Company",
    industry: "Automotive Manufacturing",
    rm_id: "rm-johnson",
    rm_name: "Patricia Johnson",
    created_at: "2020-03-15T00:00:00Z",
  },
  {
    id: "comp-acme",
    name: "Acme Corp",
    industry: "Industrial Supplies",
    rm_id: "rm-williams",
    rm_name: "Robert Williams",
    created_at: "2019-08-22T00:00:00Z",
  },
  {
    id: "comp-globaltech",
    name: "GlobalTech Industries",
    industry: "Technology Services",
    rm_id: "rm-johnson",
    rm_name: "Patricia Johnson",
    created_at: "2022-01-10T00:00:00Z",
  },
];

// ── Company Users ──

const USERS: CompanyUser[] = [
  // Ford Motor Company
  {
    id: "user-steve-ford",
    company_id: "comp-ford",
    name: "Steve Sutanto",
    role: "Controller",
    email: "steve.sutanto@ford-demo.example",
    is_authorized_signer: true,
    status: "active",
  },
  {
    id: "user-nathan-ford",
    company_id: "comp-ford",
    name: "Nathan Jewell",
    role: "Financial Analyst",
    email: "nathan.jewell@ford-demo.example",
    is_authorized_signer: false,
    status: "active",
  },
  {
    id: "user-jenna-ford",
    company_id: "comp-ford",
    name: "Jenna Dorsey",
    role: "Treasury Manager",
    email: "jenna.dorsey@ford-demo.example",
    is_authorized_signer: true,
    status: "active",
  },
  // Acme Corp
  {
    id: "user-anna-acme",
    company_id: "comp-acme",
    name: "Anna Lam",
    role: "CFO",
    email: "anna.lam@acme-demo.example",
    is_authorized_signer: true,
    status: "active",
  },
  {
    id: "user-peyton-acme",
    company_id: "comp-acme",
    name: "Peyton Green",
    role: "Accounts Payable Manager",
    email: "peyton.green@acme-demo.example",
    is_authorized_signer: true,
    status: "active",
  },
  {
    id: "user-sarah-acme",
    company_id: "comp-acme",
    name: "Sarah Mitchell",
    role: "Treasury Analyst",
    email: "sarah.mitchell@acme-demo.example",
    is_authorized_signer: false,
    status: "active",
  },
  // GlobalTech Industries
  {
    id: "user-emerson-gt",
    company_id: "comp-globaltech",
    name: "Emerson Clarke",
    role: "VP of Finance",
    email: "emerson.clarke@globaltech-demo.example",
    is_authorized_signer: true,
    status: "active",
  },
  {
    id: "user-scott-gt",
    company_id: "comp-globaltech",
    name: "Scott Park",
    role: "Controller",
    email: "scott.park@globaltech-demo.example",
    is_authorized_signer: true,
    status: "active",
  },
];

// ── Company Products ──

const PRODUCTS: CompanyProduct[] = [
  // Ford — has many products
  { company_id: "comp-ford", system_id: "sys-domestic-wire", is_active: true, enrolled_date: "2020-04-01" },
  { company_id: "comp-ford", system_id: "sys-international-wire", is_active: true, enrolled_date: "2020-04-01" },
  { company_id: "comp-ford", system_id: "sys-ach", is_active: true, enrolled_date: "2020-03-20" },
  { company_id: "comp-ford", system_id: "sys-lockbox", is_active: true, enrolled_date: "2020-06-15" },
  { company_id: "comp-ford", system_id: "sys-rtp", is_active: true, enrolled_date: "2023-02-01" },
  { company_id: "comp-ford", system_id: "sys-cash-mgmt", is_active: true, enrolled_date: "2020-03-15" },
  // Acme Corp — wire + ACH + cash management
  { company_id: "comp-acme", system_id: "sys-domestic-wire", is_active: true, enrolled_date: "2019-09-01" },
  { company_id: "comp-acme", system_id: "sys-international-wire", is_active: true, enrolled_date: "2019-09-01" },
  { company_id: "comp-acme", system_id: "sys-ach", is_active: true, enrolled_date: "2019-08-25" },
  { company_id: "comp-acme", system_id: "sys-cash-mgmt", is_active: true, enrolled_date: "2019-08-22" },
  // GlobalTech — ACH + cash management only (no wire yet — for multi-hop demo)
  { company_id: "comp-globaltech", system_id: "sys-ach", is_active: true, enrolled_date: "2022-02-01" },
  { company_id: "comp-globaltech", system_id: "sys-cash-mgmt", is_active: true, enrolled_date: "2022-01-15" },
];

// ── Company Routing Rules ──

const ROUTING_RULES: CompanyRoutingRule[] = [
  {
    id: "rule-acme-wire-rm",
    company_id: "comp-acme",
    rule_type: "require_rm_approval",
    condition: "system_code IN (domestic_wire, international_wire)",
    action: "Route to RM for approval on all wire-related changes",
  },
  {
    id: "rule-acme-limit-ceiling",
    company_id: "comp-acme",
    rule_type: "limit_ceiling",
    condition: "domestic_wire.transaction_limit > 100000",
    action: "Block limit increases above $100,000 without RM approval",
  },
];

// ── Existing Entitlements ──

const ENTITLEMENTS: Entitlement[] = [
  // Ford — Steve has full wire + ACH + cash mgmt access
  {
    id: "ent-steve-dw",
    system_id: "sys-domestic-wire",
    company_id: "comp-ford",
    user_id: "user-steve-ford",
    access_type: "send_receive",
    limits: { transaction_limit: 50000, daily_limit: 200000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2020-04-05T00:00:00Z",
    updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "ent-steve-iw",
    system_id: "sys-international-wire",
    company_id: "comp-ford",
    user_id: "user-steve-ford",
    access_type: "send_receive",
    limits: { transaction_limit: 25000, daily_limit: 100000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2020-04-05T00:00:00Z",
    updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "ent-steve-ach",
    system_id: "sys-ach",
    company_id: "comp-ford",
    user_id: "user-steve-ford",
    access_type: "originate_credit_debit",
    limits: { batch_limit: 500000, per_transaction: 100000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2020-03-25T00:00:00Z",
    updated_at: "2023-06-01T00:00:00Z",
  },
  {
    id: "ent-steve-cm",
    system_id: "sys-cash-mgmt",
    company_id: "comp-ford",
    user_id: "user-steve-ford",
    access_type: "full_access",
    limits: null,
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2020-03-20T00:00:00Z",
    updated_at: "2020-03-20T00:00:00Z",
  },
  // Ford — Jenna has ACH + lockbox
  {
    id: "ent-jenna-ach",
    system_id: "sys-ach",
    company_id: "comp-ford",
    user_id: "user-jenna-ford",
    access_type: "originate_credit",
    limits: { batch_limit: 250000, per_transaction: 50000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2021-02-10T00:00:00Z",
    updated_at: "2021-02-10T00:00:00Z",
  },
  {
    id: "ent-jenna-lockbox",
    system_id: "sys-lockbox",
    company_id: "comp-ford",
    user_id: "user-jenna-ford",
    access_type: "image_data_access",
    limits: null,
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2021-02-10T00:00:00Z",
    updated_at: "2021-02-10T00:00:00Z",
  },
  // Ford — Nathan has NO entitlements yet (demo: onboarding flow)

  // Acme — Anna has domestic + international wire
  {
    id: "ent-anna-dw",
    system_id: "sys-domestic-wire",
    company_id: "comp-acme",
    user_id: "user-anna-acme",
    access_type: "send_receive",
    limits: { transaction_limit: 30000, daily_limit: 150000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2019-09-10T00:00:00Z",
    updated_at: "2023-03-15T00:00:00Z",
  },
  {
    id: "ent-anna-iw",
    system_id: "sys-international-wire",
    company_id: "comp-acme",
    user_id: "user-anna-acme",
    access_type: "send_receive",
    limits: { transaction_limit: 20000, daily_limit: 80000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2019-09-10T00:00:00Z",
    updated_at: "2023-03-15T00:00:00Z",
  },
  // Acme — Peyton has ACH
  {
    id: "ent-peyton-ach",
    system_id: "sys-ach",
    company_id: "comp-acme",
    user_id: "user-peyton-acme",
    access_type: "originate_credit_debit",
    limits: { batch_limit: 200000, per_transaction: 50000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2019-09-15T00:00:00Z",
    updated_at: "2022-11-01T00:00:00Z",
  },
  // GlobalTech — Emerson has ACH + cash mgmt
  {
    id: "ent-emerson-ach",
    system_id: "sys-ach",
    company_id: "comp-globaltech",
    user_id: "user-emerson-gt",
    access_type: "originate_credit",
    limits: { batch_limit: 100000, per_transaction: 25000 },
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2022-02-15T00:00:00Z",
    updated_at: "2022-02-15T00:00:00Z",
  },
  {
    id: "ent-emerson-cm",
    system_id: "sys-cash-mgmt",
    company_id: "comp-globaltech",
    user_id: "user-emerson-gt",
    access_type: "transfers_reporting",
    limits: null,
    is_temporary: false,
    effective_until: null,
    original_value: null,
    status: "active",
    created_at: "2022-01-20T00:00:00Z",
    updated_at: "2022-01-20T00:00:00Z",
  },
];

/** Complete seed data for the demo. Idempotent — replaces all existing data. */
export const SEED_DATA: DataStore = {
  banking_systems: SYSTEMS,
  companies: COMPANIES,
  company_users: USERS,
  company_products: PRODUCTS,
  company_routing_rules: ROUTING_RULES,
  entitlements: ENTITLEMENTS,
  requests: [],
  agent_tasks: [],
  agent_communications: [],
  audit_log: [],
  crm_records: [],
};
