/* ==========================================================================
   SPADE SOLUTION — Ultra-Fast Motion Tiles Transition Engine
   Zero lag, zero blocking curtains. Animates only visible above-the-fold
   motion tiles with cached metrics & taut 60–120Hz GPU keyframes.
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.Transitions = (() => {
  let viewMount = null;
  let activeTimer = null;

  function init() {
    viewMount = document.getElementById('app-view');
  }

  function animateTiles(scope, { baseDelay = 10, step = 28, maxDelay = 200, limit = 8 } = {}) {
    if (!scope) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower = document.documentElement.classList.contains('low-power-mode');
    const nodes = scope.querySelectorAll(
      '.tile, .kpi-card, .chart-panel, .ps-tab, .page-hero-card, .faq-item, .form-card, .analytics-shell'
    );

    const vh = window.innerHeight || 800;
    let animatedCount = 0;

    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      el.classList.add('is-visible');

      if (prefersReduced || isLowPower || animatedCount >= limit) {
        el.classList.remove('motion-tile-in');
        el.style.removeProperty('--mt-delay');
        continue;
      }

      // Only animate cards inside or just below the initial viewport to avoid compositor lag
      const rect = el.getBoundingClientRect();
      if (rect.top > vh + 120) continue;

      const delay = Math.min(baseDelay + animatedCount * step, maxDelay);
      animatedCount++;

      el.classList.remove('motion-tile-in');
      el.style.setProperty('--mt-delay', `${delay}ms`);
      el.classList.add('motion-tile-in');

      const cleanup = () => {
        el.classList.remove('motion-tile-in');
        el.style.removeProperty('--mt-delay');
      };
      el.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, delay + 460);
    }
  }

  function transitionTo(label, onSwap, direction = 1) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower = document.documentElement.classList.contains('low-power-mode');
    const dir = direction >= 0 ? 1 : -1;

    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }

    if (prefersReduced || isLowPower || !viewMount) {
      if (typeof onSwap === 'function') onSwap();
      return;
    }

    document.documentElement.classList.remove('is-theme-switching');
    document.documentElement.dataset.navDir = dir > 0 ? 'forward' : 'backward';

    // Prefer native View Transitions with tight crisp timing
    if (document.startViewTransition && !document.body.dataset.vtActive) {
      document.body.dataset.vtActive = '1';
      try {
        const vt = document.startViewTransition(() => {
          if (typeof onSwap === 'function') onSwap();
        });
        vt.finished.finally(() => {
          delete document.body.dataset.vtActive;
          animateTiles(viewMount, { baseDelay: 0, step: 26, maxDelay: 160, limit: 8 });
        });
        return;
      } catch {
        delete document.body.dataset.vtActive;
      }
    }

    // Zero-lag fallback glide (instant swap at 110ms)
    const exitClass = dir > 0 ? 'view-exit-left' : 'view-exit-right';
    const enterClass = dir > 0 ? 'view-enter-right' : 'view-enter-left';

    viewMount.classList.remove('view-exit-left', 'view-exit-right', 'view-enter-right', 'view-enter-left');
    viewMount.classList.add(exitClass);

    activeTimer = setTimeout(() => {
      if (typeof onSwap === 'function') onSwap();
      viewMount.classList.remove(exitClass);
      viewMount.classList.add(enterClass);
      animateTiles(viewMount, { baseDelay: 0, step: 26, maxDelay: 160, limit: 8 });

      activeTimer = setTimeout(() => {
        viewMount.classList.remove(enterClass);
        activeTimer = null;
      }, 300);
    }, 110);
  }

  return { init, transitionTo, animateTiles };
})();
