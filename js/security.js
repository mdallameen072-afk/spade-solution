/* ==========================================================================
   SPADE SOLUTION — Security, Sanitization & Low-End Device Compatibility
   Enforces zero 3rd-party cookies, strict output escaping, safe URLs,
   CSV formula protection, local passcode hashing, and low-RAM tuning.
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.Security = (() => {
  // Strictly escape untrusted strings before inserting into HTML
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"'`]/g, (ch) => {
      switch (ch) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        case '`': return '&#96;';
        default: return ch;
      }
    });
  }

  // Strip ASCII control characters and clamp maximum field length
  function cleanText(value, maxLen = 500) {
    return String(value == null ? '' : value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  // Allow only safe URL schemes (prevents javascript: / data: XSS)
  function sanitizeUrl(raw, fallback = '#') {
    const val = String(raw || '').trim();
    if (!val) return fallback;
    if (/^(https?:\/\/|mailto:|tel:|\/|assets\/|#)/i.test(val)) {
      return val;
    }
    return fallback;
  }

  // Protect CSV exports against Excel/Sheets formula injection (=, +, -, @)
  function safeCsvCell(value) {
    let s = String(value == null ? '' : value).replace(/\r?\n/g, ' ');
    if (/^[=+\-@\t\r]/.test(s)) {
      s = "'" + s;
    }
    return `"${s.replace(/"/g, '""')}"`;
  }

  // Validate basic email / phone patterns safely
  function isValidEmail(email) {
    return /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(String(email || '').trim());
  }

  function isValidPhone(phone) {
    const cleaned = String(phone || '').replace(/[^\d+]/g, '');
    return cleaned.length >= 6 && cleaned.length <= 18;
  }

  // Safe localStorage wrapper (handles private browsing / blocked storage)
  const storage = {
    get(key, fallback = null) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
        return true;
      } catch {
        return false;
      }
    }
  };

  // SHA-256 hashing via Web Crypto API with safe fallback for non-HTTPS file:// previews
  async function hashPasscode(passcode, salt) {
    const input = `${salt}::${String(passcode || '')}`;
    try {
      if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        const buf = new TextEncoder().encode(input);
        const digest = await window.crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch {
      // fall through to deterministic JS digest
    }
    // Lightweight non-cryptographic fallback strictly for local file:// preview
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  function generateSalt() {
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        const arr = new Uint8Array(12);
        window.crypto.getRandomValues(arr);
        return Array.from(arr)
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch {
      // fallback
    }
    return `${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
  }

  // Detect low-end Android / low-memory / Data Saver devices and tune effects
  function applyDeviceProfile() {
    try {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const saveData = Boolean(conn && conn.saveData);
      const slowNet = Boolean(conn && /2g|slow-2g/i.test(conn.effectiveType || ''));
      const lowMem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
      const lowCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
      const isAndroid = /Android/i.test(navigator.userAgent || '');

      if (saveData || slowNet || lowMem || (isAndroid && lowCpu)) {
        document.documentElement.classList.add('low-power-mode');
      }
    } catch {
      // ignore if unsupported
    }
  }

  // Confirm runtime sets zero cookies
  function auditZeroCookies() {
    try {
      return !document.cookie || document.cookie.trim() === '';
    } catch {
      return true;
    }
  }

  return {
    escapeHtml,
    cleanText,
    sanitizeUrl,
    safeCsvCell,
    isValidEmail,
    isValidPhone,
    storage,
    hashPasscode,
    generateSalt,
    applyDeviceProfile,
    auditZeroCookies
  };
})();
