// AI Entitlements Engine — Shared Data & Helpers

// ─── Role System ───
// Roles: 'employee' | 'manager' | 'bankops' | 'admin'
const ROLE_NAV = {
  employee: ['home', 'my-status', 'resources'],
  manager:  ['home', 'submit', 'team-status', 'resources'],
  bankops:  ['home', 'dashboard', 'audit-log', 'resources'],
  admin:    ['home', 'workflows', 'system-health', 'audit-log', 'settings', 'resources']
};
const ROLE_LABELS = {
  employee: 'Employee',
  manager: 'Manager',
  bankops: 'Bank Operations',
  admin: 'Developer'
};

function getRole() {
  return localStorage.getItem('aie_role') || 'admin';
}
function setRole(role) {
  localStorage.setItem('aie_role', role);
  applyRole();
  const url = new URL(window.location);
  url.searchParams.set('role', role);
  window.history.replaceState({}, '', url);
}
function applyRole() {
  const role = getRole();
  document.body.setAttribute('data-role', role);
  const allowed = ROLE_NAV[role] || ROLE_NAV.admin;
  document.querySelectorAll('[data-nav-id]').forEach(el => {
    el.style.display = allowed.includes(el.getAttribute('data-nav-id')) ? '' : 'none';
  });
  // Legacy support — only for elements without data-nav-id
  document.querySelectorAll('[data-admin-only]:not([data-nav-id])').forEach(el => {
    el.style.display = role === 'admin' ? '' : 'none';
  });
  const switcher = document.getElementById('role-switcher');
  if (switcher) switcher.value = role;
  // Update profile role label
  const roleLabel = document.querySelector('.user-profile__role');
  if (roleLabel) roleLabel.textContent = ROLE_LABELS[role] || 'Admin';
  // Update nav links to carry role param
  document.querySelectorAll('a[href]').forEach(a => {
    const raw = a.getAttribute('href');
    if (!raw || !raw.includes('.html')) return;
    try {
      const url = new URL(raw, window.location.origin);
      url.searchParams.set('role', role);
      a.setAttribute('href', url.pathname + url.search);
    } catch(e) {}
  });
  // Fire custom event for page-specific handlers
  document.dispatchEvent(new CustomEvent('roleChanged', { detail: { role } }));
}

// ─── Reset ───
function resetAllData() {
  localStorage.removeItem('aie_requests');
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith('aie_timer_')) localStorage.removeItem(key);
  }
  window.location.reload();
}

// Sidebar toggle
function updateToggleIcon() {
  const sidebar = document.getElementById('app-sidebar');
  const btn = sidebar.querySelector('.sidebar-toggle');
  if (!btn) return;
  const isCollapsed = sidebar.classList.contains('collapsed');
  btn.innerHTML = isCollapsed
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 6 15 12 9 18"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 6 9 12 15 18"/></svg>';
  btn.setAttribute('aria-label', isCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
}
function toggleSidebar() {
  const sidebar = document.getElementById('app-sidebar');
  const content = document.querySelector('.app-content');
  sidebar.classList.toggle('collapsed');
  if (content) content.classList.toggle('sidebar-collapsed');
  localStorage.setItem('aie_sidebar_collapsed', sidebar.classList.contains('collapsed'));
  updateToggleIcon();
}
(function restoreSidebar() {
  if (localStorage.getItem('aie_sidebar_collapsed') === 'true') {
    const sidebar = document.getElementById('app-sidebar');
    const content = document.querySelector('.app-content');
    if (sidebar) sidebar.classList.add('collapsed');
    if (content) content.classList.add('sidebar-collapsed');
  }
  const urlRole = new URLSearchParams(window.location.search).get('role');
  if (urlRole && ROLE_NAV[urlRole]) {
    localStorage.setItem('aie_role', urlRole);
  }
  setTimeout(updateToggleIcon, 0);
  setTimeout(() => {
    applyRole();
    const currentRole = getRole();
    const url = new URL(window.location);
    if (url.searchParams.get('role') !== currentRole) {
      url.searchParams.set('role', currentRole);
      window.history.replaceState({}, '', url);
    }
  }, 0);
  // Intercept all link clicks to ensure role persists + smooth transition
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || !href.includes('.html')) return;
    try {
      const url = new URL(href, window.location.origin);
      url.searchParams.set('role', getRole());
      const dest = url.pathname + url.search;
      e.preventDefault();
      document.body.classList.add('navigating');
      setTimeout(() => { window.location.href = dest; }, 120);
    } catch(err) {}
  });
})();

