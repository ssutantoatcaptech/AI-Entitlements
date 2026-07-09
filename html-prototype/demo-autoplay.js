// Demo Autoplay — 30-second guided walkthrough
// Trigger: click the "▶ Demo" pill or call window.startDemo()
// Stop: click "■ Stop" or call window.stopDemo()

(function initDemoAutoplay() {
  let timer = null;
  let stepIndex = 0;
  let isRunning = false;

  // Inject floating control pill
  const pill = document.createElement('div');
  pill.id = 'demo-pill';
  pill.className = 'demo-pill';
  pill.innerHTML = `
    <button class="demo-pill__btn demo-pill__play" id="demo-play-btn">
      <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      <span>Demo</span>
    </button>
    <div class="demo-pill__running" id="demo-running" style="display:none;">
      <span class="demo-pill__progress" id="demo-progress">0:00</span>
      <span class="demo-pill__step" id="demo-step-label">Starting...</span>
      <button class="demo-pill__stop" id="demo-stop-btn">
        <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>
      </button>
    </div>
  `;
  document.body.appendChild(pill);

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    .demo-pill {
      position: fixed; top: 16px; right: 16px; z-index: 950;
      font-family: var(--font, Inter, sans-serif);
    }
    .demo-pill__btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 16px; border-radius: 20px; border: none;
      background: var(--color-brand, #005eb8); color: #fff;
      font-size: 12px; font-weight: 600; cursor: pointer;
      box-shadow: 0 4px 16px rgba(0, 94, 184, 0.3);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .demo-pill__btn:hover { transform: scale(1.05); box-shadow: 0 6px 24px rgba(0, 94, 184, 0.4); }
    .demo-pill__btn svg { width: 12px; height: 12px; }
    .demo-pill__running {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 8px 12px 8px 16px; border-radius: 20px;
      background: rgba(255,255,255,0.92); backdrop-filter: blur(12px);
      border: 1px solid rgba(0,0,0,0.08);
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    .demo-pill__progress {
      font-size: 11px; font-weight: 700; color: var(--color-brand, #005eb8);
      font-variant-numeric: tabular-nums; min-width: 28px;
    }
    .demo-pill__step {
      font-size: 11px; font-weight: 500; color: #555; max-width: 200px;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .demo-pill__stop {
      width: 24px; height: 24px; border-radius: 6px; border: none;
      background: #ef4444; color: #fff; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .demo-pill__stop:hover { background: #dc2626; }
    .demo-pill__stop svg { width: 12px; height: 12px; }

    /* Typing cursor animation */
    .demo-typing-cursor::after {
      content: '|'; animation: demoBlink 0.6s infinite; color: var(--color-brand, #005eb8);
    }
    @keyframes demoBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  `;
  document.head.appendChild(style);

  // Page detection
  const page = window.location.pathname.split('/').pop().replace('.html', '') || 'home';

  // Timeline definitions per page
  const TIMELINES = {
    home: [
      { at: 0, label: 'Opening persona guide', fn: () => { expandPersona(); setRole('manager'); } },
      { at: 2000, label: 'Manager workspace ready', fn: () => { scrollToOmnibox(); } },
      { at: 3500, label: 'Typing request...', fn: () => { startTyping('Add wire transfer access for Nathan Jewell. Limit $15,000.'); } },
      { at: 9000, label: 'Submitting request', fn: () => { clickOmniboxSend(); } }
    ],
    dashboard: [
      { at: 0, label: 'Manager view — tracking', fn: () => { expandPersona(); setRole('manager'); } },
      { at: 2000, label: 'Pipeline extracting...', fn: () => { /* pipeline auto-runs from ?live param */ } },
      { at: 6000, label: 'Identity check running', fn: () => {} },
      { at: 10000, label: 'Policy gate passed', fn: () => {} },
      { at: 14000, label: 'Switching to Bank Ops', fn: () => { setRole('bankops'); } },
      { at: 16000, label: 'Reviewing request', fn: () => { clickReviewApprove(); } },
      { at: 19000, label: 'Approving & executing', fn: () => { clickApproveExecute(); } },
      { at: 22000, label: 'Switching to Admin', fn: () => { setRole('admin'); } },
      { at: 25000, label: 'System monitoring view', fn: () => {} },
      { at: 28000, label: 'Switching to Employee', fn: () => { setRole('employee'); } },
      { at: 30000, label: 'Demo complete', fn: () => { stopDemo(); } }
    ]
  };

  const timeline = TIMELINES[page] || TIMELINES.home;

  // Helper: expand persona guide
  function expandPersona() {
    const collapsed = document.getElementById('persona-guide-collapsed');
    if (collapsed && collapsed.style.display !== 'none') collapsed.click();
  }

  // Helper: scroll to omnibox
  function scrollToOmnibox() {
    const input = document.getElementById('hero-omnibox');
    if (input) { input.scrollIntoView({ behavior: 'smooth', block: 'center' }); input.focus(); }
  }

  // Helper: simulate typing
  function startTyping(text) {
    const input = document.getElementById('hero-omnibox');
    if (!input) return;
    input.value = '';
    input.classList.add('demo-typing-cursor');
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i >= text.length || !isRunning) {
        clearInterval(typeInterval);
        input.classList.remove('demo-typing-cursor');
        return;
      }
      input.value += text[i];
      i++;
    }, 60);
  }

  // Helper: click omnibox send
  function clickOmniboxSend() {
    const btn = document.getElementById('omnibox-send-btn');
    if (btn) btn.click();
  }

  // Helper: click Review & Approve button in live card
  function clickReviewApprove() {
    const btn = document.querySelector('.live-step__action');
    if (btn) btn.click();
  }

  // Helper: click Approve & Execute in review panel
  function clickApproveExecute() {
    const btn = document.querySelector('.review-panel__footer .btn-success');
    if (btn) btn.click();
  }

  // Timer & progress display
  let startTime = 0;
  let progressInterval = null;

  function updateProgress() {
    const elapsed = Date.now() - startTime;
    const secs = Math.floor(elapsed / 1000);
    const display = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
    const progressEl = document.getElementById('demo-progress');
    if (progressEl) progressEl.textContent = display;
  }

  // Start demo
  window.startDemo = function() {
    if (isRunning) return;
    isRunning = true;
    stepIndex = 0;
    startTime = Date.now();

    document.getElementById('demo-play-btn').style.display = 'none';
    document.getElementById('demo-running').style.display = 'inline-flex';

    progressInterval = setInterval(updateProgress, 500);

    timeline.forEach((step) => {
      const t = setTimeout(() => {
        if (!isRunning) return;
        const labelEl = document.getElementById('demo-step-label');
        if (labelEl) labelEl.textContent = step.label;
        step.fn();
      }, step.at);
      step._timer = t;
    });
  };

  // Stop demo
  window.stopDemo = function() {
    isRunning = false;
    clearInterval(progressInterval);
    timeline.forEach(s => { if (s._timer) clearTimeout(s._timer); });

    document.getElementById('demo-play-btn').style.display = 'inline-flex';
    document.getElementById('demo-running').style.display = 'none';
  };

  // Button handlers
  document.getElementById('demo-play-btn').addEventListener('click', () => window.startDemo());
  document.getElementById('demo-stop-btn').addEventListener('click', () => window.stopDemo());
})();
