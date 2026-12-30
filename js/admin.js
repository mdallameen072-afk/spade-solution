/* ==========================================================================
   SPADE SOLUTION — Owner Admin Studio (Editable Content Card & Leads Inbox)
   Allows editing Brand Info, Hero Copy, Services, Testimonials, FAQs,
   and managing submitted Sales Leads with CSV/JSON backup & local passcode.
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.Admin = (() => {
  const S = window.Spade.Security;
  const CMS = window.Spade.CMS;
  const D = window.Spade.DATA;

  let activeTab = 'brand';

  function esc(v) {
    return S.escapeHtml(v);
  }

  function renderAuthGate() {
    const isSetup = !CMS.hasPasscode();
    return `
      <div class="view-stage">
        <section class="page-hero">
          <div class="container" style="max-width:560px;">
            <div class="tile form-card admin-gate">
              <span class="eyebrow"><span class="eyebrow-dot"></span>Owner Admin Card</span>
              <h1 style="font-size:clamp(1.75rem,3vw,2.35rem);font-weight:800;margin-top:0.85rem;">
                ${isSetup ? 'Create your local Admin passcode' : 'Unlock Admin Content Studio'}
              </h1>
              <p style="font-size:0.94rem;color:var(--ink-700);margin-top:0.65rem;line-height:1.6;">
                ${
                  isSetup
                    ? 'Set a passcode (4+ characters) to protect your editing workspace in this browser. It is stored as a salted SHA-256 hash—never in plain text.'
                    : 'Enter your owner passcode to edit website text, services, FAQs, testimonials, and review incoming sales leads.'
                }
              </p>

              <form id="admin-auth-form" style="margin-top:1.5rem;display:grid;gap:1rem;" novalidate>
                <div class="field" id="admin-pass-field">
                  <label for="admin-pass-input">${isSetup ? 'New Passcode' : 'Owner Passcode'}</label>
                  <input id="admin-pass-input" type="password" autocomplete="${isSetup ? 'new-password' : 'current-password'}" placeholder="Enter at least 4 characters" required />
                  <div class="field-error" id="admin-pass-error" aria-live="polite"></div>
                </div>
                ${
                  isSetup
                    ? `<div class="field">
                        <label for="admin-pass-confirm">Confirm Passcode</label>
                        <input id="admin-pass-confirm" type="password" autocomplete="new-password" placeholder="Re-enter passcode" required />
                      </div>`
                    : ''
                }
                <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">
                  ${isSetup ? 'Create Passcode & Open Editor' : 'Unlock Admin Studio'}
                </button>
              </form>

              <div class="admin-security-note">
                <strong>Production Security Note:</strong> This browser passcode is convenient for local editing. When deploying publicly, pair <code>#/admin</code> with Cloudflare Zero Trust / IP allow-list or real server-side authentication.
              </div>

              ${
                !isSetup
                  ? `<div style="margin-top:1rem;text-align:center;">
                      <button type="button" class="btn btn--ghost btn--sm" id="admin-reset-pass">Forgot passcode? Reset local lock</button>
                    </div>`
                  : ''
              }
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderBrandTab() {
    const b = D.brand;
    const h = D.hero;
    return `
      <form id="admin-brand-form" class="tile admin-panel">
        <div class="admin-panel-head">
          <div>
            <h3>Brand Contact &amp; Hero Copy</h3>
            <p>Changes save immediately and update every page across the live website.</p>
          </div>
          <button type="submit" class="btn btn--primary btn--sm">Save Changes</button>
        </div>

        <h4 class="admin-subheading">Brand &amp; Sales Details</h4>
        <div class="form-grid">
          <div class="field">
            <label for="adm-b-name">Brand Name</label>
            <input id="adm-b-name" name="name" value="${esc(b.name)}" required />
          </div>
          <div class="field">
            <label for="adm-b-tag">Tagline</label>
            <input id="adm-b-tag" name="tagline" value="${esc(b.tagline)}" />
          </div>
          <div class="field">
            <label for="adm-b-email">Sales Email</label>
            <input id="adm-b-email" name="email" type="email" value="${esc(b.email)}" />
          </div>
          <div class="field">
            <label for="adm-b-phone">Phone / WhatsApp</label>
            <input id="adm-b-phone" name="phone" value="${esc(b.phone)}" />
          </div>
          <div class="field">
            <label for="adm-b-hours">Support Hours / SLA</label>
            <input id="adm-b-hours" name="hours" value="${esc(b.hours)}" />
          </div>
          <div class="field">
            <label for="adm-b-loc">Location / Coverage</label>
            <input id="adm-b-loc" name="location" value="${esc(b.location)}" />
          </div>
        </div>

        <h4 class="admin-subheading" style="margin-top:1.75rem;">Home Hero Section</h4>
        <div class="form-grid">
          <div class="field field--full">
            <label for="adm-h-eye">Hero Eyebrow Pill</label>
            <input id="adm-h-eye" name="eyebrow" value="${esc(h.eyebrow)}" />
          </div>
          <div class="field">
            <label for="adm-h-start">Headline Start</label>
            <input id="adm-h-start" name="headlineStart" value="${esc(h.headlineStart)}" />
          </div>
          <div class="field">
            <label for="adm-h-hi">Highlighted Word (Orange Gradient)</label>
            <input id="adm-h-hi" name="headlineHighlight" value="${esc(h.headlineHighlight)}" />
          </div>
          <div class="field field--full">
            <label for="adm-h-end">Headline End</label>
            <input id="adm-h-end" name="headlineEnd" value="${esc(h.headlineEnd)}" />
          </div>
          <div class="field field--full">
            <label for="adm-h-copy">Hero Description</label>
            <textarea id="adm-h-copy" name="copy">${esc(h.copy)}</textarea>
          </div>
          <div class="field">
            <label for="adm-h-pcta">Primary Button Text</label>
            <input id="adm-h-pcta" name="primaryCta" value="${esc(h.primaryCta)}" />
          </div>
          <div class="field">
            <label for="adm-h-scta">Secondary Button Text</label>
            <input id="adm-h-scta" name="secondaryCta" value="${esc(h.secondaryCta)}" />
          </div>
        </div>
      </form>`;
  }

  function renderServicesTab() {
    const cards = D.services
      .map(
        (svc, i) => `
        <div class="tile admin-item-card" data-svc-index="${i}">
          <div class="admin-item-head">
            <span class="tile-badge">#${i + 1} · ${esc(svc.category)}</span>
            <button type="button" class="btn btn--ghost btn--sm" data-delete-svc="${i}" style="color:#B91C1C;">Remove</button>
          </div>
          <div class="form-grid">
            <div class="field">
              <label>Service Title</label>
              <input data-svc-field="title" value="${esc(svc.title)}" />
            </div>
            <div class="field">
              <label>Badge Label</label>
              <input data-svc-field="badge" value="${esc(svc.badge)}" />
            </div>
            <div class="field">
              <label>Category</label>
              <select data-svc-field="category">
                <option value="video" ${svc.category === 'video' ? 'selected' : ''}>Video Editing</option>
                <option value="growth" ${svc.category === 'growth' ? 'selected' : ''}>SEO &amp; Script Writing</option>
                <option value="tech" ${svc.category === 'tech' ? 'selected' : ''}>Analytics &amp; Websites</option>
                <option value="advisory" ${svc.category === 'advisory' ? 'selected' : ''}>Business Consultancy</option>
              </select>
            </div>
            <div class="field">
              <label>Highlight Metric</label>
              <input data-svc-field="metric" value="${esc(svc.metric)}" placeholder="e.g. 3.4× faster inquiries" />
            </div>
            <div class="field">
              <label>Card Accent Color</label>
              <select data-svc-field="accent">
                <option value="default" ${svc.accent === 'default' ? 'selected' : ''}>Crisp White</option>
                <option value="cream" ${svc.accent === 'cream' ? 'selected' : ''}>Warm Cream</option>
                <option value="yellow" ${svc.accent === 'yellow' ? 'selected' : ''}>Sunburst Yellow</option>
                <option value="orange" ${svc.accent === 'orange' ? 'selected' : ''}>Solar Orange</option>
              </select>
            </div>
            <div class="field">
              <label>Image Path (optional)</label>
              <input data-svc-field="image" value="${esc(svc.image || '')}" placeholder="assets/service-realestate.jpg" />
            </div>
            <div class="field field--full">
              <label>Description</label>
              <textarea data-svc-field="summary" style="min-height:76px;">${esc(svc.summary)}</textarea>
            </div>
            <div class="field field--full">
              <label>Bullet Features (one per line)</label>
              <textarea data-svc-field="features" style="min-height:84px;">${esc((svc.features || []).join('\n'))}</textarea>
            </div>
          </div>
        </div>`
      )
      .join('');

    return `
      <div class="tile admin-panel">
        <div class="admin-panel-head">
          <div>
            <h3>Services Editor (${D.services.length})</h3>
            <p>Edit existing service cards, add new offerings, or update key metrics.</p>
          </div>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
            <button type="button" class="btn btn--secondary btn--sm" id="admin-add-svc">+ Add Service</button>
            <button type="button" class="btn btn--primary btn--sm" id="admin-save-svcs">Save All Services</button>
          </div>
        </div>
        <div class="admin-items-stack" id="admin-svc-list">${cards}</div>
      </div>`;
  }

  function renderTestimonialsTab() {
    const cards = D.testimonials
      .map(
        (t, i) => `
        <div class="tile admin-item-card" data-test-index="${i}">
          <div class="admin-item-head">
            <span class="tile-badge">Review #${i + 1}</span>
            <button type="button" class="btn btn--ghost btn--sm" data-delete-test="${i}" style="color:#B91C1C;">Remove</button>
          </div>
          <div class="form-grid">
            <div class="field">
              <label>Client Name</label>
              <input data-test-field="name" value="${esc(t.name)}" />
            </div>
            <div class="field">
              <label>Avatar Initials</label>
              <input data-test-field="initials" value="${esc(t.initials)}" maxlength="4" />
            </div>
            <div class="field field--full">
              <label>Role &amp; Company</label>
              <input data-test-field="role" value="${esc(t.role)}" />
            </div>
            <div class="field field--full">
              <label>Quote</label>
              <textarea data-test-field="quote" style="min-height:80px;">${esc(t.quote)}</textarea>
            </div>
          </div>
        </div>`
      )
      .join('');

    return `
      <div class="tile admin-panel">
        <div class="admin-panel-head">
          <div>
            <h3>Client Testimonials (${D.testimonials.length})</h3>
            <p>Keep social proof fresh with your latest real estate, commercial brand, and enterprise wins.</p>
          </div>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
            <button type="button" class="btn btn--secondary btn--sm" id="admin-add-test">+ Add Testimonial</button>
            <button type="button" class="btn btn--primary btn--sm" id="admin-save-tests">Save Testimonials</button>
          </div>
        </div>
        <div class="admin-items-stack" id="admin-test-list">${cards}</div>
      </div>`;
  }

  function renderFaqsTab() {
    const cards = D.faqs
      .map(
        (f, i) => `
        <div class="tile admin-item-card" data-faq-index="${i}">
          <div class="admin-item-head">
            <span class="tile-badge">FAQ #${i + 1}</span>
            <button type="button" class="btn btn--ghost btn--sm" data-delete-faq="${i}" style="color:#B91C1C;">Remove</button>
          </div>
          <div class="form-grid">
            <div class="field field--full">
              <label>Question</label>
              <input data-faq-field="q" value="${esc(f.q)}" />
            </div>
            <div class="field field--full">
              <label>Answer</label>
              <textarea data-faq-field="a" style="min-height:76px;">${esc(f.a)}</textarea>
            </div>
          </div>
        </div>`
      )
      .join('');

    return `
      <div class="tile admin-panel">
        <div class="admin-panel-head">
          <div>
            <h3>FAQs Editor (${D.faqs.length})</h3>
            <p>Update common sales questions displayed on the Home and Contact pages.</p>
          </div>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
            <button type="button" class="btn btn--secondary btn--sm" id="admin-add-faq">+ Add FAQ</button>
            <button type="button" class="btn btn--primary btn--sm" id="admin-save-faqs">Save FAQs</button>
          </div>
        </div>
        <div class="admin-items-stack" id="admin-faq-list">${cards}</div>
      </div>`;
  }

  function renderLeadsTab() {
    const leads = CMS.getLeads();
    const listHtml = leads.length
      ? leads
          .map(
            (l) => `
            <div class="tile admin-lead-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;">
                <div>
                  <span class="tile-badge">${esc(l.id)}</span>
                  <h4 style="font-size:1.12rem;margin-top:0.45rem;">${esc(l.name)}</h4>
                  <div style="font-size:0.84rem;color:var(--ink-500);">${esc(l.company || 'Individual')} · ${esc(l.industry || 'General')} · ${esc(l.submittedAt || '')}</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                  <select class="admin-status-select" data-lead-status="${esc(l.id)}" aria-label="Lead status">
                    ${['New', 'Contacted', 'Qualified', 'Won', 'Archived']
                      .map((st) => `<option value="${st}" ${(l.status || 'New') === st ? 'selected' : ''}>${st}</option>`)
                      .join('')}
                  </select>
                  <button type="button" class="btn btn--ghost btn--sm" data-delete-lead="${esc(l.id)}" style="color:#B91C1C;">Delete</button>
                </div>
              </div>
              <div class="admin-lead-meta">
                <span><strong>Email:</strong> ${esc(l.email)}</span>
                <span><strong>Contact:</strong> ${esc(l.phone)}</span>
                <span><strong>Budget:</strong> ${esc(l.budget || 'Not set')}</span>
              </div>
              <div style="font-size:0.88rem;color:var(--ink-700);margin-top:0.5rem;"><strong>Services:</strong> ${esc((l.services || []).join(', ') || 'General Diagnostic')}</div>
              <p style="font-size:0.9rem;color:var(--ink-900);margin-top:0.5rem;padding:0.75rem 0.9rem;border-radius:12px;background:var(--bg-canvas);border:1px solid var(--ink-150);">${esc(l.message)}</p>
            </div>`
          )
          .join('')
      : `<div style="padding:2.5rem 1rem;text-align:center;color:var(--ink-500);">No sales inquiries saved yet. Submit the Contact form on Home or Contact Sales to see leads appear here immediately.</div>`;

    return `
      <div class="tile admin-panel">
        <div class="admin-panel-head">
          <div>
            <h3>Sales Leads Inbox (${leads.length})</h3>
            <p>Track every lead submitted through the landing page and export safely to CSV.</p>
          </div>
          <button type="button" class="btn btn--yellow btn--sm" id="admin-export-csv" ${leads.length ? '' : 'disabled'}>Export CSV</button>
        </div>
        <div class="admin-items-stack">${listHtml}</div>
      </div>`;
  }

  function renderSecurityTab() {
    const zeroCookies = S.auditZeroCookies();
    const lowPower = document.documentElement.classList.contains('low-power-mode');
    return `
      <div class="tile admin-panel">
        <div class="admin-panel-head">
          <div>
            <h3>Backup, Security &amp; Publish</h3>
            <p>Export your edited content as JSON, restore backups, or reset to factory defaults.</p>
          </div>
        </div>

        <div class="kpi-grid" style="margin-bottom:1.5rem;">
          <div class="kpi-card">
            <div class="kpi-label">3rd-Party Cookies</div>
            <div class="kpi-value">${zeroCookies ? '0 Active' : 'Detected'}</div>
            <span class="kpi-delta">${zeroCookies ? 'Clean privacy' : 'Check extensions'}</span>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">XSS Escaping</div>
            <div class="kpi-value">Strict</div>
            <span class="kpi-delta">All outputs escaped</span>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">CSP Headers</div>
            <div class="kpi-value">Active</div>
            <span class="kpi-delta">See _headers file</span>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Device Profile</div>
            <div class="kpi-value">${lowPower ? 'Light' : 'Full'}</div>
            <span class="kpi-delta">${lowPower ? 'Low-end tuned' : '60fps motion'}</span>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-bottom:1.35rem;">
          <button type="button" class="btn btn--primary btn--sm" id="admin-export-json">Download Content JSON</button>
          <label class="btn btn--secondary btn--sm" style="cursor:pointer;">
            Import Content JSON
            <input type="file" id="admin-import-json" accept="application/json,.json" hidden />
          </label>
          <button type="button" class="btn btn--secondary btn--sm" id="admin-reset-content">Reset Content to Defaults</button>
          <button type="button" class="btn btn--ghost btn--sm" id="admin-lock-btn">Lock Admin Studio</button>
        </div>

        <div class="admin-security-note">
          <strong>Firewall &amp; IP Protocol Checklist:</strong> Static files include <code>_headers</code> and strict <code>Content-Security-Policy</code>. To enforce a live WAF firewall, DDoS protection, TLS 1.3 HTTPS, and IP rate-limiting under heavy global traffic, deploy behind <strong>Cloudflare Pages</strong> (instructions saved in <code>SECURITY_AND_DEPLOY.md</code>).
        </div>
      </div>`;
  }

  function renderAdminStudio() {
    if (!CMS.isUnlocked()) {
      return renderAuthGate();
    }

    const tabs = [
      { id: 'brand', label: 'Brand & Hero' },
      { id: 'services', label: `Services (${D.services.length})` },
      { id: 'testimonials', label: `Testimonials (${D.testimonials.length})` },
      { id: 'faqs', label: `FAQs (${D.faqs.length})` },
      { id: 'leads', label: `Leads (${CMS.getLeads().length})` },
      { id: 'security', label: 'Backup & Security' }
    ];

    let bodyHtml = '';
    if (activeTab === 'brand') bodyHtml = renderBrandTab();
    else if (activeTab === 'services') bodyHtml = renderServicesTab();
    else if (activeTab === 'testimonials') bodyHtml = renderTestimonialsTab();
    else if (activeTab === 'faqs') bodyHtml = renderFaqsTab();
    else if (activeTab === 'leads') bodyHtml = renderLeadsTab();
    else bodyHtml = renderSecurityTab();

    return `
      <div class="view-stage">
        <section class="page-hero" style="padding-bottom:1.25rem;">
          <div class="container">
            <div class="page-hero-card" style="padding:clamp(1.5rem,3vw,2.4rem);display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
              <div>
                <span class="eyebrow"><span class="eyebrow-dot"></span>Owner Admin Card · Editable CMS</span>
                <h1 style="font-size:clamp(1.75rem,3.4vw,2.65rem);font-weight:800;margin-top:0.65rem;">Edit your website content <span class="text-gradient">live</span>.</h1>
              </div>
              <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
                <button type="button" class="btn btn--secondary btn--sm" data-navigate="home">Preview Live Site</button>
                <button type="button" class="btn btn--ghost btn--sm" id="admin-lock-top">Lock</button>
              </div>
            </div>
          </div>
        </section>

        <section class="section" style="padding-top:0.5rem;">
          <div class="container">
            <div class="filter-bar" role="tablist" aria-label="Admin sections">
              ${tabs
                .map(
                  (t) => `<button type="button" class="filter-pill ${activeTab === t.id ? 'is-active' : ''}" data-admin-tab="${t.id}" role="tab" aria-selected="${activeTab === t.id}">${t.label}</button>`
                )
                .join('')}
            </div>
            <div id="admin-tab-body">${bodyHtml}</div>
          </div>
        </section>
      </div>`;
  }

  function downloadFile(filename, content, type = 'text/plain') {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bind(container, { rerender, showToast, navigateTo }) {
    // 1. Auth gate handlers
    const authForm = container.querySelector('#admin-auth-form');
    if (authForm) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const passInput = container.querySelector('#admin-pass-input');
        const confirmInput = container.querySelector('#admin-pass-confirm');
        const err = container.querySelector('#admin-pass-error');
        const field = container.querySelector('#admin-pass-field');
        const val = (passInput?.value || '').trim();

        field?.classList.remove('has-error');
        if (err) err.textContent = '';

        try {
          if (!CMS.hasPasscode()) {
            if (val.length < 4) throw new Error('Please choose at least 4 characters.');
            if (confirmInput && val !== confirmInput.value.trim()) {
              throw new Error('Passcodes do not match.');
            }
            await CMS.createPasscode(val);
            showToast('Admin passcode created & unlocked!');
            rerender();
          } else {
            const ok = await CMS.verifyPasscode(val);
            if (!ok) throw new Error('Incorrect passcode. Please try again.');
            showToast('Welcome back to Spade Admin Studio');
            rerender();
          }
        } catch (ex) {
          field?.classList.add('has-error');
          if (err) err.textContent = ex.message;
        }
      });

      container.querySelector('#admin-reset-pass')?.addEventListener('click', () => {
        if (window.confirm('Reset the local Admin passcode lock in this browser?')) {
          CMS.resetPasscode();
          showToast('Local passcode reset. Set a new one now.');
          rerender();
        }
      });
      return;
    }

    // 2. Tabs
    container.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.adminTab;
        rerender();
      });
    });

    container.querySelector('#admin-lock-top')?.addEventListener('click', () => {
      CMS.lockAdmin();
      showToast('Admin Studio locked.');
      rerender();
    });

    container.querySelector('#admin-lock-btn')?.addEventListener('click', () => {
      CMS.lockAdmin();
      showToast('Admin Studio locked.');
      rerender();
    });

    container.querySelector('[data-navigate="home"]')?.addEventListener('click', () => {
      navigateTo('home');
    });

    // 3. Brand & Hero save
    container.querySelector('#admin-brand-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      CMS.saveContent({
        brand: {
          name: fd.get('name'),
          tagline: fd.get('tagline'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          hours: fd.get('hours'),
          location: fd.get('location')
        },
        hero: {
          eyebrow: fd.get('eyebrow'),
          headlineStart: fd.get('headlineStart'),
          headlineHighlight: fd.get('headlineHighlight'),
          headlineEnd: fd.get('headlineEnd'),
          copy: fd.get('copy'),
          primaryCta: fd.get('primaryCta'),
          secondaryCta: fd.get('secondaryCta')
        }
      });
      // Also update brand header/footer name live (keep navbar tagline compact!)
      document.querySelectorAll('.brand-name').forEach((el) => {
        if (D.brand?.name) el.textContent = D.brand.name;
      });
      const footerTag = document.querySelector('.site-footer .brand-tag');
      if (footerTag && D.brand?.tagline) footerTag.textContent = D.brand.tagline;
      showToast('Brand & Hero changes saved live!');
    });

    // 4. Services editor
    const readServicesFromDom = () => {
      return Array.from(container.querySelectorAll('[data-svc-index]')).map((card, idx) => {
        const prev = D.services[idx] || {};
        const featRaw = card.querySelector('[data-svc-field="features"]').value;
        return {
          id: prev.id || `svc-${Date.now()}-${idx}`,
          title: card.querySelector('[data-svc-field="title"]').value,
          badge: card.querySelector('[data-svc-field="badge"]').value,
          category: card.querySelector('[data-svc-field="category"]').value,
          metric: card.querySelector('[data-svc-field="metric"]').value,
          accent: card.querySelector('[data-svc-field="accent"]').value,
          image: card.querySelector('[data-svc-field="image"]').value.trim() || null,
          summary: card.querySelector('[data-svc-field="summary"]').value,
          features: featRaw.split('\n').map((s) => s.trim()).filter(Boolean)
        };
      });
    };

    container.querySelector('#admin-save-svcs')?.addEventListener('click', () => {
      CMS.saveContent({ services: readServicesFromDom() });
      showToast('Services updated across the live site!');
      rerender();
    });

    container.querySelector('#admin-add-svc')?.addEventListener('click', () => {
      const list = readServicesFromDom();
      list.push({
        id: `svc-${Date.now()}`,
        category: 'growth',
        title: 'New Custom Service',
        badge: 'New Offering',
        accent: 'cream',
        image: null,
        summary: 'Describe how Spade Solution diagnoses and solves this business problem.',
        features: ['Tailored strategy & discovery', 'Fast global delivery'],
        metric: 'Custom ROI'
      });
      CMS.saveContent({ services: list });
      showToast('New service card added — edit and save!');
      rerender();
    });

    container.querySelectorAll('[data-delete-svc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.deleteSvc);
        const list = readServicesFromDom();
        if (list.length <= 1) {
          showToast('Keep at least one service on the site.');
          return;
        }
        list.splice(idx, 1);
        CMS.saveContent({ services: list });
        showToast('Service removed.');
        rerender();
      });
    });

    // 5. Testimonials editor
    const readTestsFromDom = () =>
      Array.from(container.querySelectorAll('[data-test-index]')).map((card) => ({
        name: card.querySelector('[data-test-field="name"]').value,
        initials: card.querySelector('[data-test-field="initials"]').value,
        role: card.querySelector('[data-test-field="role"]').value,
        quote: card.querySelector('[data-test-field="quote"]').value
      }));

    container.querySelector('#admin-save-tests')?.addEventListener('click', () => {
      CMS.saveContent({ testimonials: readTestsFromDom() });
      showToast('Testimonials updated!');
      rerender();
    });

    container.querySelector('#admin-add-test')?.addEventListener('click', () => {
      const list = readTestsFromDom();
      list.push({ initials: 'CL', name: 'New Client', role: 'Founder · Company', quote: 'Add client feedback here.' });
      CMS.saveContent({ testimonials: list });
      rerender();
    });

    container.querySelectorAll('[data-delete-test]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.deleteTest);
        const list = readTestsFromDom();
        if (list.length <= 1) return;
        list.splice(idx, 1);
        CMS.saveContent({ testimonials: list });
        rerender();
      });
    });

    // 6. FAQs editor
    const readFaqsFromDom = () =>
      Array.from(container.querySelectorAll('[data-faq-index]')).map((card) => ({
        q: card.querySelector('[data-faq-field="q"]').value,
        a: card.querySelector('[data-faq-field="a"]').value
      }));

    container.querySelector('#admin-save-faqs')?.addEventListener('click', () => {
      CMS.saveContent({ faqs: readFaqsFromDom() });
      showToast('FAQs saved live!');
      rerender();
    });

    container.querySelector('#admin-add-faq')?.addEventListener('click', () => {
      const list = readFaqsFromDom();
      list.push({ q: 'New question?', a: 'Write a clear, helpful answer.' });
      CMS.saveContent({ faqs: list });
      rerender();
    });

    container.querySelectorAll('[data-delete-faq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.deleteFaq);
        const list = readFaqsFromDom();
        if (list.length <= 1) return;
        list.splice(idx, 1);
        CMS.saveContent({ faqs: list });
        rerender();
      });
    });

    // 7. Leads Inbox
    container.querySelectorAll('[data-lead-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        CMS.updateLeadStatus(sel.dataset.leadStatus, sel.value);
        showToast(`Lead marked as ${sel.value}`);
      });
    });

    container.querySelectorAll('[data-delete-lead]').forEach((btn) => {
      btn.addEventListener('click', () => {
        CMS.deleteLead(btn.dataset.deleteLead);
        showToast('Lead removed.');
        rerender();
      });
    });

    container.querySelector('#admin-export-csv')?.addEventListener('click', () => {
      const csv = CMS.exportLeadsCsv();
      downloadFile('spade-solution-leads.csv', csv, 'text/csv;charset=utf-8');
      showToast('Leads exported safely to CSV!');
    });

    // 8. Backup & Reset
    container.querySelector('#admin-export-json')?.addEventListener('click', () => {
      const json = JSON.stringify(CMS.exportPayload(), null, 2);
      downloadFile('spade-solution-content-backup.json', json, 'application/json');
      showToast('Content backup downloaded!');
    });

    container.querySelector('#admin-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          CMS.importPayload(String(reader.result || ''));
          showToast('Content backup imported live!');
          rerender();
        } catch {
          showToast('Import failed. Please select a valid Spade Solution JSON backup file.');
        }
      };
      reader.readAsText(file);
    });

    container.querySelector('#admin-reset-content')?.addEventListener('click', () => {
      if (window.confirm('Restore all brand, hero, services, testimonials, and FAQs back to defaults?')) {
        CMS.resetAllContent();
        showToast('Content restored to defaults.');
        rerender();
      }
    });
  }

  return { renderAdminStudio, bind };
})();