const COMPANIES = [
  { id: "comp-ford", name: "Ford Motor Company", industry: "Automotive Manufacturing" },
  { id: "comp-acme", name: "Acme Corp", industry: "Industrial Supplies" },
  { id: "comp-globaltech", name: "GlobalTech Industries", industry: "Technology Services" },
];

const USERS = [
  { id: "user-steve-ford", company_id: "comp-ford", name: "Steve Sutanto", role: "Controller", is_authorized_signer: true },
  { id: "user-nathan-ford", company_id: "comp-ford", name: "Nathan Jewell", role: "Financial Analyst", is_authorized_signer: false },
  { id: "user-jenna-ford", company_id: "comp-ford", name: "Jenna Dorsey", role: "Treasury Manager", is_authorized_signer: true },
  { id: "user-anna-acme", company_id: "comp-acme", name: "Anna Lam", role: "CFO", is_authorized_signer: true },
  { id: "user-peyton-acme", company_id: "comp-acme", name: "Peyton Green", role: "Accounts Payable Manager", is_authorized_signer: true },
  { id: "user-sarah-acme", company_id: "comp-acme", name: "Sarah Mitchell", role: "Treasury Analyst", is_authorized_signer: false },
  { id: "user-emerson-gt", company_id: "comp-globaltech", name: "Emerson Clarke", role: "VP of Finance", is_authorized_signer: true },
  { id: "user-scott-gt", company_id: "comp-globaltech", name: "Scott Park", role: "Controller", is_authorized_signer: true },
];

const SYSTEMS = [
  { id: "sys-domestic-wire", name: "Domestic Wire Transfer", code: "domestic_wire" },
  { id: "sys-international-wire", name: "International Wire Transfer", code: "international_wire" },
  { id: "sys-ach", name: "ACH Payment System", code: "ach" },
  { id: "sys-lockbox", name: "Lockbox System", code: "lockbox" },
  { id: "sys-rtp", name: "Real-Time Payments (RTP)", code: "rtp" },
  { id: "sys-cash-mgmt", name: "Cash Management", code: "cash_management" },
];

// Pipeline stage definitions
const PIPELINE_STAGES = [
  { key: 'submitted', label: 'Submitted' },
  { key: 'idv_in_progress', label: 'Verifying' },
  { key: 'orchestrating', label: 'Orchestrating' },
  { key: 'agents_working', label: 'Processing' },
  { key: 'awaiting_approval', label: 'Approval' },
  { key: 'provisioned', label: 'Complete' },
];

// Status helpers
function getStatusClass(status) {
  const map = {
    submitted: 'pending',
    idv_in_progress: 'in-progress',
    idv_passed: 'in-progress',
    orchestrating: 'in-progress',
    agents_working: 'in-progress',
    awaiting_approval: 'awaiting',
    provisioned: 'complete',
    rejected: 'failed',
    failed: 'failed',
  };
  return map[status] || 'pending';
}

function formatStatus(status) {
  const map = {
    submitted: 'Submitted',
    idv_in_progress: 'Verifying',
    idv_passed: 'Verified',
    orchestrating: 'Orchestrating',
    agents_working: 'Processing',
    awaiting_approval: 'Awaiting Approval',
    provisioned: 'Complete',
    rejected: 'Rejected',
    failed: 'Failed',
  };
  return map[status] || status;
}

