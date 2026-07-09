// Proto Persona Guide — Floating presentation toolbar
(function initPersonaGuide() {
  const PERSONAS = {
    employee: {
      name: 'Steve Sutanto',
      title: 'End User / Target Employee',
      goal: 'Needs fast clearance to begin day-to-day corporate work.',
      friction: 'Access requests get stuck in traditional bank email silos for 3–5 days with zero progress visibility.',
      solution: 'Entitle. replaces guesswork with a transparent personal status track and a direct Plaid Link gateway to resolve identity validation holds in under 2 minutes.'
    },
    manager: {
      name: 'Jordan Smith',
      title: 'Corporate Controller (Ford Motor Company)',
      goal: 'Provision direct reports instantly without heavy manual paperwork.',
      friction: 'Hours wasted tracking corporate document templates, chasing legal amendments, and dealing with slow onboarding friction.',
      solution: 'A centralized natural language intake box that automatically extracts target entities and pre-populates DocuSign exemption forms instantly.'
    },
    bankops: {
      name: 'Alex Rivera',
      title: 'Commercial Risk Auditor (Internal Bank Staff)',
      goal: 'Safely process high-volume client change queues without creating compliance vulnerabilities.',
      friction: 'Enormous cognitive load manually logging data into core platforms and verifying corporate records.',
      solution: 'Packages pre-screened authentication logs (Identity pre-matched via Plaid, rules verified against active risk matrices) into a 1-click execution workspace.'
    },
    admin: {
      name: 'Taylor Vance',
      title: 'Platform Architect / Security Officer',
      goal: 'Govern, modify, and monitor global AI automation logic.',
      friction: 'Hard-coded permission routing makes adapting compliance limits slow and development-heavy.',
      solution: 'Provides a visual, Zapier-inspired workflow canvas to adjust system nodes, change limits, and audit telemetry without writing custom code.'
    }
  };

  const container = document.createElement('div');
  container.id = 'persona-guide';
  container.className = 'persona-guide';
  container.innerHTML = `
    <button class="persona-guide__toggle" id="persona-guide-toggle" aria-label="Toggle persona guide">
      <svg class="persona-guide__toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
    </button>
    <div class="persona-guide__body" id="persona-guide-body">
      <div class="persona-guide__header">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span class="persona-guide__label">Proto Persona Guide</span>
      </div>
      <div class="persona-guide__content" id="persona-guide-content"></div>
    </div>
    <div class="persona-guide__collapsed" id="persona-guide-collapsed">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span>Persona</span>
    </div>
  `;
  document.body.appendChild(container);

  const toggle = document.getElementById('persona-guide-toggle');
  const body = document.getElementById('persona-guide-body');
  const collapsed = document.getElementById('persona-guide-collapsed');
  let isOpen = false;
  body.style.display = 'none';
  toggle.style.display = 'none';
  collapsed.style.display = 'flex';

  function collapseGuide() {
    isOpen = false;
    body.style.display = 'none';
    toggle.style.display = 'none';
    collapsed.style.display = 'flex';
  }

  function expandGuide() {
    isOpen = true;
    body.style.display = '';
    toggle.style.display = '';
    collapsed.style.display = 'none';
  }

  toggle.addEventListener('click', collapseGuide);
  collapsed.addEventListener('click', expandGuide);

  function renderPersona() {
    const role = getRole();
    const p = PERSONAS[role] || PERSONAS.admin;
    const content = document.getElementById('persona-guide-content');
    content.innerHTML = `
      <div class="persona-guide__persona">
        <span class="persona-guide__name">${p.name}</span>
        <span class="persona-guide__role">${p.title}</span>
      </div>
      <div class="persona-guide__field">
        <span class="persona-guide__field-label">Operational Goal</span>
        <span class="persona-guide__field-value">${p.goal}</span>
      </div>
      <div class="persona-guide__field">
        <span class="persona-guide__field-label">Major Friction Point</span>
        <span class="persona-guide__field-value persona-guide__field-value--friction">${p.friction}</span>
      </div>
      <div class="persona-guide__field">
        <span class="persona-guide__field-label">The Solution</span>
        <span class="persona-guide__field-value persona-guide__field-value--solution">${p.solution}</span>
      </div>
    `;
  }

  document.addEventListener('roleChanged', renderPersona);
  renderPersona();
})();
