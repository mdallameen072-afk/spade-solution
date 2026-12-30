# Spade Solution — Heavy Traffic, Low-End Android & Security Guide

## 1. Zero 3rd-Party Cookies & Client-Side Security (Already Built In)
- **Zero cookies**: The website never reads or writes `document.cookie` and loads **zero** third-party ad pixels, analytics trackers, or social widgets.
- **Content Security Policy (CSP)**: Enforced both in `index.html` and `_headers` to block unauthorized scripts, frames (`frame-ancestors 'none'`), and cross-site data exfiltration.
- **Input & Output Hardening (`js/security.js`)**: All dynamic customer inquiries, URLs, and Admin Studio edits pass through strict HTML escaping (`escapeHtml`), URL scheme whitelisting, length clamping, control-character stripping, and CSV formula-injection protection.
- **Owner Admin Studio (`#/admin`)**: Uses salted SHA-256 passcode hashing (via Web Crypto API) stored locally so you can edit Brand info, Hero copy, Services, Testimonials, FAQs, and manage Leads directly in the browser without editing code.

> **Important note on firewalls, IP security & backend storage**: A real network **WAF (Web Application Firewall)**, **DDoS protection**, **IP rate limiting**, **TLS 1.3 / HTTPS**, and **encrypted server-side database storage** cannot be implemented purely inside static HTML/JS files—they must be enabled on your hosting/edge provider and backend API.

## 2. Recommended Production Stack for Heavy Traffic + Firewall + IP Protocol
1. **Deploy as a static CDN site** (handles tens of thousands of concurrent visitors effortlessly with zero server crashes):
   - **Cloudflare Pages** (recommended — built-in global CDN, WAF, DDoS mitigation, HTTP/3, Brotli compression, and `_headers` support out of the box), **Netlify**, or **Firebase Hosting**.
2. **Enable Firewall & IP Protections in Cloudflare**:
   - **SSL/TLS mode**: `Full (Strict)` + **Always Use HTTPS** + **HSTS** + **Minimum TLS Version 1.2 / TLS 1.3**.
   - **WAF Managed Rules**: Enable OWASP Core Ruleset + Bot Fight Mode.
   - **Rate Limiting Rule**: Protect your future form submission endpoint (e.g., max 5 `POST` requests per IP per minute to `/api/leads`).
   - **Geo / IP Access Rules**: Block abusive IPs or allow-list only your office IP for production `/admin`.
3. **Wire the Sales Form & Admin Panel to a Real Encrypted Backend**:
   - Replace `localStorage` lead saving with a secure HTTPS `POST` endpoint (e.g., Cloudflare Workers + D1, Firebase Firestore + Rules, or Supabase Postgres with Row Level Security) that validates inputs server-side, stores data encrypted at rest, and authenticates `/admin` via proper server-side sessions / OAuth.

## 3. Low-End Android & Cross-Browser Performance (Already Built In)
- **Zero framework overhead**: Pure HTML5, CSS3, and classic deferred JS — loads fast even on 3G/4G connections and works on Chrome, Safari, Firefox, Edge, Samsung Internet, and older Android WebViews.
- **Automatic Low-Power Profile (`js/security.js`)**: Automatically detects `Save-Data`, `2G/slow-2g`, `deviceMemory <= 2 GB`, or low-core Android devices and enables `.low-power-mode` to turn off costly backdrop blurs and ambient animations while keeping smooth usability.
- **Progressive Fallbacks**: Clean fallbacks when `View Transitions`, `backdrop-filter`, `IntersectionObserver`, or `localStorage` are unavailable.
- **Zero CLS & Lazy Rendering**: Image dimensions/aspect ratios prevent layout shifts, `decoding="async"` prevents main-thread jank, and `content-visibility: auto` skips rendering offscreen sections until scrolled into view.
