(() => {
  'use strict';

  const actividades = Array.isArray(window.CATALOGO_ACTIVIDADES)
    ? window.CATALOGO_ACTIVIDADES
    : [];

  const dom = {
    statTotal: document.getElementById('stat-total'),
    statLabel: document.getElementById('stat-label'),
    filterCount: document.getElementById('filter-count'),
    filters: document.getElementById('category-filters'),
    grid: document.getElementById('cards-grid')
  };

  let activeCategory = 'Todas';

  // Crisp inline SVG thumbnails per activity type
  const ICONS = {
    'motor-otto-diesel': `
      <svg viewBox="0 0 320 135" role="img" aria-hidden="true">
        <!-- Left miniature cylinder & piston -->
        <g transform="translate(22, 8)">
          <rect x="26" y="16" width="56" height="72" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <rect x="33" y="20" width="42" height="64" fill="#ffffff"/>
          <!-- Combustion glow -->
          <rect x="33" y="20" width="42" height="24" fill="#fed7aa"/>
          <!-- Spark / nozzle -->
          <rect x="51" y="6" width="6" height="16" rx="1" fill="#64748b"/>
          <polygon points="54,23 58,28 54,32 50,28" fill="#f59e0b"/>
          <!-- Piston -->
          <rect x="35" y="44" width="38" height="22" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
          <line x1="35" y1="50" x2="73" y2="50" stroke="#334155" stroke-width="1.4"/>
          <!-- Rod & crank -->
          <line x1="54" y1="58" x2="64" y2="100" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          <circle cx="54" cy="102" r="15" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
          <circle cx="64" cy="100" r="4.5" fill="#0284c7" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="54" cy="102" r="4" fill="#334155"/>
        </g>

        <!-- Divider arrow -->
        <path d="M 122 68 L 146 68" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>
        <polygon points="144,63 153,68 144,73" fill="#94a3b8"/>

        <!-- Right miniature P-V Otto vs Diesel diagram -->
        <g transform="translate(168, 12)">
          <!-- Axes -->
          <line x1="16" y1="102" x2="128" y2="102" stroke="#334155" stroke-width="2"/>
          <line x1="16" y1="102" x2="16" y2="10" stroke="#334155" stroke-width="2"/>
          <text x="10" y="16" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">P</text>
          <text x="132" y="106" font-size="11" font-weight="800" fill="#0f172a">V</text>

          <!-- Otto cycle (crimson) -->
          <path d="M 38 74 L 38 22 Q 72 68 116 88 L 116 96 Q 74 90 38 74 Z"
                fill="rgba(220,38,38,0.10)" stroke="#dc2626" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Diesel cycle (teal) -->
          <path d="M 28 48 L 58 48 Q 84 74 116 89 L 116 96 Q 68 88 28 48 Z"
                fill="rgba(13,148,136,0.12)" stroke="#0d9488" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Live highlight dots -->
          <circle cx="38" cy="22" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="58" cy="48" r="3.5" fill="#0d9488" stroke="#ffffff" stroke-width="1.5"/>
        </g>
      </svg>
    `,
    generico: `
      <svg viewBox="0 0 320 135" role="img" aria-hidden="true">
        <rect x="60" y="24" width="200" height="88" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <circle cx="122" cy="68" r="20" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
        <path d="M 116 60 L 132 68 L 116 76 Z" fill="#0284c7"/>
        <line x1="160" y1="56" x2="232" y2="56" stroke="#0369a1" stroke-width="4" stroke-linecap="round"/>
        <line x1="160" y1="72" x2="216" y2="72" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
        <line x1="160" y1="84" x2="202" y2="84" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `
  };

  function getCategories() {
    const set = new Set();
    for (const item of actividades) {
      if (Array.isArray(item.categorias)) {
        for (const cat of item.categorias) set.add(cat);
      }
    }
    return ['Todas', ...Array.from(set)];
  }

  function renderHeaderStats() {
    const n = actividades.length;
    dom.statTotal.textContent = String(n);
    dom.statLabel.textContent = n === 1 ? 'actividad publicada' : 'actividades publicadas';
  }

  function renderFilters() {
    const cats = getCategories();
    dom.filters.innerHTML = '';

    for (const cat of cats) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${cat === activeCategory ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat === activeCategory));
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderFilters();
        renderCards();
      });
      dom.filters.appendChild(btn);
    }
  }

  function renderCards() {
    const filtered =
      activeCategory === 'Todas'
        ? actividades
        : actividades.filter(
            (item) => Array.isArray(item.categorias) && item.categorias.includes(activeCategory)
          );

    if (activeCategory === 'Todas') {
      dom.filterCount.textContent =
        filtered.length === 1 ? 'Mostrando 1 actividad' : `Mostrando ${filtered.length} actividades`;
    } else {
      dom.filterCount.textContent = `${filtered.length} en ${activeCategory}`;
    }

    dom.grid.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No hay actividades publicadas todavía en esta categoría.';
      dom.grid.appendChild(empty);
      return;
    }

    for (const item of filtered) {
      const card = document.createElement('article');
      card.className = 'activity-card';

      const banner = document.createElement('div');
      banner.className = 'card-banner';
      banner.innerHTML = ICONS[item.icono] || ICONS.generico;
      card.appendChild(banner);

      const body = document.createElement('div');
      body.className = 'card-body';

      const catRow = document.createElement('div');
      catRow.className = 'card-categories';
      (item.categorias || []).forEach((cat, idx) => {
        const badge = document.createElement('span');
        badge.className = idx % 2 === 1 ? 'cat-badge alt' : 'cat-badge';
        badge.textContent = cat;
        catRow.appendChild(badge);
      });
      body.appendChild(catRow);

      const h3 = document.createElement('h3');
      h3.textContent = item.titulo;
      body.appendChild(h3);

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = item.descripcion;
      body.appendChild(desc);

      if (Array.isArray(item.etiquetas) && item.etiquetas.length > 0) {
        const tagsRow = document.createElement('div');
        tagsRow.className = 'card-tags';
        for (const tag of item.etiquetas) {
          const chip = document.createElement('span');
          chip.className = 'tag-chip';
          chip.textContent = tag;
          tagsRow.appendChild(chip);
        }
        body.appendChild(tagsRow);
      }

      const footer = document.createElement('div');
      footer.className = 'card-footer';
      const link = document.createElement('a');
      link.className = 'card-cta';
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Abrir simulador ↗';
      footer.appendChild(link);
      body.appendChild(footer);

      card.appendChild(body);
      dom.grid.appendChild(card);
    }
  }

  renderHeaderStats();
  renderFilters();
  renderCards();
})();
