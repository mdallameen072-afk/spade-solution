/* ==========================================================================
   SPADE SOLUTION — View Templates (Home, Services, Work, Analytics, Contact)
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.Views = (() => {
  const D = window.Spade.DATA;
  const C = window.Spade.Charts;
  const esc = (v) => (window.Spade.Security ? window.Spade.Security.escapeHtml(v) : String(v ?? ''));

  // Crisp stroke-based UI icons (no raw emojis)
  const ICONS = {
    arrow: `<svg class="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    video: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3"/></svg>`,
    seo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    chart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-9"/></svg>`,
    web: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18"/><path d="M8 7h.01"/><path d="M12 7h.01"/></svg>`,
    compass: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/></svg>`,
    mail: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>`,
    phone: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
    globe: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
    star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg>`,
    spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`
  };

  function serviceIcon(id) {
    if (id.startsWith('video')) return ICONS.video;
    if (id === 'seo-scripts') return ICONS.seo;
    if (id === 'analytics-enterprise') return ICONS.chart;
    if (id === 'web-creation') return ICONS.web;
    return ICONS.compass;
  }

  function renderSpadeLogoSvg(size = 22) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.4C9.1 6.7 4 9.7 4 14.2c0 2.7 2.1 4.6 4.7 4.6 1.5 0 2.6-.7 3.3-1.7.7 1 1.8 1.7 3.3 1.7 2.6 0 4.7-1.9 4.7-4.6 0-4.5-5.1-7.5-8-11.8Z" fill="#FFFFFF"/>
        <path d="M10.8 17.5h2.4l.7 4.1h-3.8l.7-4.1Z" fill="#FEF08A"/>
      </svg>`;
  }

  function renderServiceTile(service, spanClass = 'bento-span-4', delay = 0) {
    const toneClass =
      service.accent === 'yellow'
        ? 'tile--yellow'
        : service.accent === 'orange'
        ? 'tile--orange'
        : service.accent === 'cream'
        ? 'tile--cream'
        : '';

    const featuresHtml = service.features
      .map((f) => `<li>${ICONS.check}<span>${esc(f)}</span></li>`)
      .join('');

    if (service.image) {
      return `
        <article class="tile service-tile service-tile--media ${toneClass} ${spanClass} reveal" style="--reveal-delay:${delay}ms">
          <div class="service-media-wrap">
            <img src="${esc(service.image)}" alt="${esc(service.title)}" decoding="async" />
          </div>
          <div class="service-media-body">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
              <span class="tile-badge">${esc(service.badge)}</span>
              <span style="font-family:var(--font-mono);font-size:0.78rem;font-weight:700;${service.accent === 'orange' ? 'color:#FEF08A;' : 'color:var(--orange-ink);'}">${esc(service.metric)}</span>
            </div>
            <h3 class="service-title">${esc(service.title)}</h3>
            <p class="service-desc">${esc(service.summary)}</p>
            <ul class="service-list">${featuresHtml}</ul>
            <button type="button" class="tile-footer-link" data-prefill-service="${esc(service.title)}">
              Request this solution ${ICONS.arrow}
            </button>
          </div>
        </article>`;
    }

    return `
      <article class="tile service-tile ${toneClass} ${spanClass} reveal" style="--reveal-delay:${delay}ms">
        <div>
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;">
            <div class="service-icon-box">${serviceIcon(service.id)}</div>
            <span class="tile-badge">${esc(service.badge)}</span>
          </div>
          <h3 class="service-title">${esc(service.title)}</h3>
          <p class="service-desc">${esc(service.summary)}</p>
          <ul class="service-list">${featuresHtml}</ul>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
          <button type="button" class="tile-footer-link" data-prefill-service="${esc(service.title)}">
            Get a proposal ${ICONS.arrow}
          </button>
          <span style="font-family:var(--font-mono);font-size:0.78rem;font-weight:700;${service.accent === 'yellow' ? 'color:var(--ink-950);' : 'color:var(--orange-ink);'}">${esc(service.metric)}</span>
        </div>
      </article>`;
  }

  function renderProblemSolutionSection() {
    const first = D.problemSolutions[0];
    const tabs = D.problemSolutions
      .map(
        (item, idx) => `
        <button type="button" class="ps-tab ${idx === 0 ? 'is-active' : ''}" data-ps-id="${item.id}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">
          <div>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span class="ps-tab-num">${item.num}</span>
              <span class="ps-tab-title">${item.label}</span>
            </div>
            <p class="ps-tab-sub">${item.sub}</p>
          </div>
          <span style="color:var(--orange-ink);">${ICONS.arrow}</span>
        </button>`
      )
      .join('');

    return `
      <div class="ps-grid">
        <div class="ps-tabs" role="tablist" aria-label="Business problem scenarios">
          ${tabs}
        </div>
        <div class="tile tile--cream ps-panel" id="ps-detail-panel" role="tabpanel">
          ${renderProblemPanelContent(first)}
        </div>
      </div>`;
  }

  function renderProblemPanelContent(item) {
    return `
      <div>
        <span class="eyebrow eyebrow--yellow">${item.num} · Diagnostic Snapshot</span>
        <h3 style="font-size:clamp(1.5rem,2.5vw,2rem);font-weight:800;margin-top:0.9rem;">${item.label}</h3>
      </div>
      <div class="ps-split">
        <div class="ps-box ps-box--problem">
          <div class="ps-box-label">The Bottleneck</div>
          <p>${item.problem}</p>
        </div>
        <div class="ps-box ps-box--solution">
          <div class="ps-box-label">Spade Solution</div>
          <p>${item.solution}</p>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;padding-top:1rem;border-top:1px solid var(--ink-150);">
        <div>
          <div style="font-size:0.74rem;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:var(--orange-ink);">Measured Outcome</div>
          <div style="font-family:var(--font-display);font-weight:800;font-size:1.15rem;color:var(--ink-950);margin-top:0.2rem;">${item.impact}</div>
        </div>
        <button type="button" class="btn btn--primary btn--sm" data-navigate="contact">
          Fix This For Me ${ICONS.arrow}
        </button>
      </div>`;
  }

  function renderWorkCard(item, index = 0) {
    return `
      <article class="tile work-card" data-case-id="${item.id}" tabindex="0" role="button" aria-label="Open case study: ${item.title}" style="animation-delay:${index * 60}ms">
        <div class="work-thumb">
          <img src="${item.image}" alt="${item.title}" decoding="async" />
          <span class="work-stat-pill">${item.stat}</span>
        </div>
        <div class="work-body">
          <div style="font-size:0.77rem;font-weight:700;color:var(--orange-ink);text-transform:uppercase;letter-spacing:0.04em;">${item.client}</div>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
          <div class="tag-row">
            ${item.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
        </div>
      </article>`;
  }

  function renderSalesForm(prefix = 'lead', preselected = []) {
    const checkboxes = D.serviceOptions
      .map((opt) => {
        const checked = preselected.includes(opt) ? 'checked' : '';
        return `
          <label class="chip-check">
            <input type="checkbox" name="services" value="${opt}" ${checked} />
            <span>${opt}</span>
          </label>`;
      })
      .join('');

    return `
      <div class="form-card reveal" data-sales-form-wrap>
        <form class="sales-form" data-form-prefix="${prefix}" novalidate>
          <div style="margin-bottom:1.35rem;">
            <span class="eyebrow"><span class="eyebrow-dot"></span>Direct to Sales Desk</span>
            <h3 style="font-size:clamp(1.45rem,2.4vw,1.9rem);font-weight:800;margin-top:0.75rem;">Tell us the problem. We'll map the solution.</h3>
            <p style="font-size:0.92rem;color:var(--ink-500);margin-top:0.4rem;">Share your details and our senior sales strategist will reply within 24 hours with next steps.</p>
          </div>

          <div class="form-grid">
            <div class="field" data-field="name">
              <label for="${prefix}-name">Full Name *</label>
              <input id="${prefix}-name" name="name" type="text" placeholder="e.g. Jordan Mitchell" autocomplete="name" required />
              <div class="field-error" aria-live="polite"></div>
            </div>

            <div class="field" data-field="email">
              <label for="${prefix}-email">Work Email Address *</label>
              <input id="${prefix}-email" name="email" type="email" placeholder="you@company.com" autocomplete="email" required />
              <div class="field-error" aria-live="polite"></div>
            </div>

            <div class="field" data-field="phone">
              <label for="${prefix}-phone">Phone / WhatsApp / Contact *</label>
              <input id="${prefix}-phone" name="phone" type="tel" placeholder="+1 (555) 019-2834" autocomplete="tel" required />
              <div class="field-error" aria-live="polite"></div>
            </div>

            <div class="field" data-field="company">
              <label for="${prefix}-company">Company / Practice Name</label>
              <input id="${prefix}-company" name="company" type="text" placeholder="Optional" autocomplete="organization" />
              <div class="field-error" aria-live="polite"></div>
            </div>

            <div class="field" data-field="industry">
              <label for="${prefix}-industry">Industry Focus</label>
              <select id="${prefix}-industry" name="industry">
                <option value="Real Estate">Real Estate</option>
                <option value="E-Commerce & Retail">E-Commerce &amp; Retail</option>
                <option value="Enterprise / B2B">Enterprise / B2B</option>
                <option value="Business Forum / Community">Business Forum / Community</option>
                <option value="SaaS / Technology">SaaS / Technology</option>
                <option value="Other Global Business">Other Global Business</option>
              </select>
              <div class="field-error" aria-live="polite"></div>
            </div>

            <div class="field" data-field="budget">
              <label for="${prefix}-budget">Estimated Monthly Investment</label>
              <select id="${prefix}-budget" name="budget">
                <option value="Under $1,500">Under $1,500</option>
                <option value="$1,500 – $4,000" selected>$1,500 – $4,000</option>
                <option value="$4,000 – $10,000">$4,000 – $10,000</option>
                <option value="$10,000+ Enterprise">$10,000+ Enterprise</option>
              </select>
              <div class="field-error" aria-live="polite"></div>
            </div>

            <div class="field field--full">
              <label>Services You Need</label>
              <div class="service-chips-picker">
                ${checkboxes}
              </div>
            </div>

            <div class="field field--full" data-field="message">
              <label for="${prefix}-message">What problem can we help solve? *</label>
              <textarea id="${prefix}-message" name="message" placeholder="Tell us about your video editing needs, SEO goals, analytics challenges, website ideas, or sales targets..." required></textarea>
              <div class="field-error" aria-live="polite"></div>
            </div>
          </div>

          <div style="margin-top:1.35rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
            <button type="submit" class="btn btn--primary btn--lg">
              Send Inquiry to Sales ${ICONS.arrow}
            </button>
            <span style="font-size:0.8rem;color:var(--ink-500);font-weight:600;">No spam · 24h global reply guarantee</span>
          </div>
          <div class="privacy-trust-pill">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            <span>Zero 3rd-party cookies · Strict input sanitization &amp; CSP active</span>
          </div>
        </form>

        <div class="saved-leads-slot"></div>
      </div>`;
  }

  function renderCtaBanner() {
    return `
      <section class="section" style="padding-top:1rem;">
        <div class="container">
          <div class="cta-banner reveal">
            <div>
              <h2>Ready to turn your biggest bottleneck into growth?</h2>
              <p>Connect with Spade Solution sales for a complimentary diagnostic spanning video editing, SEO & scripting, analytics tools, web design, or business consultancy.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;position:relative;z-index:2;">
              <button type="button" class="btn btn--secondary btn--lg" data-navigate="contact">
                Talk to Sales ${ICONS.arrow}
              </button>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ======================================================================
     VIEW 1: HOME (Landing & Sales Funnel)
     ====================================================================== */
  function homeView() {
    const marqueeLoop = [...D.marqueeItems, ...D.marqueeItems]
      .map((item) => `<span class="marquee-item"><span class="marquee-spark"></span>${item}</span>`)
      .join('');

    const processHtml = D.processSteps
      .map(
        (step, idx) => `
        <article class="tile process-step reveal" style="--reveal-delay:${idx * 75}ms">
          <div class="step-number">${step.num}</div>
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
        </article>`
      )
      .join('');

    const testimonialsHtml = D.testimonials
      .map(
        (t, idx) => `
        <article class="tile testimonial-card reveal" style="--reveal-delay:${idx * 80}ms">
          <div class="stars" aria-label="5 out of 5 stars">${ICONS.star.repeat(5)}</div>
          <p class="quote-text">“${esc(t.quote)}”</p>
          <div class="author-row">
            <div class="author-avatar">${esc(t.initials)}</div>
            <div>
              <div class="author-name">${esc(t.name)}</div>
              <div class="author-role">${esc(t.role)}</div>
            </div>
          </div>
        </article>`
      )
      .join('');

    const faqHtml = D.faqs
      .map(
        (f, idx) => `
        <details class="faq-item" ${idx === 0 ? 'open' : ''}>
          <summary>
            <span>${esc(f.q)}</span>
            <span class="faq-plus">${ICONS.plus}</span>
          </summary>
          <div class="faq-body">${esc(f.a)}</div>
        </details>`
      )
      .join('');

    return `
      <div class="view-stage">
        <!-- HERO -->
        <section class="hero" id="sec-hero" data-section-label="Overview">
          <div class="container">
            <div class="hero-grid">
              <div>
                <span class="eyebrow"><span class="eyebrow-dot"></span>${esc(D.hero.eyebrow)}</span>
                <h1 class="hero-title">
                  ${esc(D.hero.headlineStart)} <span class="text-gradient">${esc(D.hero.headlineHighlight)}</span> ${esc(D.hero.headlineEnd)}
                </h1>
                <p class="hero-copy">
                  ${esc(D.hero.copy)}
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn btn--primary btn--lg" data-navigate="contact">
                    ${esc(D.hero.primaryCta)} ${ICONS.arrow}
                  </button>
                  <button type="button" class="btn btn--secondary btn--lg" data-navigate="services">
                    ${esc(D.hero.secondaryCta)}
                  </button>
                </div>
                <div class="hero-metrics">
                  <div>
                    <div class="metric-value">18+</div>
                    <div class="metric-label">Countries served worldwide</div>
                  </div>
                  <div>
                    <div class="metric-value">3.4×</div>
                    <div class="metric-label">Avg inquiry lift after launch</div>
                  </div>
                  <div>
                    <div class="metric-value">24h</div>
                    <div class="metric-label">Sales & diagnostic response</div>
                  </div>
                </div>
              </div>

              <div class="hero-visual">
                <div class="floating-chip floating-chip--top">
                  <div class="chip-icon">${ICONS.video}</div>
                  <div>
                    <div class="chip-title">48h Video Delivery</div>
                    <div class="chip-sub">All Businesses · Global</div>
                  </div>
                </div>
                <div class="hero-image-card">
                  <img src="assets/hero-studio.jpg" alt="Spade Solution white, yellow, and orange sculptural architectural tiles" fetchpriority="high" decoding="async" />
                </div>
                <div class="floating-chip floating-chip--bottom">
                  <div class="chip-icon chip-icon--orange">${ICONS.chart}</div>
                  <div>
                    <div class="chip-title">+41% Sales Velocity</div>
                    <div class="chip-sub">Analytics & Advisory Systems</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- MARQUEE RIBBON -->
        <div class="marquee-band" aria-hidden="true">
          <div class="marquee-track">${marqueeLoop}</div>
        </div>

        <!-- BENTO SERVICES OVERVIEW -->
        <section class="section" id="sec-services" data-section-label="Services">
          <div class="container">
            <div class="section-header section-header--split reveal">
              <div>
                <span class="eyebrow eyebrow--yellow">Full-Stack Growth Ecosystem</span>
                <h2 class="section-title">Everything a modern business needs to <span class="text-highlight">stand out & sell</span>.</h2>
                <p class="section-subtitle">From cinematic edits and SEO scripts to enterprise analytics dashboards, custom web builds, and hands-on consultancy.</p>
              </div>
              <button type="button" class="btn btn--secondary" data-navigate="services">
                View Full Capabilities ${ICONS.arrow}
              </button>
            </div>

            <div class="bento-grid">
              ${D.services.map((s, idx) => renderServiceTile(s, s.image ? 'bento-span-6' : 'bento-span-4', idx * 45)).join('')}
            </div>
          </div>
        </section>

        <!-- PROBLEM -> SOLUTION SWITCHER -->
        <section class="section section--cream" id="sec-solutions" data-section-label="Solutions">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow">How Spade Solution Thinks</span>
              <h2 class="section-title">Pick your industry. See how we <span class="text-gradient">solve it</span>.</h2>
              <p class="section-subtitle">We do not sell disconnected tasks. Every engagement starts with finding the real constraint slowing your revenue.</p>
            </div>
            ${renderProblemSolutionSection()}
          </div>
        </section>

        <!-- FEATURED WORK PREVIEW -->
        <section class="section section--white" id="sec-work" data-section-label="Work">
          <div class="container">
            <div class="section-header section-header--split reveal">
              <div>
                <span class="eyebrow eyebrow--yellow">Proven Client Outcomes</span>
                <h2 class="section-title">Selected transformations across the globe.</h2>
              </div>
              <button type="button" class="btn btn--secondary" data-navigate="work">
                Explore All Case Studies ${ICONS.arrow}
              </button>
            </div>
            <div class="work-grid">
              ${D.caseStudies.slice(0, 3).map((item, idx) => renderWorkCard(item, idx)).join('')}
            </div>
          </div>
        </section>

        <!-- PROCESS -->
        <section class="section" id="sec-process" data-section-label="Process">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow">Smooth 4-Stage Delivery</span>
              <h2 class="section-title">From diagnosis to compounding sales.</h2>
            </div>
            <div class="process-grid">${processHtml}</div>
          </div>
        </section>

        <!-- TESTIMONIALS -->
        <section class="section section--solar">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow eyebrow--yellow">Client Voices</span>
              <h2 class="section-title">Trusted by founders, brands, and enterprise teams.</h2>
            </div>
            <div class="testimonial-grid">${testimonialsHtml}</div>
          </div>
        </section>

        <!-- DIRECT SALES LANDING CAPTURE SECTION -->
        <section class="section" id="home-contact" data-section-label="Contact Sales">
          <div class="container">
            <div class="contact-grid">
              <div class="contact-info-stack reveal">
                <div>
                  <span class="eyebrow"><span class="eyebrow-dot"></span>Get Connected With Sales</span>
                  <h2 class="section-title">Turn visitors into pipeline—starting with <span class="text-gradient">your business</span>.</h2>
                  <p class="section-subtitle">Leave your name, email, and contact number. Our team reviews your current setup and delivers a clear, zero-pressure solution plan.</p>
                </div>

                <div class="tile info-card">
                  <div class="info-icon">${ICONS.mail}</div>
                  <div>
                    <div style="font-weight:800;font-size:1rem;">Sales Email</div>
                    <div style="color:var(--ink-700);font-size:0.92rem;margin-top:0.15rem;">${esc(D.brand.email)}</div>
                    <div style="color:var(--ink-500);font-size:0.8rem;margin-top:0.15rem;">Direct routing to our senior strategist</div>
                  </div>
                </div>

                <div class="tile info-card">
                  <div class="info-icon">${ICONS.phone}</div>
                  <div>
                    <div style="font-weight:800;font-size:1rem;">Phone & WhatsApp</div>
                    <div style="color:var(--ink-700);font-size:0.92rem;margin-top:0.15rem;">${esc(D.brand.phone)}</div>
                    <div style="color:var(--ink-500);font-size:0.8rem;margin-top:0.15rem;">${esc(D.brand.hours)}</div>
                  </div>
                </div>

                <div class="tile info-card tile--yellow">
                  <div class="info-icon">${ICONS.globe}</div>
                  <div>
                    <div style="font-weight:800;font-size:1rem;">Global Delivery Coverage</div>
                    <div style="font-size:0.92rem;margin-top:0.15rem;">${esc(D.brand.location)}</div>
                  </div>
                </div>
              </div>

              ${renderSalesForm('home')}
            </div>
          </div>
        </section>

        <!-- FAQ -->
        <section class="section section--cream" id="sec-faq" data-section-label="FAQ">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow eyebrow--yellow">Questions Answered</span>
              <h2 class="section-title">Everything to know before we start.</h2>
            </div>
            <div class="faq-list">${faqHtml}</div>
          </div>
        </section>
      </div>`;
  }

  /* ======================================================================
     VIEW 2: SERVICES
     ====================================================================== */
  function servicesView() {
    return `
      <div class="view-stage">
        <section class="page-hero">
          <div class="container">
            <div class="page-hero-card">
              <span class="eyebrow"><span class="eyebrow-dot"></span>Full Service Suite</span>
              <h1 class="page-hero-title">Creative precision meets <span class="text-gradient">enterprise strategy</span>.</h1>
              <p class="section-subtitle" style="max-width:700px;">Whether you need video editing for any type of business, end-to-end SEO & script writing, enterprise analytics software, custom websites, or sales consultancy—we align every deliverable to revenue.</p>
            </div>
          </div>
        </section>

        <section class="section" style="padding-top:1rem;">
          <div class="container">
            <div class="filter-bar" role="group" aria-label="Filter services">
              <button type="button" class="filter-pill is-active" data-service-filter="all">All Services (${D.services.length})</button>
              <button type="button" class="filter-pill" data-service-filter="video">Video Editing</button>
              <button type="button" class="filter-pill" data-service-filter="growth">SEO & Script Writing</button>
              <button type="button" class="filter-pill" data-service-filter="tech">Analytics & Websites</button>
              <button type="button" class="filter-pill" data-service-filter="advisory">Business Consultancy</button>
            </div>

            <div class="bento-grid" id="services-catalog-grid">
              ${D.services.map((s, idx) => renderServiceTile(s, s.image ? 'bento-span-6' : 'bento-span-4', idx * 50)).join('')}
            </div>
          </div>
        </section>

        ${renderCtaBanner()}
      </div>`;
  }

  /* ======================================================================
     VIEW 3: WORK / CASE STUDIES
     ====================================================================== */
  function workView() {
    return `
      <div class="view-stage">
        <section class="page-hero">
          <div class="container">
            <div class="page-hero-card">
              <span class="eyebrow eyebrow--yellow">Case Studies & Results</span>
              <h1 class="page-hero-title">Real problems solved. <span class="text-gradient">Measurable</span> growth.</h1>
              <p class="section-subtitle" style="max-width:680px;">Select any project tile to inspect the challenge, the tailored Spade Solution architecture, and verified business outcomes.</p>
            </div>
          </div>
        </section>

        <section class="section" style="padding-top:1rem;">
          <div class="container">
            <div class="filter-bar" role="group" aria-label="Filter case studies">
              <button type="button" class="filter-pill is-active" data-work-filter="all">All Work</button>
              <button type="button" class="filter-pill" data-work-filter="video">Video Production</button>
              <button type="button" class="filter-pill" data-work-filter="growth">SEO & Scripts</button>
              <button type="button" class="filter-pill" data-work-filter="tech">Analytics & Web</button>
              <button type="button" class="filter-pill" data-work-filter="advisory">Consultancy & Forums</button>
            </div>

            <div class="work-grid" id="work-catalog-grid">
              ${D.caseStudies.map((item, idx) => renderWorkCard(item, idx)).join('')}
            </div>
          </div>
        </section>

        ${renderCtaBanner()}
      </div>`;
  }

  /* ======================================================================
     VIEW 4: ANALYTICS & CONSULTANCY
     ====================================================================== */
  function renderDashboardBody(key) {
    const ds = D.analyticsDatasets[key] || D.analyticsDatasets.enterprise;
    const kpisHtml = ds.kpis
      .map(
        (k) => `
        <div class="kpi-card">
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-value">${k.value}</div>
          <span class="kpi-delta">${k.delta}</span>
        </div>`
      )
      .join('');

    return `
      <div class="kpi-grid">${kpisHtml}</div>
      <div class="chart-layout">
        <div class="chart-panel">
          <h4>Revenue Index & Qualified Leads</h4>
          <p class="chart-caption">Interactive preview for ${ds.label} — bars show growth index, line tracks qualified inquiries</p>
          ${C.renderBarAreaChart(ds)}
        </div>
        <div class="chart-panel">
          <h4>Channel Attribution</h4>
          <p class="chart-caption">Share of sales influenced by each Spade Solution pillar</p>
          ${C.renderDonutChart(ds)}
        </div>
      </div>`;
  }

  function consultancyView() {
    return `
      <div class="view-stage">
        <section class="page-hero">
          <div class="container">
            <div class="page-hero-card">
              <span class="eyebrow"><span class="eyebrow-dot"></span>Enterprise Intelligence & Advisory</span>
              <h1 class="page-hero-title">Clarity in your data. Momentum in your <span class="text-gradient">sales</span>.</h1>
              <p class="section-subtitle" style="max-width:720px;">Explore how Spade Solution equips enterprises with custom analytical dashboards and partners directly with leadership to strengthen business forums, playbooks, and closing rates.</p>
            </div>
          </div>
        </section>

        <!-- INTERACTIVE ANALYTICS PREVIEW -->
        <section class="section" style="padding-top:1rem;">
          <div class="container">
            <div class="analytics-shell reveal">
              <div class="analytics-toolbar">
                <div>
                  <h2 style="font-size:1.5rem;font-weight:800;">Live Enterprise Analytics Preview</h2>
                  <p style="font-size:0.88rem;color:var(--ink-500);margin-top:0.2rem;">Switch sectors to see tailored KPI tracking built by Spade Solution</p>
                </div>
                <div class="filter-bar" style="margin-bottom:0;" role="group" aria-label="Analytics dataset selector">
                  <button type="button" class="filter-pill is-active" data-analytics-key="enterprise">Enterprise & B2B</button>
                  <button type="button" class="filter-pill" data-analytics-key="realestate">Real Estate</button>
                  <button type="button" class="filter-pill" data-analytics-key="brands">Commercial &amp; Brands</button>
                </div>
              </div>
              <div id="analytics-body">${renderDashboardBody('enterprise')}</div>
            </div>
          </div>
        </section>

        <!-- INTERACTIVE ROI ESTIMATOR -->
        <section class="section section--cream">
          <div class="container">
            <div class="section-header reveal">
              <span class="eyebrow eyebrow--yellow">Sales Growth Simulator</span>
              <h2 class="section-title">Estimate your upside with Spade Solution.</h2>
              <p class="section-subtitle">Slide to match your current monthly inquiries and average deal value.</p>
            </div>

            <div class="roi-grid">
              <div class="tile roi-controls reveal">
                <div class="slider-group">
                  <label for="roi-leads">
                    <span>Monthly Leads / Inquiries</span>
                    <span class="slider-value" id="roi-leads-val">120</span>
                  </label>
                  <input id="roi-leads" type="range" min="20" max="1000" step="10" value="120" />
                </div>

                <div class="slider-group">
                  <label for="roi-deal">
                    <span>Average Deal / Client Value</span>
                    <span class="slider-value" id="roi-deal-val">$2,500</span>
                  </label>
                  <input id="roi-deal" type="range" min="300" max="25000" step="100" value="2500" />
                </div>

                <div class="slider-group">
                  <label for="roi-lift">
                    <span>Projected Conversion Lift</span>
                    <span class="slider-value" id="roi-lift-val">+38%</span>
                  </label>
                  <input id="roi-lift" type="range" min="15" max="85" step="1" value="38" />
                </div>
                <p style="font-size:0.8rem;color:var(--ink-500);">Illustrative estimate based on typical combined video, SEO, landing-page, and sales consultancy engagements.</p>
              </div>

              <div class="tile tile--orange roi-output reveal" style="--reveal-delay:90ms">
                <div>
                  <span class="tile-badge">Projected Annual Upside</span>
                  <div class="roi-big" id="roi-annual-output" style="margin-top:1.25rem;color:#FFFFFF;">$205k</div>
                  <p style="margin-top:0.65rem;color:rgba(255,255,255,0.92);font-size:0.95rem;">Estimated additional annual revenue from tighter storytelling, faster lead flow, and higher closing clarity.</p>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,0.28);">
                  <div>
                    <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;font-weight:700;color:#FEF08A;">Monthly Uplift</div>
                    <div id="roi-monthly-output" style="font-family:var(--font-display);font-weight:800;font-size:1.35rem;color:#FFFFFF;">+$17k / mo</div>
                  </div>
                  <button type="button" class="btn btn--secondary btn--sm" data-navigate="contact">
                    Build My Plan ${ICONS.arrow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- CONSULTANCY PILLARS -->
        <section class="section">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow">Business Consultancy Focus</span>
              <h2 class="section-title">Beyond tools—we sharpen how your team <span class="text-gradient">wins</span>.</h2>
            </div>
            <div class="bento-grid">
              <article class="tile tile--yellow bento-span-4 service-tile reveal">
                <div>
                  <div class="service-icon-box">${ICONS.compass}</div>
                  <h3 class="service-title">Business Forum Revitalization</h3>
                  <p class="service-desc">Structure engaging executive forums, community discussions, and member programs that spark genuine partnerships and sponsor value.</p>
                </div>
              </article>
              <article class="tile bento-span-4 service-tile reveal" style="--reveal-delay:75ms">
                <div>
                  <div class="service-icon-box">${ICONS.spark}</div>
                  <h3 class="service-title">Sales Pipeline Diagnostics</h3>
                  <p class="service-desc">Audit discovery calls, follow-up cadences, and landing-page friction so your sales team converts more conversations into signed deals.</p>
                </div>
              </article>
              <article class="tile tile--cream bento-span-4 service-tile reveal" style="--reveal-delay:150ms">
                <div>
                  <div class="service-icon-box">${ICONS.chart}</div>
                  <h3 class="service-title">Executive Problem-Finding</h3>
                  <p class="service-desc">Bring an experienced outside eye to pinpoint operational drag, unify metrics, and prioritize the highest-leverage fixes first.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        ${renderCtaBanner()}
      </div>`;
  }

  /* ======================================================================
     VIEW 5: DEDICATED CONTACT / SALES LANDING PAGE
     ====================================================================== */
  function contactView(preselectedServices = []) {
    const faqHtml = D.faqs
      .slice(0, 4)
      .map(
        (f, idx) => `
        <details class="faq-item" ${idx === 0 ? 'open' : ''}>
          <summary>
            <span>${esc(f.q)}</span>
            <span class="faq-plus">${ICONS.plus}</span>
          </summary>
          <div class="faq-body">${esc(f.a)}</div>
        </details>`
      )
      .join('');

    return `
      <div class="view-stage">
        <section class="page-hero">
          <div class="container">
            <div class="page-hero-card">
              <span class="eyebrow"><span class="eyebrow-dot"></span>Sales & Onboarding Landing Page</span>
              <h1 class="page-hero-title">Let's build your next <span class="text-gradient">breakthrough</span> together.</h1>
              <p class="section-subtitle" style="max-width:680px;">Send your name, email address, contact detail, and business challenge directly to Spade Solution sales. Expect a tailored reply within 24 hours.</p>
            </div>
          </div>
        </section>

        <section class="section" style="padding-top:1rem;">
          <div class="container">
            <div class="contact-grid">
              <div class="contact-info-stack reveal">
                <div class="tile tile--yellow info-card">
                  <div class="info-icon">${ICONS.spark}</div>
                  <div>
                    <div style="font-weight:800;font-size:1.05rem;">What happens next?</div>
                    <p style="font-size:0.9rem;margin-top:0.35rem;line-height:1.58;">1. Sales logs your inquiry & matches a domain specialist.<br/>2. You get a crisp problem→solution diagnostic note.<br/>3. Optional 20-minute strategy call to align scope & timeline.</p>
                  </div>
                </div>

                <div class="tile info-card">
                  <div class="info-icon">${ICONS.mail}</div>
                  <div>
                    <div style="font-weight:800;">Email Sales Directly</div>
                    <a href="mailto:${esc(D.brand.email)}" style="color:var(--orange-ink);font-weight:700;font-size:0.95rem;">${esc(D.brand.email)}</a>
                    <div style="font-size:0.82rem;color:var(--ink-500);margin-top:0.2rem;">For RFPs, video retainers & enterprise analytics</div>
                  </div>
                </div>

                <div class="tile info-card">
                  <div class="info-icon">${ICONS.phone}</div>
                  <div>
                    <div style="font-weight:800;">Phone / WhatsApp Desk</div>
                    <a href="tel:${esc(D.brand.phone.replace(/[^+\d]/g, ''))}" style="color:var(--ink-900);font-weight:700;font-size:0.95rem;">${esc(D.brand.phone)}</a>
                    <div style="font-size:0.82rem;color:var(--ink-500);margin-top:0.2rem;">${esc(D.brand.hours)}</div>
                  </div>
                </div>

                <div class="tile info-card tile--cream">
                  <div class="info-icon">${ICONS.globe}</div>
                  <div>
                    <div style="font-weight:800;">Worldwide Freelancing & Consultancy</div>
                    <div style="font-size:0.9rem;margin-top:0.2rem;">Serving Real Estate, Growing Brands & Enterprises of every type across every major time zone.</div>
                  </div>
                </div>
              </div>

              ${renderSalesForm('contact', preselectedServices)}
            </div>
          </div>
        </section>

        <section class="section section--cream">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow eyebrow--yellow">Sales FAQs</span>
              <h2 class="section-title">Quick answers before you reach out.</h2>
            </div>
            <div class="faq-list">${faqHtml}</div>
          </div>
        </section>
      </div>`;
  }

  return {
    ICONS,
    renderSpadeLogoSvg,
    renderProblemPanelContent,
    renderServiceTile,
    renderWorkCard,
    renderDashboardBody,
    homeView,
    servicesView,
    workView,
    consultancyView,
    contactView
  };
})();
