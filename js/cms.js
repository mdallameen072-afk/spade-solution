/* ==========================================================================
   SPADE SOLUTION — Local Content Management Store (Admin Studio Persistence)
   Lets the owner edit brand details, hero copy, services, testimonials, and
   FAQs directly in the browser with instant live preview & JSON export/import.
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.CMS = (() => {
  const S = window.Spade.Security;
  const CMS_KEY = 'spade_solution_cms_content_v2';
  const AUTH_KEY = 'spade_solution_admin_auth_v1';
  const SESSION_KEY = 'spade_solution_admin_unlocked_v1';
  const LEADS_KEY = 'spade_solution_sales_leads_v1';

  let defaultSnapshot = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function init() {
    if (!defaultSnapshot && window.Spade.DATA) {
      defaultSnapshot = clone(window.Spade.DATA);
    }
    applySavedOverrides();
  }

  function getSavedOverrides() {
    return S.storage.get(CMS_KEY, null);
  }

  function sanitizeBrand(b, fallback) {
    return {
      name: S.cleanText(b?.name || fallback.name, 80),
      tagline: S.cleanText(b?.tagline || fallback.tagline, 100),
      email: S.cleanText(b?.email || fallback.email, 120),
      phone: S.cleanText(b?.phone || fallback.phone, 40),
      hours: S.cleanText(b?.hours || fallback.hours, 120),
      location: S.cleanText(b?.location || fallback.location, 140)
    };
  }

  function sanitizeHero(h, fallback) {
    return {
      eyebrow: S.cleanText(h?.eyebrow || fallback.eyebrow, 100),
      headlineStart: S.cleanText(h?.headlineStart || fallback.headlineStart, 100),
      headlineHighlight: S.cleanText(h?.headlineHighlight || fallback.headlineHighlight, 40),
      headlineEnd: S.cleanText(h?.headlineEnd || fallback.headlineEnd, 100),
      copy: S.cleanText(h?.copy || fallback.copy, 420),
      primaryCta: S.cleanText(h?.primaryCta || fallback.primaryCta, 60),
      secondaryCta: S.cleanText(h?.secondaryCta || fallback.secondaryCta, 60)
    };
  }

  function sanitizeServices(list) {
    if (!Array.isArray(list)) return null;
    return list.slice(0, 24).map((item, idx) => ({
      id: S.cleanText(item?.id || `svc-${Date.now()}-${idx}`, 60).replace(/[^a-zA-Z0-9_-]/g, ''),
      category: ['video', 'growth', 'tech', 'advisory'].includes(item?.category) ? item.category : 'growth',
      title: S.cleanText(item?.title || 'Untitled Service', 90),
      badge: S.cleanText(item?.badge || 'Solution', 40),
      accent: ['default', 'yellow', 'orange', 'cream'].includes(item?.accent) ? item.accent : 'default',
      image: item?.image ? S.sanitizeUrl(item.image, '') : null,
      summary: S.cleanText(item?.summary || '', 360),
      features: Array.isArray(item?.features)
        ? item.features.map((f) => S.cleanText(f, 120)).filter(Boolean).slice(0, 8)
        : [],
      metric: S.cleanText(item?.metric || '', 50)
    }));
  }

  function sanitizeTestimonials(list) {
    if (!Array.isArray(list)) return null;
    return list.slice(0, 12).map((t) => ({
      initials: S.cleanText(t?.initials || 'SP', 4).toUpperCase(),
      name: S.cleanText(t?.name || 'Client', 80),
      role: S.cleanText(t?.role || '', 120),
      quote: S.cleanText(t?.quote || '', 420)
    }));
  }

  function sanitizeFaqs(list) {
    if (!Array.isArray(list)) return null;
    return list.slice(0, 20).map((f) => ({
      q: S.cleanText(f?.q || '', 180),
      a: S.cleanText(f?.a || '', 520)
    }));
  }

  function applySavedOverrides() {
    if (!defaultSnapshot || !window.Spade.DATA) return;
    const saved = getSavedOverrides();
    const base = clone(defaultSnapshot);

    if (saved && typeof saved === 'object') {
      if (saved.brand) base.brand = sanitizeBrand(saved.brand, base.brand);
      if (saved.hero) base.hero = sanitizeHero(saved.hero, base.hero);
      const svcs = sanitizeServices(saved.services);
      if (svcs && svcs.length) base.services = svcs;
      const tests = sanitizeTestimonials(saved.testimonials);
      if (tests && tests.length) base.testimonials = tests;
      const faqs = sanitizeFaqs(saved.faqs);
      if (faqs && faqs.length) base.faqs = faqs;
    }

    // Mutate DATA object properties in-place so existing references stay synchronized
    Object.keys(base).forEach((k) => {
      window.Spade.DATA[k] = base[k];
    });
  }

  function saveContent(partial) {
    const current = getSavedOverrides() || {};
    const merged = {
      ...current,
      ...partial,
      updatedAt: new Date().toISOString()
    };
    const ok = S.storage.set(CMS_KEY, merged);
    applySavedOverrides();
    return ok;
  }

  function resetAllContent() {
    S.storage.remove(CMS_KEY);
    applySavedOverrides();
  }

  function exportPayload() {
    const D = window.Spade.DATA;
    return {
      app: 'Spade Solution CMS Backup',
      exportedAt: new Date().toISOString(),
      brand: D.brand,
      hero: D.hero,
      services: D.services,
      testimonials: D.testimonials,
      faqs: D.faqs
    };
  }

  function importPayload(rawJson) {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid JSON backup structure.');
    }
    const next = {};
    if (parsed.brand) next.brand = sanitizeBrand(parsed.brand, defaultSnapshot.brand);
    if (parsed.hero) next.hero = sanitizeHero(parsed.hero, defaultSnapshot.hero);
    const svcs = sanitizeServices(parsed.services);
    if (svcs && svcs.length) next.services = svcs;
    const tests = sanitizeTestimonials(parsed.testimonials);
    if (tests && tests.length) next.testimonials = tests;
    const faqs = sanitizeFaqs(parsed.faqs);
    if (faqs && faqs.length) next.faqs = faqs;
    saveContent(next);
    return next;
  }

  // --- Owner Passcode Lock (Local convenience gate; pair with real Auth server in production) ---
  function hasPasscode() {
    const auth = S.storage.get(AUTH_KEY, null);
    return Boolean(auth && auth.salt && auth.hash);
  }

  function isUnlocked() {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }

  function setUnlocked(flag) {
    try {
      if (flag) window.sessionStorage.setItem(SESSION_KEY, '1');
      else window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  }

  async function createPasscode(passcode) {
    const clean = String(passcode || '').trim();
    if (clean.length < 4) throw new Error('Choose a passcode with at least 4 characters.');
    const salt = S.generateSalt();
    const hash = await S.hashPasscode(clean, salt);
    S.storage.set(AUTH_KEY, { salt, hash, createdAt: new Date().toISOString() });
    setUnlocked(true);
  }

  async function verifyPasscode(passcode) {
    const auth = S.storage.get(AUTH_KEY, null);
    if (!auth || !auth.salt || !auth.hash) return false;
    const computed = await S.hashPasscode(String(passcode || '').trim(), auth.salt);
    const ok = computed === auth.hash;
    if (ok) setUnlocked(true);
    return ok;
  }

  function lockAdmin() {
    setUnlocked(false);
  }

  function resetPasscode() {
    S.storage.remove(AUTH_KEY);
    setUnlocked(false);
  }

  // --- Sales Leads Management ---
  function getLeads() {
    const list = S.storage.get(LEADS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function updateLeadStatus(leadId, status) {
    const allowed = ['New', 'Contacted', 'Qualified', 'Won', 'Archived'];
    if (!allowed.includes(status)) return;
    const list = getLeads().map((l) => (l.id === leadId ? { ...l, status } : l));
    S.storage.set(LEADS_KEY, list);
  }

  function deleteLead(leadId) {
    const list = getLeads().filter((l) => l.id !== leadId);
    S.storage.set(LEADS_KEY, list);
  }

  function exportLeadsCsv() {
    const leads = getLeads();
    const headers = ['Reference', 'Submitted', 'Status', 'Name', 'Email', 'Contact', 'Company', 'Industry', 'Budget', 'Services', 'Message'];
    const rows = leads.map((l) => [
      l.id,
      l.submittedAt,
      l.status || 'New',
      l.name,
      l.email,
      l.phone,
      l.company || '',
      l.industry || '',
      l.budget || '',
      Array.isArray(l.services) ? l.services.join('; ') : '',
      l.message || ''
    ]);
    return [headers, ...rows].map((row) => row.map(S.safeCsvCell).join(',')).join('\n');
  }

  return {
    init,
    getSavedOverrides,
    saveContent,
    resetAllContent,
    exportPayload,
    importPayload,
    hasPasscode,
    isUnlocked,
    createPasscode,
    verifyPasscode,
    lockAdmin,
    resetPasscode,
    getLeads,
    updateLeadStatus,
    deleteLead,
    exportLeadsCsv
  };
})();