function getStatusIcon(status) {
  const cls = getStatusClass(status);
  const icons = {
    pending: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    'in-progress': '<svg class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    awaiting: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    complete: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    failed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  };
  return icons[cls] || icons.pending;
}

function getProgressStage(status) {
  const idx = PIPELINE_STAGES.findIndex(s => s.key === status);
  return idx >= 0 ? idx : 0;
}

function getProgressPercent(status) {
  if (status === 'provisioned') return 100;
  if (status === 'rejected') return 100;
  const idx = PIPELINE_STAGES.findIndex(s => s.key === status);
  if (idx < 0) return 0;
  return Math.round((idx / (PIPELINE_STAGES.length - 1)) * 100);
}

function getSystemName(systemId) {
  const sys = SYSTEMS.find(s => s.id === systemId);
  return sys ? sys.name : systemId;
}

// Context messages for each stage
function getContextMessage(status, req) {
  const messages = {
    submitted: 'Request received. Queued for identity verification...',
    idv_in_progress: 'Verifying authorized signer credentials and permissions...',
    orchestrating: `AI identified ${(req.identified_systems || []).length || 2} banking systems that need updates...`,
    agents_working: 'Provisioning agents are configuring entitlements across systems...',
    awaiting_approval: 'Changes staged and ready. Awaiting your approval to execute.',
    provisioned: 'All entitlements have been provisioned successfully.',
    rejected: 'This request was rejected.',
  };
  return messages[status] || '';
}

// Render pipeline HTML
function renderPipeline(status) {
  const currentIdx = getProgressStage(status);
  let html = '<div class="pipeline" role="img" aria-label="Pipeline progress: ' + formatStatus(status) + '">';

  PIPELINE_STAGES.forEach((stage, i) => {
    const isDone = i < currentIdx;
    const isActive = i === currentIdx;
    const nodeClass = isDone ? 'pipeline-node--done' : isActive ? 'pipeline-node--active' : '';
    const labelClass = isDone ? 'pipeline-label--done' : isActive ? 'pipeline-label--active' : '';
    const connector = i < PIPELINE_STAGES.length - 1
      ? `<div class="pipeline-connector ${isDone ? 'pipeline-connector--done' : ''}"></div>`
      : '';

    html += `
      <div class="pipeline-step">
        <div class="pipeline-node ${nodeClass}" aria-hidden="true"></div>
        <span class="pipeline-label ${labelClass}">${stage.label}</span>
        ${connector}
      </div>
    `;
  });

  html += '</div>';
  return html;
}

// Time formatting
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

// Simulate pipeline progression
function simulatePipeline(reqId) {
  const stages = ['idv_in_progress', 'orchestrating', 'agents_working', 'awaiting_approval'];
  const delays = [2000, 5000, 8000, 12000];
  stages.forEach((stage, i) => {
    const key = `aie_timer_${reqId}_${i}`;
    localStorage.setItem(key, JSON.stringify({ stage, fireAt: Date.now() + delays[i] }));
  });
}

// Advance timers (call from dashboard polling)
function advanceTimers() {
  const requests = JSON.parse(localStorage.getItem('aie_requests') || '[]');
  let changed = false;

  requests.forEach(req => {
    for (let i = 0; i < 4; i++) {
      const key = `aie_timer_${req.id}_${i}`;
      const timer = localStorage.getItem(key);
      if (!timer) continue;
      const { stage, fireAt } = JSON.parse(timer);
      if (Date.now() >= fireAt && req.status !== 'provisioned' && req.status !== 'rejected') {
        req.status = stage;
        if (stage === 'orchestrating') {
          req.identified_systems = ['sys-domestic-wire', 'sys-ach'];
        }
        localStorage.removeItem(key);
        changed = true;
      }
    }
  });

  if (changed) {
    localStorage.setItem('aie_requests', JSON.stringify(requests));
  }
  return changed;
}
