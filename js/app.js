/* ==========================================================================
   SPADE SOLUTION — Application Controller, Router & Interactive Micro-UX
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.App = (() => {
  const D = window.Spade.DATA;
  const V = window.Spade.Views;
  const T = window.Spade.Transitions;
  const C = window.Spade.Charts;

  const STORAGE_KEY = 'spade_solution_sales_leads_v1';
  const THEME_STORAGE_KEY = 'spade_solution_theme_v1';
  const ROUTE_ORDER = ['home', 'services', 'work', 'consultancy', 'contact', 'admin'];
  let currentRoute = 'home';
  let preselectedServices = [];
  let revealObserver = null;
  let sectionObserver = null;
  let toastTimer = null;
  let navMetrics = new Map();
  let lastIndicatorState = null;
  let liquidAnim = null;
  let liquidTrailAnim = null;
  let viewCache = new Map();
  let lastHoveredGlowEl = null;
  let glowRafPending = false;
  let glowPointerEvent = null;

  const ROUTE_LABELS = {
    home: 'Spade Solution',
    services: 'Services & Capabilities',
    work: 'Selected Work',
    consultancy: 'Analytics & Advisory',
    contact: 'Contact Sales',
    admin: 'Admin Content Studio'
  };

  function parseRouteFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    return ROUTE_LABELS[raw] ? raw : 'home';
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3400);
  }

  function measureNavMetrics() {
    const nav = document.getElementById('desktop-nav');
    const indicator = document.getElementById('nav-indicator');
    if (!nav || !indicator) return;
    navMetrics.clear();
    const navRect = nav.getBoundingClientRect();
    const baseLeft = parseFloat(getComputedStyle(indicator).left) || 0;
    nav.querySelectorAll('.nav-link[data-nav-item]').forEach((btn) => {
      const r = btn.getBoundingClientRect();
      navMetrics.set(btn.dataset.navItem, {
        width: r.width,
        x: r.left - navRect.left - baseLeft
      });
    });
  }

  function getOrCreateLiquidTrail(nav) {
    let trail = nav.querySelector('.nav-liquid-trail');
    if (!trail) {
      trail = document.createElement('span');
      trail.className = 'nav-liquid-trail';
      trail.setAttribute('aria-hidden', 'true');
      nav.prepend(trail);
    }
    return trail;
  }

  function updateNavIndicator() {
    const nav = document.getElementById('desktop-nav');
    const indicator = document.getElementById('nav-indicator');
    if (!nav || !indicator) return;
    const active = nav.querySelector('.nav-link.is-active');
    if (!active) {
      indicator.style.opacity = '0';
      lastIndicatorState = null;
      return;
    }
    indicator.style.opacity = '1';
    let target = navMetrics.get(active.dataset.navItem);
    if (!target) {
      measureNavMetrics();
      target = navMetrics.get(active.dataset.navItem);
    }
    if (!target) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower = document.documentElement.classList.contains('low-power-mode');

    // First placement or no change — snap directly
    if (
      !lastIndicatorState ||
      prefersReduced ||
      isLowPower ||
      !indicator.animate ||
      (Math.abs(lastIndicatorState.x - target.x) < 1 && Math.abs(lastIndicatorState.width - target.width) < 1)
    ) {
      if (liquidAnim) liquidAnim.cancel();
      if (liquidTrailAnim) liquidTrailAnim.cancel();
      indicator.style.width = `${target.width}px`;
      indicator.style.transform = `translate3d(${target.x}px, 0, 0) scaleY(1)`;
      lastIndicatorState = { x: target.x, width: target.width };
      return;
    }

    // Compute dramatic viscous squeezy-liquid droplet flow between tabs
    const fromX = lastIndicatorState.x;
    const fromW = lastIndicatorState.width;
    const toX = target.x;
    const toW = target.width;
    const dist = Math.abs(toX - fromX);

    const minX = Math.min(fromX, toX);
    const maxRight = Math.max(fromX + fromW, toX + toW);
    const bridgeW = Math.min(maxRight - minX, fromW + toW + Math.min(dist * 0.65, 160));
    const movingRight = toX >= fromX;
    const midX = movingRight
      ? fromX + (maxRight - fromX - bridgeW) * 0.45
      : maxRight - bridgeW - (maxRight - fromX - bridgeW) * 0.45;
    const overshoot = movingRight ? 7 : -7;

    if (liquidAnim) liquidAnim.cancel();
    if (liquidTrailAnim) liquidTrailAnim.cancel();

    indicator.classList.add('is-liquid-moving');

    liquidAnim = indicator.animate(
      [
        // Start resting droplet
        { transform: `translate3d(${fromX}px, 0, 0) scaleY(1)`, width: `${fromW}px`, borderRadius: '9999px' },
        // Anticipation squeeze — pinches tight before darting
        { transform: `translate3d(${fromX + (movingRight ? 4 : -4)}px, 0, 0) scaleY(0.74)`, width: `${Math.max(fromW * 0.86, 44)}px`, offset: 0.14 },
        // Peak liquid stretch — visibly thin glossy bridge flowing to destination
        { transform: `translate3d(${midX}px, 0, 0) scaleY(0.62)`, width: `${bridgeW}px`, offset: 0.4 },
        // Landing impact squish — compresses wide & tall like liquid jelly
        { transform: `translate3d(${toX + overshoot}px, 0, 0) scaleY(1.18)`, width: `${Math.max(toW * 0.84, 42)}px`, offset: 0.66 },
        // Elastic rebound 1
        { transform: `translate3d(${toX - overshoot * 0.45}px, 0, 0) scaleY(0.91)`, width: `${toW + 10}px`, offset: 0.82 },
        // Elastic rebound 2
        { transform: `translate3d(${toX + overshoot * 0.18}px, 0, 0) scaleY(1.04)`, width: `${toW - 2}px`, offset: 0.92 },
        // Rest cleanly on target tab
        { transform: `translate3d(${toX}px, 0, 0) scaleY(1)`, width: `${toW}px` }
      ],
      {
        duration: 620,
        easing: 'cubic-bezier(0.25, 0.9, 0.35, 1)',
        fill: 'forwards'
      }
    );

    const trail = getOrCreateLiquidTrail(nav);
    liquidTrailAnim = trail.animate(
      [
        { transform: `translate3d(${fromX}px, 0, 0) scaleY(0.9)`, width: `${fromW}px`, opacity: 0.72 },
        { transform: `translate3d(${minX}px, 0, 0) scaleY(0.55)`, width: `${maxRight - minX}px`, opacity: 0.58, offset: 0.38 },
        { transform: `translate3d(${toX}px, 0, 0) scaleY(1.12)`, width: `${toW}px`, opacity: 0.25, offset: 0.72 },
        { transform: `translate3d(${toX}px, 0, 0) scaleY(1)`, width: `${toW}px`, opacity: 0 }
      ],
      {
        duration: 580,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards'
      }
    );

    liquidAnim.onfinish = () => {
      indicator.style.width = `${toW}px`;
      indicator.style.transform = `translate3d(${toX}px, 0, 0) scaleY(1)`;
      indicator.classList.remove('is-liquid-moving');
    };

    lastIndicatorState = { x: toX, width: toW };
  }

  function syncActiveNavLinks(route) {
    document.querySelectorAll('[data-nav-item]').forEach((btn) => {
      const isMatch = btn.dataset.navItem === route;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    updateNavIndicator();
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const toggle = document.getElementById('menu-toggle');
    if (drawer) drawer.classList.remove('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function setupScrollReveals() {
    if (revealObserver) revealObserver.disconnect();
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((n) => revealObserver.observe(n));
  }

  function bindTileCursorSheen() {
    // Single delegated listener on #app-view (zero per-card teardown/rebind overhead)
    const root = document.getElementById('app-view');
    if (!root || root.dataset.delegatedGlow === '1') return;
    root.dataset.delegatedGlow = '1';

    const selector = '.tile, .page-hero-card, .form-card, .analytics-shell, .kpi-card, .chart-panel, .ps-tab, .faq-item';
    root.addEventListener(
      'pointermove',
      (e) => {
        glowPointerEvent = e;
        if (glowRafPending) return;
        glowRafPending = true;
        requestAnimationFrame(() => {
          glowRafPending = false;
          const ev = glowPointerEvent;
          if (!ev) return;
          const target = ev.target && ev.target.closest ? ev.target.closest(selector) : null;
          if (!target) {
            lastHoveredGlowEl = null;
            return;
          }
          lastHoveredGlowEl = target;
          const rect = target.getBoundingClientRect();
          const x = ((ev.clientX - rect.left) / rect.width) * 100;
          const y = ((ev.clientY - rect.top) / rect.height) * 100;
          target.style.setProperty('--mx', `${x.toFixed(1)}%`);
          target.style.setProperty('--my', `${y.toFixed(1)}%`);
        });
      },
      { passive: true }
    );
  }

  function preloadCoreAssets() {
    const imgs = [
      'assets/hero-studio.jpg',
      'assets/service-realestate.jpg',
      'assets/service-video-editing.jpg',
      'assets/service-enterprise.jpg'
    ];
    const run = () => {
      imgs.forEach((src) => {
        const im = new Image();
        im.decoding = 'async';
        im.src = src;
      });
    };
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 600 });
    else setTimeout(run, 180);
  }

  function initGlobalCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    if (document.documentElement.classList.contains('low-power-mode')) return;

    let targetX = -999;
    let targetY = -999;
    let currX = -999;
    let currY = -999;
    let rafId = null;

    const tick = () => {
      currX += (targetX - currX) * 0.14;
      currY += (targetY - currY) * 0.14;
      glow.style.transform = `translate3d(${currX.toFixed(1)}px, ${currY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - currX) > 0.4 || Math.abs(targetY - currY) > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    document.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (currX < -500) {
          currX = targetX;
          currY = targetY;
        }
        glow.classList.add('is-active');
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      glow.classList.remove('is-active');
    });
  }

  function getSavedLeads() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveLead(lead) {
    const list = getSavedLeads();
    list.unshift(lead);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
    } catch {
      // ignore storage quota errors
    }
    return list;
  }

  function renderSavedLeadsNote(wrap) {
    const slot = wrap.querySelector('.saved-leads-slot');
    if (!slot) return;
    const leads = getSavedLeads();
    if (!leads.length) {
      slot.innerHTML = '';
      return;
    }
    const latest = leads[0];
    slot.innerHTML = `
      <div class="saved-leads-note">
        <span><strong>${leads.length}</strong> ${leads.length === 1 ? 'inquiry' : 'inquiries'} saved in this browser (latest: <strong>${escapeHtml(latest.name)}</strong>)</span>
        <button type="button" class="btn btn--ghost btn--sm" data-copy-latest-lead>Copy sales summary</button>
      </div>`;
    const copyBtn = slot.querySelector('[data-copy-latest-lead]');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const text = formatLeadText(latest);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast('Sales inquiry summary copied!'));
        } else {
          showToast('Lead recorded cleanly for ' + latest.email);
        }
      });
    }
  }

  function formatLeadText(lead) {
    return [
      `Spade Solution — New Sales Lead`,
      `Reference: ${lead.id}`,
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Contact: ${lead.phone}`,
      `Company: ${lead.company || 'Not specified'}`,
      `Industry: ${lead.industry}`,
      `Budget: ${lead.budget}`,
      `Services: ${lead.services.length ? lead.services.join(', ') : 'General Diagnostic'}`,
      `Problem / Goal: ${lead.message}`
    ].join('\n');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      return map[ch];
    });
  }

  function bindSalesForms() {
    document.querySelectorAll('[data-sales-form-wrap]').forEach((wrap) => {
      renderSavedLeadsNote(wrap);
      const form = wrap.querySelector('.sales-form');
      if (!form) return;

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const clearError = (name) => {
          const f = form.querySelector(`[data-field="${name}"]`);
          if (!f) return;
          f.classList.remove('has-error');
          const err = f.querySelector('.field-error');
          if (err) err.textContent = '';
        };

        const setError = (name, msg) => {
          const f = form.querySelector(`[data-field="${name}"]`);
          if (!f) return;
          f.classList.add('has-error');
          const err = f.querySelector('.field-error');
          if (err) err.textContent = msg;
          valid = false;
        };

        ['name', 'email', 'phone', 'message'].forEach(clearError);

        const name = (window.Spade.Security ? window.Spade.Security.cleanText(form.name.value, 100) : form.name.value.trim());
        const email = (window.Spade.Security ? window.Spade.Security.cleanText(form.email.value, 140) : form.email.value.trim());
        const phone = (window.Spade.Security ? window.Spade.Security.cleanText(form.phone.value, 40) : form.phone.value.trim());
        const company = (window.Spade.Security ? window.Spade.Security.cleanText(form.company.value, 120) : form.company.value.trim());
        const industry = form.industry.value;
        const budget = form.budget.value;
        const message = (window.Spade.Security ? window.Spade.Security.cleanText(form.message.value, 1200) : form.message.value.trim());
        const services = Array.from(form.querySelectorAll('input[name="services"]:checked')).map((el) => el.value);

        if (name.length < 2) setError('name', 'Please enter your full name.');
        const emailOk = window.Spade.Security ? window.Spade.Security.isValidEmail(email) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const phoneOk = window.Spade.Security ? window.Spade.Security.isValidPhone(phone) : phone.length >= 6;
        if (!emailOk) setError('email', 'Please enter a valid work email address.');
        if (!phoneOk) setError('phone', 'Please provide a valid phone or contact number.');
        if (message.length < 10) setError('message', 'Share a short note (at least 10 characters) about your goal.');

        if (!valid) {
          showToast('Please review the highlighted fields.');
          return;
        }

        const lead = {
          id: `SPD-${Math.floor(100000 + Math.random() * 900000)}`,
          submittedAt: new Date().toLocaleString(),
          name,
          email,
          phone,
          company,
          industry,
          budget,
          services,
          message
        };

        saveLead(lead);

        const originalMarkup = form.innerHTML;
        form.innerHTML = `
          <div class="form-success-state">
            <div class="success-badge">${V.ICONS.check}</div>
            <h3 style="font-size:1.7rem;font-weight:800;">Sent to Spade Solution Sales!</h3>
            <p style="color:var(--ink-700);margin-top:0.55rem;max-width:440px;margin-inline:auto;">Thank you, <strong>${escapeHtml(lead.name)}</strong>. Your inquiry has been logged with reference <strong>${lead.id}</strong>. Expect a reply within 24 hours.</p>
            <div class="receipt-box">
              <div class="receipt-row"><span>Email</span><strong>${escapeHtml(lead.email)}</strong></div>
              <div class="receipt-row"><span>Contact</span><strong>${escapeHtml(lead.phone)}</strong></div>
              <div class="receipt-row"><span>Industry</span><strong>${escapeHtml(lead.industry)}</strong></div>
              <div class="receipt-row"><span>Budget</span><strong>${escapeHtml(lead.budget)}</strong></div>
              <div class="receipt-row"><span>Services</span><strong style="text-align:right;">${escapeHtml(lead.services.length ? lead.services.join(', ') : 'Diagnostic Audit')}</strong></div>
            </div>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:0.7rem;">
              <button type="button" class="btn btn--yellow" data-copy-receipt>Copy Sales Brief</button>
              <button type="button" class="btn btn--secondary" data-send-another>Send Another Inquiry</button>
            </div>
          </div>`;

        form.querySelector('[data-copy-receipt]')?.addEventListener('click', () => {
          const text = formatLeadText(lead);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => showToast('Brief copied to clipboard!'));
          } else {
            showToast('Reference ' + lead.id + ' ready to share.');
          }
        });

        form.querySelector('[data-send-another]')?.addEventListener('click', () => {
          form.innerHTML = originalMarkup;
          preselectedServices = [];
          renderSavedLeadsNote(wrap);
        });

        renderSavedLeadsNote(wrap);
        showToast(`Inquiry ${lead.id} sent to sales!`);
      });
    });
  }

  function bindProblemSwitcher() {
    const panel = document.getElementById('ps-detail-panel');
    if (!panel) return;
    document.querySelectorAll('.ps-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.dataset.psId;
        const found = D.problemSolutions.find((p) => p.id === targetId);
        if (!found) return;

        document.querySelectorAll('.ps-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        panel.classList.add('is-switching');
        setTimeout(() => {
          panel.innerHTML = V.renderProblemPanelContent(found);
          bindNavigationTriggers(panel);
          panel.classList.remove('is-switching');
        }, 180);
      });
    });
  }

  function bindServiceFilters() {
    const grid = document.getElementById('services-catalog-grid');
    if (!grid) return;
    document.querySelectorAll('[data-service-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.serviceFilter;
        document.querySelectorAll('[data-service-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const filtered = filter === 'all' ? D.services : D.services.filter((s) => s.category === filter);
        grid.innerHTML = filtered
          .map((s, idx) => V.renderServiceTile(s, filtered.length === 1 ? 'bento-span-12' : s.image ? 'bento-span-6' : 'bento-span-4', idx * 45))
          .join('');
        setupScrollReveals();
        bindTileCursorSheen();
        bindNavigationTriggers(grid);
        grid.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        T.animateTiles(grid, { baseDelay: 15, step: 45, maxDelay: 320 });
      });
    });
  }

  function bindWorkFilters() {
    const grid = document.getElementById('work-catalog-grid');
    if (!grid) return;
    document.querySelectorAll('[data-work-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.workFilter;
        document.querySelectorAll('[data-work-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const filtered = filter === 'all' ? D.caseStudies : D.caseStudies.filter((c) => c.category === filter);
        grid.innerHTML = filtered.map((item, idx) => V.renderWorkCard(item, idx)).join('');
        bindTileCursorSheen();
        bindCaseStudyTriggers(grid);
        T.animateTiles(grid, { baseDelay: 15, step: 45, maxDelay: 320 });
      });
    });
  }

  function bindAnalyticsControls() {
    const body = document.getElementById('analytics-body');
    if (body) {
      document.querySelectorAll('[data-analytics-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.analyticsKey;
          document.querySelectorAll('[data-analytics-key]').forEach((b) => b.classList.toggle('is-active', b === btn));
          body.style.opacity = '0.2';
          body.style.transform = 'translateY(8px)';
          body.style.transition = 'opacity 0.2s ease, transform 0.25s ease';
          setTimeout(() => {
            body.innerHTML = V.renderDashboardBody(key);
            body.style.opacity = '1';
            body.style.transform = 'translateY(0)';
            T.animateTiles(body, { baseDelay: 10, step: 40, maxDelay: 280 });
          }, 160);
        });
      });
    }

    // ROI Calculator
    const leadsInput = document.getElementById('roi-leads');
    const dealInput = document.getElementById('roi-deal');
    const liftInput = document.getElementById('roi-lift');
    if (leadsInput && dealInput && liftInput) {
      const updateRoi = () => {
        const leads = Number(leadsInput.value);
        const deal = Number(dealInput.value);
        const lift = Number(liftInput.value) / 100;
        const baseCloseRate = 0.15;
        const incrementalMonthly = leads * baseCloseRate * lift * deal;
        const incrementalAnnual = incrementalMonthly * 12;

        document.getElementById('roi-leads-val').textContent = leads.toLocaleString();
        document.getElementById('roi-deal-val').textContent = C.formatCurrency(deal);
        document.getElementById('roi-lift-val').textContent = `+${Math.round(lift * 100)}%`;
        document.getElementById('roi-annual-output').textContent = C.formatCurrency(incrementalAnnual);
        document.getElementById('roi-monthly-output').textContent = `+${C.formatCurrency(incrementalMonthly)} / mo`;
      };
      [leadsInput, dealInput, liftInput].forEach((el) => el.addEventListener('input', updateRoi));
      updateRoi();
    }
  }

  function openCaseDialog(caseId) {
    const item = D.caseStudies.find((c) => c.id === caseId);
    const dialog = document.getElementById('case-dialog');
    const body = document.getElementById('case-dialog-body');
    if (!item || !dialog || !body) return;

    body.innerHTML = `
      <div class="dialog-media">
        <img src="${item.image}" alt="${item.title}" />
        <button type="button" class="dialog-close" data-close-dialog aria-label="Close case study">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="dialog-content">
        <div>
          <span class="eyebrow eyebrow--yellow">${item.client}</span>
          <h2 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:800;margin-top:0.75rem;">${item.title}</h2>
        </div>
        <div class="dialog-metrics">
          ${item.results
            .map(
              (r) => `
              <div class="dialog-metric-box">
                <div style="font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-500);">${r.label}</div>
                <div style="font-family:var(--font-display);font-size:1.55rem;font-weight:800;color:var(--orange-ink);margin-top:0.2rem;">${r.value}</div>
              </div>`
            )
            .join('')}
        </div>
        <div class="ps-split">
          <div class="ps-box ps-box--problem">
            <div class="ps-box-label">The Challenge</div>
            <p>${item.challenge}</p>
          </div>
          <div class="ps-box ps-box--solution">
            <div class="ps-box-label">Spade Solution</div>
            <p>${item.solution}</p>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;padding-top:0.5rem;">
          <div class="tag-row" style="margin:0;padding:0;">
            ${item.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
          <button type="button" class="btn btn--primary" data-dialog-cta>
            Want Results Like This? ${V.ICONS.arrow}
          </button>
        </div>
      </div>`;

    body.querySelector('[data-close-dialog]')?.addEventListener('click', () => dialog.close());
    body.querySelector('[data-dialog-cta]')?.addEventListener('click', () => {
      dialog.close();
      navigateTo('contact');
    });

    document.body.classList.add('modal-open');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function bindCaseStudyTriggers(scope = document) {
    scope.querySelectorAll('[data-case-id]').forEach((card) => {
      const open = () => openCaseDialog(card.dataset.caseId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function bindNavigationTriggers(scope = document) {
    scope.querySelectorAll('[data-navigate]').forEach((el) => {
      el.addEventListener('click', () => {
        const dest = el.dataset.navigate;
        navigateTo(dest);
      });
    });

    const SERVICE_PREFILL_MAP = {
      'Real Estate Video Editing': 'Real Estate Video Editing',
      'Video Editing for All Businesses': 'Video Editing for All Businesses',
      'Global Video Production & Retainers': 'Global Video Retainer',
      'SEO & Script Writing': 'SEO & Script Writing',
      'Enterprise Analytical Tools': 'Enterprise Analytical Tools',
      'Custom Website Creation': 'Website Creation',
      'Business & Sales Consultancy': 'Sales & Forum Consultancy'
    };

    scope.querySelectorAll('[data-prefill-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svc = btn.dataset.prefillService;
        const matched = SERVICE_PREFILL_MAP[svc] || D.serviceOptions.find((o) =>
          o.toLowerCase().includes(svc.toLowerCase().split(' ')[0])
        );
        preselectedServices = matched ? [matched] : [];
        navigateTo('contact');
      });
    });
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0E0B08' : '#F97316');

    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Day mode' : 'Switch to Night mode');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to Day mode' : 'Switch to Night mode');
    }

    const mobileLabel = document.getElementById('mobile-theme-label');
    if (mobileLabel) mobileLabel.textContent = theme === 'dark' ? 'Night' : 'Day';
  }

  function toggleTheme(sourceEvent) {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    const rect = sourceEvent?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 180;
    const y = rect ? rect.top + rect.height / 2 : 40;
    document.documentElement.style.setProperty('--theme-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-y', `${y}px`);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !prefersReduced) {
      document.documentElement.classList.add('is-theme-switching');
      const vt = document.startViewTransition(() => applyTheme(next));
      vt.finished.finally(() => {
        document.documentElement.classList.remove('is-theme-switching');
      });
    } else {
      applyTheme(next);
    }
    showToast(next === 'dark' ? 'Night Mode active' : 'Day Mode active');
  }

  function setupSectionRail() {
    const rail = document.getElementById('section-rail');
    if (sectionObserver) {
      sectionObserver.disconnect();
      sectionObserver = null;
    }
    if (!rail) return;

    const sections = Array.from(document.querySelectorAll('#app-view section[data-section-label]'));
    if (!sections.length || currentRoute !== 'home') {
      rail.classList.remove('is-visible');
      rail.innerHTML = '';
      return;
    }

    rail.innerHTML = sections
      .map(
        (sec, idx) => `
        <button type="button" class="rail-dot ${idx === 0 ? 'is-active' : ''}"
          data-scroll-target="${sec.id}"
          data-label="${sec.dataset.sectionLabel}"
          aria-label="Jump to ${sec.dataset.sectionLabel}"></button>`
      )
      .join('');

    rail.querySelectorAll('.rail-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = document.getElementById(dot.dataset.scrollTarget);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    rail.classList.add('is-visible');

    if ('IntersectionObserver' in window) {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (!visible.length) return;
          const activeId = visible[0].target.id;
          rail.querySelectorAll('.rail-dot').forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.scrollTarget === activeId);
          });
        },
        { threshold: [0.22, 0.45, 0.65], rootMargin: '-12% 0px -30% 0px' }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  function closeAllCustomSelects(exceptWrap = null) {
    document.querySelectorAll('.custom-select.is-open').forEach((w) => {
      if (w !== exceptWrap) {
        w.classList.remove('is-open', 'is-open-up');
        w.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function enhanceCustomSelects(scope = document) {
    const selects = scope.querySelectorAll('select');
    const chevronSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
    const checkSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

    selects.forEach((select) => {
      if (select.dataset.enhanced === '1') return;
      select.dataset.enhanced = '1';

      const isCompact = select.classList.contains('admin-status-select');
      const wrap = document.createElement('div');
      wrap.className = `custom-select${isCompact ? ' custom-select--compact' : ''}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'custom-select-trigger';
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false');
      if (select.getAttribute('aria-label')) {
        trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
      }

      const valueEl = document.createElement('span');
      valueEl.className = 'custom-select-value';

      const chevronEl = document.createElement('span');
      chevronEl.className = 'custom-select-chevron';
      chevronEl.innerHTML = chevronSvg;

      trigger.appendChild(valueEl);
      trigger.appendChild(chevronEl);

      const menu = document.createElement('ul');
      menu.className = 'custom-select-menu';
      menu.setAttribute('role', 'listbox');

      const syncFromNative = () => {
        const selectedOpt = select.options[select.selectedIndex] || select.options[0];
        valueEl.textContent = selectedOpt ? selectedOpt.textContent : '';
        menu.querySelectorAll('.custom-select-option').forEach((btn, idx) => {
          const isSel = idx === select.selectedIndex;
          btn.classList.toggle('is-selected', isSel);
          btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
        });
      };

      Array.from(select.options).forEach((opt, idx) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'none');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'custom-select-option';
        btn.setAttribute('role', 'option');
        btn.dataset.index = String(idx);

        const labelSpan = document.createElement('span');
        labelSpan.textContent = opt.textContent;
        const checkSpan = document.createElement('span');
        checkSpan.className = 'custom-select-check';
        checkSpan.innerHTML = checkSvg;

        btn.appendChild(labelSpan);
        btn.appendChild(checkSpan);

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          select.selectedIndex = idx;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          syncFromNative();
          wrap.classList.remove('is-open', 'is-open-up');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        });

        li.appendChild(btn);
        menu.appendChild(li);
      });

      const openMenu = () => {
        closeAllCustomSelects(wrap);
        const rect = trigger.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const flipUp = spaceBelow < 260 && rect.top > spaceBelow;
        wrap.classList.toggle('is-open-up', flipUp);
        wrap.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      };

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (wrap.classList.contains('is-open')) {
          wrap.classList.remove('is-open', 'is-open-up');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          openMenu();
        }
      });

      trigger.addEventListener('keydown', (e) => {
        const opts = Array.from(menu.querySelectorAll('.custom-select-option'));
        if (e.key === 'Escape') {
          wrap.classList.remove('is-open', 'is-open-up');
          trigger.setAttribute('aria-expanded', 'false');
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!wrap.classList.contains('is-open')) {
            openMenu();
            return;
          }
          const delta = e.key === 'ArrowDown' ? 1 : -1;
          const nextIdx = (select.selectedIndex + delta + opts.length) % opts.length;
          select.selectedIndex = nextIdx;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          syncFromNative();
          opts[nextIdx]?.scrollIntoView({ block: 'nearest' });
        }
      });

      select.parentNode.insertBefore(wrap, select);
      wrap.appendChild(select);
      select.classList.add('custom-select-native');
      select.setAttribute('tabindex', '-1');
      wrap.appendChild(trigger);
      wrap.appendChild(menu);

      // Forward label clicks to the custom trigger smoothly
      if (select.id) {
        const label = scope.querySelector(`label[for="${select.id}"]`) || document.querySelector(`label[for="${select.id}"]`);
        label?.addEventListener('click', (e) => {
          e.preventDefault();
          trigger.focus();
          openMenu();
        });
      }

      syncFromNative();
    });
  }

  function getRouteHtml(route) {
    // Cache pure static/CMS-backed route templates (invalidated on CMS save/reset or contact prefill)
    if (route !== 'contact' && route !== 'admin' && viewCache.has(route)) {
      return viewCache.get(route);
    }
    let html = '';
    switch (route) {
      case 'services':
        html = V.servicesView();
        break;
      case 'work':
        html = V.workView();
        break;
      case 'consultancy':
        html = V.consultancyView();
        break;
      case 'contact':
        return V.contactView(preselectedServices);
      case 'admin':
        return window.Spade.Admin.renderAdminStudio();
      default:
        html = V.homeView();
        break;
    }
    viewCache.set(route, html);
    return html;
  }

  function renderView(route) {
    const container = document.getElementById('app-view');
    if (!container) return;

    currentRoute = route;
    document.title = route === 'home' ? 'Spade Solution — Creative Studio, Analytics & Consultancy' : `${ROUTE_LABELS[route]} · Spade Solution`;
    container.innerHTML = getRouteHtml(route);

    syncActiveNavLinks(route);
    setupScrollReveals();
    setupSectionRail();
    bindTileCursorSheen();
    bindNavigationTriggers(container);
    bindCaseStudyTriggers(container);
    bindProblemSwitcher();
    bindServiceFilters();
    bindWorkFilters();
    bindAnalyticsControls();
    bindSalesForms();

    if (route === 'admin' && window.Spade.Admin) {
      window.Spade.Admin.bind(container, {
        rerender: () => {
          viewCache.clear();
          renderView('admin');
        },
        showToast,
        navigateTo
      });
    }

    enhanceCustomSelects(container);
  }

  function navigateTo(route, { skipTransition = false } = {}) {
    const safeRoute = ROUTE_LABELS[route] ? route : 'home';
    closeMobileDrawer();

    if (safeRoute === currentRoute && !skipTransition) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const fromIdx = ROUTE_ORDER.indexOf(currentRoute);
    const toIdx = ROUTE_ORDER.indexOf(safeRoute);
    const direction = toIdx >= fromIdx ? 1 : -1;

    // Move sliding nav pill on frame 0 so the click feels instantaneous
    syncActiveNavLinks(safeRoute);

    const updateHash = () => {
      const targetHash = `#/${safeRoute}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    };

    if (skipTransition) {
      renderView(safeRoute);
      window.scrollTo(0, 0);
      return;
    }

    T.transitionTo(
      ROUTE_LABELS[safeRoute],
      () => {
        updateHash();
        renderView(safeRoute);
        window.scrollTo(0, 0);
      },
      direction
    );
  }

  function initHeaderAndChrome() {
    const header = document.getElementById('site-header');
    const progress = document.getElementById('scroll-progress');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const dialog = document.getElementById('case-dialog');

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        header?.classList.toggle('is-scrolled', y > 24);
        if (progress) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? Math.min(1, y / max) : 0;
          progress.style.transform = `scaleX(${pct})`;
        }

        // Subtle silky parallax depth on the hero visual
        const heroImgCard = document.querySelector('.hero-image-card');
        if (heroImgCard && y < 900) {
          heroImgCard.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
        }
      },
      { passive: true }
    );

    // Day / Night theme toggle buttons (desktop + mobile drawer)
    applyTheme(getCurrentTheme());
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
    document.getElementById('mobile-theme-toggle')?.addEventListener('click', (e) => {
      toggleTheme(e);
      closeMobileDrawer();
    });

    menuToggle?.addEventListener('click', () => {
      const open = mobileDrawer?.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Dialog light-dismiss + scroll unlock
    if (dialog) {
      dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
    }

    window.addEventListener('resize', () => {
      measureNavMetrics();
      updateNavIndicator();
      if (window.innerWidth > 820) closeMobileDrawer();
    });

    window.addEventListener('popstate', () => {
      const next = parseRouteFromHash();
      if (next !== currentRoute) {
        const fromIdx = ROUTE_ORDER.indexOf(currentRoute);
        const toIdx = ROUTE_ORDER.indexOf(next);
        const direction = toIdx >= fromIdx ? 1 : -1;
        T.transitionTo(
          ROUTE_LABELS[next],
          () => {
            renderView(next);
            window.scrollTo(0, 0);
          },
          direction
        );
      }
    });

    // Bind persistent nav + footer links
    bindNavigationTriggers(document);

    // iOS 26 Liquid Glass hover lens gliding softly under non-active nav links
    const desktopNav = document.getElementById('desktop-nav');
    if (desktopNav) {
      let hoverLens = desktopNav.querySelector('.nav-hover-lens');
      if (!hoverLens) {
        hoverLens = document.createElement('span');
        hoverLens.className = 'nav-hover-lens';
        hoverLens.setAttribute('aria-hidden', 'true');
        desktopNav.prepend(hoverLens);
      }

      desktopNav.querySelectorAll('.nav-link[data-nav-item]').forEach((btn) => {
        btn.addEventListener('pointerenter', () => {
          if (btn.classList.contains('is-active')) {
            hoverLens.style.opacity = '0';
            return;
          }
          const m = navMetrics.get(btn.dataset.navItem);
          if (!m) return;
          hoverLens.style.width = `${m.width}px`;
          hoverLens.style.transform = `translate3d(${m.x}px, 0, 0)`;
          hoverLens.style.opacity = '1';
        });
      });

      desktopNav.addEventListener('pointerleave', () => {
        hoverLens.style.opacity = '0';
      });
    }

    // Light-dismiss custom rounded dropdowns on outside click or Escape
    document.addEventListener('click', (e) => {
      if (!e.target.closest?.('.custom-select')) {
        closeAllCustomSelects();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllCustomSelects();
    });
  }

  function init() {
    window.Spade.Security?.applyDeviceProfile();
    window.Spade.CMS?.init();
    // Sync header/footer brand text with any saved CMS overrides (keep navbar tagline compact!)
    document.querySelectorAll('.brand-name').forEach((el) => {
      if (D.brand?.name) el.textContent = D.brand.name;
    });
    const footerTag = document.querySelector('.site-footer .brand-tag');
    if (footerTag && D.brand?.tagline) footerTag.textContent = D.brand.tagline;

    T.init();
    initHeaderAndChrome();
    initGlobalCursorGlow();
    measureNavMetrics();
    const initialRoute = parseRouteFromHash();
    renderView(initialRoute);
    preloadCoreAssets();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureNavMetrics();
        updateNavIndicator();
      });
    }
    setTimeout(() => {
      measureNavMetrics();
      updateNavIndicator();
    }, 100);
  }

  return { init, navigateTo };
})();

document.addEventListener('DOMContentLoaded', () => {
  window.Spade.App.init();
});
