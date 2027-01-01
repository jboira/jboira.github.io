(() => {
  'use strict';

  const dom = {
    portalTitle: document.getElementById('portal-title'),
    portalSubtitle: document.getElementById('portal-subtitle'),
    statTotal: document.getElementById('stat-total'),
    statLabel: document.getElementById('stat-label'),
    filterCount: document.getElementById('filter-count'),
    areaFilters: document.getElementById('area-filters'),
    subtemaLevel: document.getElementById('subtema-level'),
    subtemaFilters: document.getElementById('subtema-filters'),
    keywordInput: document.getElementById('keyword-input'),
    activeKeywordBar: document.getElementById('active-keyword-bar'),
    activeKeywordText: document.getElementById('active-keyword-text'),
    btnClearKeyword: document.getElementById('btn-clear-keyword'),
    grid: document.getElementById('cards-grid')
  };

  const state = {
    areas: [],
    actividades: [],
    areaId: 'all',
    subtemaId: 'all',
    keyword: ''
  };

  const ICONS = {
    'motor-otto-diesel': `
      <svg viewBox="0 0 320 135" role="img" aria-hidden="true">
        <g transform="translate(22, 8)">
          <rect x="26" y="16" width="56" height="72" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <rect x="33" y="20" width="42" height="64" fill="#ffffff"/>
          <rect x="33" y="20" width="42" height="24" fill="#fed7aa"/>
          <rect x="51" y="6" width="6" height="16" rx="1" fill="#64748b"/>
          <polygon points="54,23 58,28 54,32 50,28" fill="#f59e0b"/>
          <rect x="35" y="44" width="38" height="22" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
          <line x1="35" y1="50" x2="73" y2="50" stroke="#334155" stroke-width="1.4"/>
          <line x1="54" y1="58" x2="64" y2="100" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          <circle cx="54" cy="102" r="15" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
          <circle cx="64" cy="100" r="4.5" fill="#0284c7" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="54" cy="102" r="4" fill="#334155"/>
        </g>
        <path d="M 122 68 L 146 68" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>
        <polygon points="144,63 153,68 144,73" fill="#94a3b8"/>
        <g transform="translate(168, 12)">
          <line x1="16" y1="102" x2="128" y2="102" stroke="#334155" stroke-width="2"/>
          <line x1="16" y1="102" x2="16" y2="10" stroke="#334155" stroke-width="2"/>
          <text x="10" y="16" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">P</text>
          <text x="132" y="106" font-size="11" font-weight="800" fill="#0f172a">V</text>
          <path d="M 38 74 L 38 22 Q 72 68 116 88 L 116 96 Q 74 90 38 74 Z"
                fill="rgba(220,38,38,0.10)" stroke="#dc2626" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M 28 48 L 58 48 Q 84 74 116 89 L 116 96 Q 68 88 28 48 Z"
                fill="rgba(13,148,136,0.12)" stroke="#0d9488" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="38" cy="22" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="58" cy="48" r="3.5" fill="#0d9488" stroke="#ffffff" stroke-width="1.5"/>
        </g>
      </svg>
    `,
    'simulador-redes': `
      <svg viewBox="0 0 320 135" role="img" aria-hidden="true">
        <!-- Links -->
        <line x1="160" y1="22" x2="160" y2="52" stroke="#64748b" stroke-width="2"/>
        <line x1="140" y1="62" x2="72" y2="96" stroke="#16a34a" stroke-width="2.4"/>
        <line x1="180" y1="62" x2="248" y2="96" stroke="#0284c7" stroke-width="2.4"/>
        <line x1="160" y1="68" x2="160" y2="96" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 3"/>
        <!-- Isolation barrier between Red B and Red A -->
        <line x1="118" y1="88" x2="118" y2="122" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>
        <circle cx="118" cy="105" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
        <text x="118" y="108.5" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">✕</text>
        <!-- Internet cloud -->
        <rect x="128" y="6" width="64" height="20" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
        <text x="160" y="19.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Internet · NAT</text>
        <!-- Central Router -->
        <rect x="116" y="42" width="88" height="28" rx="7" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <text x="160" y="59.5" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Router (2 LAN)</text>
        <!-- Red B cluster (left, green) -->
        <rect x="28" y="92" width="76" height="32" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="66" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">Red B</text>
        <text x="66" y="118" text-anchor="middle" font-size="8.5" font-weight="600" fill="#166534">IP fija · Switch 1</text>
        <!-- Red A cluster (center+right, blue) -->
        <rect x="136" y="92" width="52" height="32" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="162" y="106" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">Wi-Fi</text>
        <text x="162" y="118" text-anchor="middle" font-size="8" font-weight="600" fill="#0369a1">DHCP</text>
        <rect x="200" y="92" width="90" height="32" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="245" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Red A</text>
        <text x="245" y="118" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0369a1">DHCP · Switch 2</text>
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

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function getAreaObj(areaId) {
    return state.areas.find((a) => a.id === areaId) || null;
  }

  function getSubtemaObj(areaId, subtemaId) {
    const area = getAreaObj(areaId);
    if (!area || !Array.isArray(area.subtemas)) return null;
    return area.subtemas.find((s) => s.id === subtemaId) || null;
  }

  function countForArea(areaId) {
    if (areaId === 'all') return state.actividades.length;
    return state.actividades.filter((a) => a.area === areaId).length;
  }

  function countForSubtema(areaId, subtemaId) {
    return state.actividades.filter(
      (a) => (areaId === 'all' || a.area === areaId) && a.subtema === subtemaId
    ).length;
  }

  function getVisibleSubtemas() {
    if (state.areaId === 'all') {
      const list = [];
      for (const area of state.areas) {
        for (const sub of area.subtemas || []) {
          list.push({ ...sub, areaId: area.id });
        }
      }
      return list;
    }
    const area = getAreaObj(state.areaId);
    return area && Array.isArray(area.subtemas)
      ? area.subtemas.map((sub) => ({ ...sub, areaId: area.id }))
      : [];
  }

  function matchesKeyword(act, query) {
    const q = normalize(query).trim();
    if (!q) return true;
    const haystack = [
      act.titulo,
      act.descripcion,
      ...(act.palabrasClave || [])
    ]
      .map(normalize)
      .join(' ');
    return haystack.includes(q);
  }

  function getFilteredActivities() {
    return state.actividades.filter((act) => {
      if (state.areaId !== 'all' && act.area !== state.areaId) return false;
      if (state.subtemaId !== 'all' && act.subtema !== state.subtemaId) return false;
      return matchesKeyword(act, state.keyword);
    });
  }

  function renderHeaderStats() {
    const n = state.actividades.length;
    dom.statTotal.textContent = String(n);
    dom.statLabel.textContent = n === 1 ? 'actividad publicada' : 'actividades publicadas';
  }

  function renderAreaFilters() {
    dom.areaFilters.innerHTML = '';

    const items = [
      { id: 'all', nombre: 'Todas las áreas' },
      ...state.areas.map((a) => ({ id: a.id, nombre: a.nombre }))
    ];

    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = state.areaId === item.id;
      btn.className = `filter-btn${active ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));

      const label = document.createElement('span');
      label.textContent = item.nombre;
      const badge = document.createElement('span');
      badge.className = 'pill-count';
      badge.textContent = String(countForArea(item.id));

      btn.appendChild(label);
      btn.appendChild(badge);
      btn.addEventListener('click', () => {
        state.areaId = item.id;
        state.subtemaId = 'all';
        renderAll();
      });
      dom.areaFilters.appendChild(btn);
    }
  }

  function renderSubtemaFilters() {
    const subtemas = getVisibleSubtemas();
    dom.subtemaFilters.innerHTML = '';

    if (subtemas.length === 0) {
      const note = document.createElement('span');
      note.className = 'subtema-empty-note';
      note.textContent = 'Sin bloques temáticos todavía en esta área.';
      dom.subtemaFilters.appendChild(note);
      return;
    }

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `filter-btn sub-btn${state.subtemaId === 'all' ? ' active' : ''}`;
    allBtn.setAttribute('role', 'tab');
    allBtn.setAttribute('aria-selected', String(state.subtemaId === 'all'));
    allBtn.textContent = 'Todos los bloques';
    allBtn.addEventListener('click', () => {
      state.subtemaId = 'all';
      renderAll();
    });
    dom.subtemaFilters.appendChild(allBtn);

    for (const sub of subtemas) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = state.subtemaId === sub.id;
      btn.className = `filter-btn sub-btn${active ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));

      const label = document.createElement('span');
      label.textContent = sub.nombre;
      const badge = document.createElement('span');
      badge.className = 'pill-count';
      badge.textContent = String(countForSubtema(state.areaId, sub.id));

      btn.appendChild(label);
      btn.appendChild(badge);
      btn.addEventListener('click', () => {
        state.subtemaId = sub.id;
        renderAll();
      });
      dom.subtemaFilters.appendChild(btn);
    }
  }

  function renderKeywordBar() {
    const kw = state.keyword.trim();
    dom.activeKeywordBar.hidden = !kw;
    dom.activeKeywordText.textContent = kw;
  }

  function renderCards() {
    const filtered = getFilteredActivities();
    const n = filtered.length;
    dom.filterCount.textContent =
      n === 1 ? 'Mostrando 1 actividad' : `Mostrando ${n} actividades`;

    dom.grid.innerHTML = '';

    if (n === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';

      const area = getAreaObj(state.areaId);
      const title = document.createElement('strong');
      const msg = document.createElement('span');

      if (area && countForArea(area.id) === 0 && !state.keyword.trim()) {
        title.textContent = `Próximamente actividades en ${area.nombre}`;
        msg.textContent =
          'Esta área ya está preparada en el catálogo y se irá completando con nuevos simuladores.';
      } else {
        title.textContent = 'No hay actividades que coincidan con este filtro';
        msg.textContent = 'Prueba a seleccionar otra área o limpiar la palabra clave.';
      }

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn-reset';
      resetBtn.textContent = 'Ver todas las actividades';
      resetBtn.addEventListener('click', () => {
        state.areaId = 'all';
        state.subtemaId = 'all';
        state.keyword = '';
        dom.keywordInput.value = '';
        renderAll();
      });

      empty.appendChild(title);
      empty.appendChild(msg);
      empty.appendChild(resetBtn);
      dom.grid.appendChild(empty);
      return;
    }

    const qNorm = normalize(state.keyword).trim();

    for (const item of filtered) {
      const areaObj = getAreaObj(item.area);
      const subObj = getSubtemaObj(item.area, item.subtema);

      const card = document.createElement('article');
      card.className = 'activity-card';

      const banner = document.createElement('div');
      banner.className = 'card-banner';
      banner.innerHTML = ICONS[item.icono] || ICONS.generico;
      card.appendChild(banner);

      const body = document.createElement('div');
      body.className = 'card-body';

      // 2-level breadcrumb badges
      const taxRow = document.createElement('div');
      taxRow.className = 'card-taxonomy';

      const areaBadge = document.createElement('span');
      areaBadge.className = 'area-badge';
      areaBadge.textContent = areaObj ? areaObj.nombre : item.area;
      taxRow.appendChild(areaBadge);

      if (subObj) {
        const sep = document.createElement('span');
        sep.className = 'tax-sep';
        sep.textContent = '›';
        taxRow.appendChild(sep);

        const subBadge = document.createElement('span');
        subBadge.className = 'subtema-badge';
        subBadge.textContent = subObj.nombre;
        taxRow.appendChild(subBadge);
      }
      body.appendChild(taxRow);

      const h3 = document.createElement('h3');
      h3.textContent = item.titulo;
      body.appendChild(h3);

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = item.descripcion;
      body.appendChild(desc);

      // Clickable keywords
      if (Array.isArray(item.palabrasClave) && item.palabrasClave.length > 0) {
        const kwRow = document.createElement('div');
        kwRow.className = 'card-keywords';
        for (const kw of item.palabrasClave) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'kw-btn';
          if (qNorm && normalize(kw).includes(qNorm)) {
            btn.classList.add('is-match');
          }
          btn.textContent = `#${kw}`;
          btn.title = `Filtrar por "${kw}"`;
          btn.addEventListener('click', () => {
            state.keyword = kw;
            dom.keywordInput.value = kw;
            renderAll();
          });
          kwRow.appendChild(btn);
        }
        body.appendChild(kwRow);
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

  function renderAll() {
    renderHeaderStats();
    renderAreaFilters();
    renderSubtemaFilters();
    renderKeywordBar();
    renderCards();
  }

  // Events
  dom.keywordInput.addEventListener('input', (e) => {
    state.keyword = e.target.value;
    renderKeywordBar();
    renderCards();
  });

  dom.btnClearKeyword.addEventListener('click', () => {
    state.keyword = '';
    dom.keywordInput.value = '';
    renderAll();
  });

  // Load configurable catalogo.json
  async function init() {
    try {
      const res = await fetch('catalogo.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.portal) {
        if (data.portal.titulo) dom.portalTitle.textContent = data.portal.titulo;
        if (data.portal.subtitulo) dom.portalSubtitle.textContent = data.portal.subtitulo;
      }
      state.areas = Array.isArray(data.areas) ? data.areas : [];
      state.actividades = Array.isArray(data.actividades) ? data.actividades : [];
      renderAll();
    } catch (err) {
      dom.filterCount.textContent = 'Error al cargar catalogo.json';
      dom.grid.innerHTML =
        '<div class="empty-state"><strong>No se pudo cargar catalogo.json</strong><span>Abre el portal a través de un servidor web (localhost o GitHub Pages).</span></div>';
    }
  }

  init();
})();
