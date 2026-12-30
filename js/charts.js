/* ==========================================================================
   SPADE SOLUTION — Crisp Interactive SVG Charts & ROI Calculator
   Pure SVG graphics harmonized to White / Yellow / Orange palette
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.Charts = (() => {
  function renderBarAreaChart(dataset) {
    const width = 640;
    const height = 270;
    const padL = 46;
    const padR = 20;
    const padT = 22;
    const padB = 38;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;
    const maxVal = Math.max(...dataset.revenue) * 1.18;
    const maxLeads = Math.max(...dataset.leads) * 1.18;

    const barGap = 24;
    const slotW = chartW / dataset.months.length;
    const barW = Math.min(48, slotW - barGap);

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((ratio) => {
        const y = padT + chartH - ratio * chartH;
        const label = Math.round(maxVal * ratio);
        return `
          <line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}"
            stroke="var(--chart-grid, #E8DEC9)" stroke-width="1" stroke-dasharray="${ratio === 0 ? '0' : '4 5'}" />
          <text x="${padL - 10}" y="${y + 4}" text-anchor="end"
            font-size="11" font-weight="600" fill="var(--ink-400, #917F6C)" font-family="JetBrains Mono, monospace">
            ${label}
          </text>`;
      })
      .join('');

    const bars = dataset.revenue
      .map((val, i) => {
        const h = (val / maxVal) * chartH;
        const x = padL + i * slotW + (slotW - barW) / 2;
        const y = padT + chartH - h;
        const month = dataset.months[i];
        return `
          <g>
            <rect class="chart-bar" x="${x}" y="${y}" width="${barW}" height="${h}" rx="10"
              fill="url(#spadeBarGrad)">
              <title>${month}: ${val}k revenue index</title>
            </rect>
            <text x="${x + barW / 2}" y="${height - 12}" text-anchor="middle"
              font-size="12" font-weight="700" fill="var(--ink-700, #4A3D31)" font-family="Plus Jakarta Sans, sans-serif">
              ${month}
            </text>
          </g>`;
      })
      .join('');

    const linePts = dataset.leads
      .map((val, i) => {
        const x = padL + i * slotW + slotW / 2;
        const y = padT + chartH - (val / maxLeads) * chartH * 0.92;
        return `${x},${y}`;
      })
      .join(' ');

    const dots = dataset.leads
      .map((val, i) => {
        const x = padL + i * slotW + slotW / 2;
        const y = padT + chartH - (val / maxLeads) * chartH * 0.92;
        return `
          <circle cx="${x}" cy="${y}" r="5.5" fill="var(--bg-pure, #FFFFFF)" stroke="var(--orange-ink, #C2410C)" stroke-width="3">
            <title>${dataset.months[i]}: ${val} qualified leads</title>
          </circle>`;
      })
      .join('');

    return `
      <svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${dataset.label} growth trend chart">
        <defs>
          <linearGradient id="spadeBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FACC15" />
            <stop offset="100%" stop-color="#F97316" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${bars}
        <polyline points="${linePts}" fill="none" stroke="var(--orange-ink, #C2410C)" stroke-width="3"
          stroke-linecap="round" stroke-linejoin="round" />
        ${dots}
      </svg>`;
  }

  function renderDonutChart(dataset) {
    const size = 190;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 68;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const segments = dataset.breakdown
      .map((item) => {
        const dash = (item.share / 100) * circumference;
        const seg = `
          <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none"
            stroke="${item.color}" stroke-width="22"
            stroke-dasharray="${dash} ${circumference - dash}"
            stroke-dashoffset="${-offset}"
            transform="rotate(-90 ${cx} ${cy})"
            stroke-linecap="butt">
            <title>${item.name}: ${item.share}%</title>
          </circle>`;
        offset += dash;
        return seg;
      })
      .join('');

    const legend = dataset.breakdown
      .map(
        (item) => `
        <div class="legend-row">
          <span class="legend-left">
            <span class="legend-swatch" style="background:${item.color}"></span>
            <span>${item.name}</span>
          </span>
          <span style="font-family:var(--font-mono);color:var(--ink-950);">${item.share}%</span>
        </div>`
      )
      .join('');

    return `
      <div class="donut-wrap">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Revenue channel attribution donut chart">
          <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="var(--ink-100, #F7F2E6)" stroke-width="22" />
          ${segments}
          <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ink-950, #16110C)" font-family="Bricolage Grotesque, sans-serif">100%</text>
          <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-500, #6F5F4F)" font-family="Plus Jakarta Sans, sans-serif">Tracked ROI</text>
        </svg>
        <div class="legend-list">${legend}</div>
      </div>`;
  }

  function formatCurrency(num) {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${Math.round(num / 1000)}k`;
    return `$${Math.round(num)}`;
  }

  return { renderBarAreaChart, renderDonutChart, formatCurrency };
})();
