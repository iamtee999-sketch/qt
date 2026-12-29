(function () {
  'use strict';

  const DATA = window.ENVIMART_DATA || { categories: [], products: [], brands: [], company: {} };
  const CFG = Object.assign(
    {
      web3formsKey: '',
      formspreeEndpoint: '',
      googleSheetWebhook: '',
      hotlineDisplay: '028 7772 7979',
      hotlineTel: '+842877727979',
      zaloPhone: '0945293292',
      salesEmail: 'sales@envimart.vn',
      ga4MeasurementId: ''
    },
    window.ENVIMART_CONFIG || {}
  );

  // Detect whether current page is inside /sp/ subdirectory
  const IS_SUBPAGE = /\/sp\/[^/]+\.html$/i.test(window.location.pathname);
  const BASE = IS_SUBPAGE ? '../' : '';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategoryName(catId) {
    const found = DATA.categories.find((c) => c.id === catId);
    return found ? found.shortName : catId;
  }

  function productUrl(slug) {
    return `${BASE}sp/${encodeURIComponent(slug)}.html`;
  }

  function renderProductCard(p, options) {
    const opts = options || {};
    const detailUrl = productUrl(p.slug);
    const quoteUrl = `${BASE}lien-he.html?product=${encodeURIComponent(p.name + ' (' + p.model + ')')}`;
    const imgSrc = `${BASE}${p.image}`;
    const compareHtml = opts.showCompare
      ? `<label class="compare-toggle"><input type="checkbox" class="js-compare-cb" value="${escapeHtml(p.slug)}" ${opts.comparedSlugs && opts.comparedSlugs.includes(p.slug) ? 'checked' : ''}> So sánh thông số</label>`
      : '';
    return `
      <article class="product-card" data-category="${escapeHtml(p.category)}">
        <a class="product-thumb-wrap" href="${detailUrl}" aria-label="Xem chi tiết ${escapeHtml(p.name)}">
          <img class="product-thumb" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.name)} - ${escapeHtml(p.brand)}" loading="lazy" width="400" height="300">
        </a>
        <div class="product-body">
          <div class="product-meta-row">
            <span class="product-cat-label">${escapeHtml(getCategoryName(p.category))}</span>
            <span class="product-brand-label">${escapeHtml(p.brand)}</span>
          </div>
          <h3 class="product-title"><a href="${detailUrl}">${escapeHtml(p.name)}</a></h3>
          <p class="product-summary">${escapeHtml(p.summary)}</p>
          <div class="product-specs-inline">${escapeHtml(p.highlightSpec)}</div>
          <div class="product-actions">
            <a class="btn btn-outline btn-sm" href="${detailUrl}">Thông số</a>
            <a class="btn btn-primary btn-sm" href="${quoteUrl}">Báo giá</a>
          </div>
          ${compareHtml}
        </div>
      </article>
    `;
  }

  /* 0. Optional GA4 Loader (only activates when user sets ga4MeasurementId in site-config.js) */
  function initAnalytics() {
    const id = (CFG.ga4MeasurementId || '').trim();
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', id);
  }

  /* 0b. Floating Quick Contact Widget (Clean B2B Zalo + Hotline) */
  function initQuickContact() {
    if (document.querySelector('.quick-contact')) return;
    const wrap = document.createElement('div');
    wrap.className = 'quick-contact';
    wrap.setAttribute('aria-label', 'Liên hệ nhanh ENVIMART');
    wrap.innerHTML = `
      <a class="qc-btn" href="https://zalo.me/${encodeURIComponent(CFG.zaloPhone)}" target="_blank" rel="noopener noreferrer" aria-label="Nhắn Zalo kỹ thuật ENVIMART">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>Zalo kỹ thuật</span>
      </a>
      <a class="qc-btn qc-btn--primary" href="tel:${escapeHtml(CFG.hotlineTel)}" aria-label="Gọi Hotline ${escapeHtml(CFG.hotlineDisplay)}">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${escapeHtml(CFG.hotlineDisplay)}</span>
      </a>
    `;
    document.body.appendChild(wrap);
  }

  /* 1. Mobile Navigation Toggle */
  function initMobileNav() {
    const btn = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    if (!btn || !nav) return;

    btn.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(e.target) && !btn.contains(e.target)) {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 2. Home Page: Featured Products + Quick Search */
  function initHomePage() {
    const featuredEl = document.getElementById('featuredProducts');
    if (featuredEl) {
      const featured = DATA.products.filter((p) => p.featured).slice(0, 8);
      featuredEl.innerHTML = featured.map((p) => renderProductCard(p)).join('');
    }

    const homeSearchForm = document.getElementById('homeSearchForm');
    if (homeSearchForm) {
      homeSearchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const input = homeSearchForm.querySelector('input[name="q"]');
        const q = input ? input.value.trim() : '';
        window.location.href = q ? `san-pham.html?q=${encodeURIComponent(q)}` : 'san-pham.html';
      });
    }
  }

  /* 3. Products Catalog Page + Side-by-Side Comparison */
  function initCatalogPage() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const catListEl = document.getElementById('categoryFilterList');
    const brandSelect = document.getElementById('brandFilter');
    const searchInput = document.getElementById('catalogSearchInput');
    const sortSelect = document.getElementById('catalogSort');
    const countLabel = document.getElementById('catalogCount');
    const activeHeading = document.getElementById('catalogActiveTitle');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const compareBar = document.getElementById('compareBar');
    const compareCountEl = document.getElementById('compareCount');
    const openCompareBtn = document.getElementById('openCompareBtn');
    const clearCompareBtn = document.getElementById('clearCompareBtn');
    const compareModal = document.getElementById('compareModal');
    const compareModalBody = document.getElementById('compareModalBody');
    const closeCompareBtn = document.getElementById('closeCompareBtn');

    const params = new URLSearchParams(window.location.search);
    const state = {
      cat: params.get('cat') || 'all',
      brand: params.get('brand') || 'all',
      q: params.get('q') || '',
      sort: 'featured',
      compared: []
    };

    if (searchInput && state.q) {
      searchInput.value = state.q;
    }

    if (catListEl) {
      const counts = {};
      DATA.products.forEach((p) => {
        counts[p.category] = (counts[p.category] || 0) + 1;
      });
      const items = [
        { id: 'all', name: 'Tất cả sản phẩm', count: DATA.products.length },
        ...DATA.categories.map((c) => ({ id: c.id, name: c.name, count: counts[c.id] || 0 }))
      ];
      catListEl.innerHTML = items
        .map(
          (item) => `
          <li>
            <button type="button" class="filter-btn ${state.cat === item.id ? 'is-active' : ''}" data-cat="${escapeHtml(item.id)}">
              <span>${escapeHtml(item.name)}</span>
              <span class="filter-count">${item.count}</span>
            </button>
          </li>`
        )
        .join('');

      catListEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-cat]');
        if (!btn) return;
        state.cat = btn.getAttribute('data-cat');
        updateUrl();
        render();
      });
    }

    if (brandSelect) {
      const uniqueBrands = Array.from(new Set(DATA.products.map((p) => p.brand))).sort();
      brandSelect.innerHTML =
        '<option value="all">Tất cả thương hiệu</option>' +
        uniqueBrands.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');
      if (state.brand !== 'all' && uniqueBrands.includes(state.brand)) {
        brandSelect.value = state.brand;
      }
      brandSelect.addEventListener('change', function () {
        state.brand = brandSelect.value;
        updateUrl();
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = searchInput.value.trim();
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.cat = 'all';
        state.brand = 'all';
        state.q = '';
        state.sort = 'featured';
        if (searchInput) searchInput.value = '';
        if (brandSelect) brandSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'featured';
        updateUrl();
        render();
      });
    }

    function updateCompareBar() {
      if (!compareBar) return;
      const n = state.compared.length;
      compareBar.classList.toggle('is-visible', n > 0);
      if (compareCountEl) compareCountEl.textContent = `Đã chọn ${n}/3 thiết bị để so sánh`;
      if (openCompareBtn) openCompareBtn.disabled = n < 2;
    }

    grid.addEventListener('change', function (e) {
      const cb = e.target.closest('.js-compare-cb');
      if (!cb) return;
      const slug = cb.value;
      if (cb.checked) {
        if (state.compared.length >= 3) {
          cb.checked = false;
          return;
        }
        if (!state.compared.includes(slug)) state.compared.push(slug);
      } else {
        state.compared = state.compared.filter((s) => s !== slug);
      }
      updateCompareBar();
    });

    if (clearCompareBtn) {
      clearCompareBtn.addEventListener('click', function () {
        state.compared = [];
        grid.querySelectorAll('.js-compare-cb').forEach((cb) => {
          cb.checked = false;
        });
        updateCompareBar();
      });
    }

    if (openCompareBtn && compareModal && compareModalBody) {
      openCompareBtn.addEventListener('click', function () {
        const items = state.compared.map((s) => DATA.products.find((p) => p.slug === s)).filter(Boolean);
        if (items.length < 2) return;
        const headers = items
          .map(
            (p) => `<th>
              <a href="${productUrl(p.slug)}" style="display:block; margin-bottom:4px;">${escapeHtml(p.name)}</a>
              <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(p.model)}</span>
            </th>`
          )
          .join('');
        const row = (label, fn) => `<tr><th scope="row">${label}</th>${items.map((p) => `<td>${fn(p)}</td>`).join('')}</tr>`;
        compareModalBody.innerHTML = `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Tiêu chí đối chiếu</th>${headers}</tr></thead>
              <tbody>
                ${row('Hãng sản xuất', (p) => escapeHtml(p.brand))}
                ${row('Xuất xứ', (p) => escapeHtml(p.origin))}
                ${row('Mã hàng (SKU)', (p) => `<span class="mono">${escapeHtml(p.sku)}</span>`)}
                ${row('Nhóm ứng dụng', (p) => escapeHtml(getCategoryName(p.category)))}
                ${row('Điểm nổi bật', (p) => escapeHtml(p.highlightSpec))}
                ${row('Thông số chính', (p) => (p.specs || []).map(([k, v]) => `<div><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</div>`).join(''))}
                ${row('Thao tác', (p) => `<a class="btn btn-primary btn-sm" href="lien-he.html?product=${encodeURIComponent(p.name + ' (' + p.model + ')')}">Báo giá</a>`)}
              </tbody>
            </table>
          </div>
        `;
        compareModal.classList.add('is-open');
      });
    }

    function closeModal() {
      if (compareModal) compareModal.classList.remove('is-open');
    }
    if (closeCompareBtn) closeCompareBtn.addEventListener('click', closeModal);
    if (compareModal) {
      compareModal.addEventListener('click', function (e) {
        if (e.target === compareModal) closeModal();
      });
    }

    function updateUrl() {
      const url = new URL(window.location.href);
      if (state.cat && state.cat !== 'all') url.searchParams.set('cat', state.cat);
      else url.searchParams.delete('cat');
      if (state.brand && state.brand !== 'all') url.searchParams.set('brand', state.brand);
      else url.searchParams.delete('brand');
      if (state.q) url.searchParams.set('q', state.q);
      else url.searchParams.delete('q');
      window.history.replaceState({}, '', url.toString());
    }

    function render() {
      if (catListEl) {
        catListEl.querySelectorAll('button[data-cat]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-cat') === state.cat);
        });
      }

      const keyword = state.q.toLowerCase();
      let list = DATA.products.filter((p) => {
        if (state.cat !== 'all' && p.category !== state.cat) return false;
        if (state.brand !== 'all' && p.brand !== state.brand) return false;
        if (keyword) {
          const hay = `${p.name} ${p.brand} ${p.model} ${p.sku} ${p.highlightSpec} ${p.summary} ${p.description}`.toLowerCase();
          if (!hay.includes(keyword)) return false;
        }
        return true;
      });

      if (state.sort === 'name-asc') {
        list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      } else if (state.sort === 'brand-asc') {
        list = [...list].sort((a, b) => a.brand.localeCompare(b.brand, 'vi'));
      } else {
        list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
      }

      if (activeHeading) {
        const activeCatObj = DATA.categories.find((c) => c.id === state.cat);
        activeHeading.textContent = activeCatObj ? activeCatObj.name : 'Tất cả thiết bị quan trắc môi trường';
      }

      if (countLabel) {
        countLabel.textContent = `Hiển thị ${list.length} / ${DATA.products.length} thiết bị`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>Không tìm thấy thiết bị phù hợp</h3>
            <p>Thử đổi từ khóa tìm kiếm hoặc chọn lại danh mục thiết bị khác.</p>
          </div>`;
        return;
      }

      grid.innerHTML = list
        .map((p) => renderProductCard(p, { showCompare: Boolean(compareBar), comparedSlugs: state.compared }))
        .join('');
    }

    render();
    updateCompareBar();
  }

  /* 4. Legacy Product Detail Page (chi-tiet-san-pham.html?slug=...) */
  function initDetailPage() {
    const container = document.getElementById('productDetailRoot');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const product = DATA.products.find((p) => p.slug === slug) || DATA.products[0];
    if (!product) return;

    // Redirect cleanly to dedicated static product page when slug is specified
    if (slug && DATA.products.some((p) => p.slug === slug)) {
      window.location.replace(`sp/${encodeURIComponent(slug)}.html`);
      return;
    }

    const catObj = DATA.categories.find((c) => c.id === product.category);
    const catName = catObj ? catObj.name : product.category;
    const staticUrl = `sp/${encodeURIComponent(product.slug)}.html`;
    const pageTitle = `${product.name} (${product.model}) | ENVIMART`;
    const pageDesc = `${product.name} - ${product.brand} (${product.origin}). ${product.summary}`;
    const absUrl = `https://iamtee999-sketch.github.io/qt/${staticUrl}`;
    const absImg = `https://iamtee999-sketch.github.io/qt/${product.image}`;

    document.title = pageTitle;
    const setMeta = (selector, val) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', val);
    };
    setMeta('meta[name="description"]', pageDesc);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDesc);
    setMeta('meta[property="og:url"]', absUrl);
    setMeta('meta[property="og:image"]', absImg);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', absUrl);

    const bcCat = document.getElementById('breadcrumbCategory');
    const bcName = document.getElementById('breadcrumbProduct');
    if (bcCat) {
      bcCat.textContent = catName;
      bcCat.href = `san-pham.html?cat=${encodeURIComponent(product.category)}`;
    }
    if (bcName) bcName.textContent = product.name;

    const quoteUrl = `lien-he.html?product=${encodeURIComponent(product.name + ' (' + product.model + ')')}`;
    const specRows = (product.specs || [])
      .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
      .join('');

    container.innerHTML = `
      <div class="detail-grid">
        <div class="detail-gallery">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} - ${escapeHtml(product.brand)}" width="520" height="390">
        </div>
        <div>
          <div class="detail-badges">
            <span class="tag tag--accent">${escapeHtml(catName)}</span>
            <span class="tag">HSX: ${escapeHtml(product.brand)}</span>
            <span class="tag">Xuất xứ: ${escapeHtml(product.origin)}</span>
            <span class="tag">Mã: ${escapeHtml(product.sku)}</span>
          </div>
          <h1>${escapeHtml(product.name)}</h1>
          <p class="section-lead" style="margin-bottom: 1rem;">${escapeHtml(product.summary)}</p>
          <p>${escapeHtml(product.description)}</p>
          <div class="hero-actions" style="margin-top: 1.5rem;">
            <a class="btn btn-primary btn-lg" href="${quoteUrl}">Yêu cầu báo giá thiết bị này</a>
            <a class="btn btn-outline btn-lg" href="tel:${escapeHtml(CFG.hotlineTel)}">Gọi kỹ thuật: ${escapeHtml(CFG.hotlineDisplay)}</a>
          </div>
        </div>
      </div>
      <section style="margin-top: 48px;">
        <h2>Thông số kỹ thuật cơ bản</h2>
        <table class="spec-table"><tbody>${specRows}</tbody></table>
      </section>
    `;

    const relatedEl = document.getElementById('relatedProducts');
    if (relatedEl) {
      let related = DATA.products.filter((p) => p.category === product.category && p.slug !== product.slug);
      if (related.length < 4) {
        related = related.concat(DATA.products.filter((p) => p.slug !== product.slug && !related.includes(p))).slice(0, 4);
      } else {
        related = related.slice(0, 4);
      }
      relatedEl.innerHTML = related.map((p) => renderProductCard(p)).join('');
    }
  }

  /* 5. Interactive Parameter Selector on giai-phap.html */
  function initParamSelector() {
    const root = document.getElementById('paramSelector');
    if (!root) return;

    const chipsWrap = document.getElementById('paramChips');
    const resultsWrap = document.getElementById('paramResults');
    const summaryEl = document.getElementById('paramSummary');
    const quoteBtn = document.getElementById('paramQuoteBtn');

    const rules = [
      { id: 'cod', label: 'COD / BOD / TOC', slugs: ['tram-quan-trac-nuoc-thai-kcn-wtw', 'dau-do-quang-pho-da-chi-tieu-spectro-lyser-v3', 'may-quang-pho-photolab-7600-uv-vis-wtw'] },
      { id: 'tss', label: 'TSS / Độ đục', slugs: ['dau-do-tss-online-visolid-700-iq-sw-wtw', 'thiet-bi-quan-trac-tss-online-aquas-smr12', 'dau-do-quang-pho-da-chi-tieu-spectro-lyser-v3'] },
      { id: 'ph', label: 'pH / ORP / Nhiệt độ', slugs: ['thiet-bi-do-ph-online-mjk-phix-compact', 'dau-do-da-chi-tieu-seba-mps-d8', 'may-do-ph-orp-cam-tay-wtw-profiline-ph-3110'] },
      { id: 'color', label: 'Độ màu (Pt-Co)', slugs: ['module-xenon-do-do-mau-online-uv300-horiba-tethys', 'dau-do-quang-pho-da-chi-tieu-spectro-lyser-v3'] },
      { id: 'flow', label: 'Lưu lượng vào / ra', slugs: ['dong-ho-dien-tu-do-luu-luong-mjk-magflux-7200-dn200', 'dong-ho-dien-tu-endress-hauser-promag-l-800-dn100', 'thiet-bi-do-luu-luong-kenh-ho-mjk-flow-converter-713'] },
      { id: 'level', label: 'Mực nước giếng ngầm', slugs: ['tram-quan-trac-nuoc-ngam-tt17', 'dau-do-muc-nuoc-nhiet-do-seba-dst-22', 'dau-do-muc-nuoc-ap-suat-mjk-expert-1400', 'thiet-bi-do-muc-nuoc-gieng-ngam-aquas-smr02-100'] },
      { id: 'gas', label: 'Khí thải CEMS (NOx, SO2, CO)', slugs: ['he-thong-phan-tich-khi-thai-cems-enda-5000', 'thiet-bi-do-khi-thai-cam-tay-enerac-700-av'] },
      { id: 'sampler', label: 'Lấy mẫu tự động', slugs: ['may-lay-mau-nuoc-thai-tu-dong-maxx-sp5b', 'may-lay-mau-nuoc-thai-tu-dong-endress-hauser-csf28'] },
      { id: 'logger', label: 'Datalogger truyền Sở TN&MT', slugs: ['datalogger-quan-trac-envidata-2101', 'datalogger-advantech-adam-3600'] },
      { id: 'meteo', label: 'Đo mưa / Khí tượng', slugs: ['gau-do-mua-rg600m-global-water', 'thiet-bi-do-muc-sieu-am-mjk-shuttle-15m', 'dong-ho-do-nhiet-do-do-am-proskit-nt-312'] },
      { id: 'lab', label: 'Đối chứng phòng Lab', slugs: ['may-quang-pho-photolab-7600-uv-vis-wtw', 'may-do-chat-luong-nuoc-photolab-7100-vis-wtw', 'may-do-ph-do-duc-cam-tay-photoflex-turb-wtw'] }
    ];

    const selected = new Set(['cod', 'tss', 'logger']);

    function renderChips() {
      chipsWrap.innerHTML = rules
        .map((r) => `<button type="button" class="chip-btn ${selected.has(r.id) ? 'is-active' : ''}" data-param="${r.id}">${escapeHtml(r.label)}</button>`)
        .join('');
    }

    function renderResults() {
      const matchedSlugs = new Set();
      rules.forEach((r) => {
        if (selected.has(r.id)) r.slugs.forEach((s) => matchedSlugs.add(s));
      });
      const items = DATA.products.filter((p) => matchedSlugs.has(p.slug));
      if (items.length === 0) {
        summaryEl.textContent = 'Chọn ít nhất 1 chỉ tiêu phía trên để nhận gợi ý cấu hình thiết bị.';
        resultsWrap.innerHTML = '';
        if (quoteBtn) quoteBtn.href = 'lien-he.html';
        return;
      }

      const selectedLabels = rules.filter((r) => selected.has(r.id)).map((r) => r.label);
      summaryEl.textContent = `Gợi ý ${items.length} thiết bị phù hợp cho nhóm chỉ tiêu: ${selectedLabels.join(', ')}.`;
      resultsWrap.innerHTML = `
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Thiết bị đề xuất</th><th>Hãng / Xuất xứ</th><th>Thông số nổi bật</th><th>Chi tiết</th></tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (p) => `<tr>
                    <td><strong><a href="${productUrl(p.slug)}">${escapeHtml(p.name)}</a></strong><div class="mono" style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(p.model)}</div></td>
                    <td>${escapeHtml(p.brand)} (${escapeHtml(p.origin)})</td>
                    <td>${escapeHtml(p.highlightSpec)}</td>
                    <td><a class="btn btn-outline btn-sm" href="${productUrl(p.slug)}">Xem</a></td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
      if (quoteBtn) {
        const listStr = `Cấu hình chỉ tiêu [${selectedLabels.join(', ')}]: ${items.map((p) => p.model).join(', ')}`;
        quoteBtn.href = `lien-he.html?product=${encodeURIComponent(listStr)}`;
      }
    }

    chipsWrap.addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-param]');
      if (!btn) return;
      const id = btn.getAttribute('data-param');
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      renderChips();
      renderResults();
    });

    renderChips();
    renderResults();
  }

  /* 6. Contact Form (Auto API submit if configured + smart mailto/Zalo/copy fallback) + Office Map Switcher */
  function initContactPage() {
    const form = document.getElementById('quoteForm');
    if (form) {
      const params = new URLSearchParams(window.location.search);
      const prefillProduct = params.get('product');
      const productInput = document.getElementById('fieldProduct');
      if (prefillProduct && productInput) productInput.value = prefillProduct;

      const statusEl = document.getElementById('formStatus');
      const submitBtn = form.querySelector('button[type="submit"]');

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const name = (document.getElementById('fieldName')?.value || '').trim();
        const phone = (document.getElementById('fieldPhone')?.value || '').trim();
        const email = (document.getElementById('fieldEmail')?.value || '').trim();
        const company = (document.getElementById('fieldCompany')?.value || '').trim();
        const topic = (document.getElementById('fieldTopic')?.value || '').trim();
        const product = (productInput?.value || '').trim();
        const message = (document.getElementById('fieldMessage')?.value || '').trim();

        if (!name || !phone || !email) {
          statusEl.className = 'form-status is-visible form-status--error';
          statusEl.textContent = 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Email để nhận báo giá.';
          return;
        }

        const subject = `[Yêu cầu báo giá] ${topic || 'Thiết bị quan trắc môi trường'} - ${company || name}`;
        const plainText = [
          `Họ tên: ${name}`,
          `Số điện thoại: ${phone}`,
          `Email: ${email}`,
          company ? `Đơn vị / Công ty: ${company}` : null,
          topic ? `Nhóm quan tâm: ${topic}` : null,
          product ? `Sản phẩm / Model: ${product}` : null,
          message ? `Nội dung yêu cầu:\n${message}` : null
        ]
          .filter(Boolean)
          .join('\n');

        // Auto-submit mode if user configured Web3Forms / Formspree / Google Sheets in site-config.js
        const hasAuto = Boolean(CFG.web3formsKey || CFG.formspreeEndpoint || CFG.googleSheetWebhook);
        if (hasAuto) {
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Đang gửi yêu cầu...';
          }
          try {
            let res;
            if (CFG.web3formsKey) {
              res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                  access_key: CFG.web3formsKey,
                  subject,
                  from_name: name,
                  replyto: email,
                  phone,
                  company,
                  topic,
                  product,
                  message
                })
              });
            } else if (CFG.formspreeEndpoint) {
              res = await fetch(CFG.formspreeEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ subject, name, phone, email, company, topic, product, message })
              });
            } else {
              res = await fetch(CFG.googleSheetWebhook, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ subject, name, phone, email, company, topic, product, message, sentAt: new Date().toISOString() })
              });
            }
            if (res && res.ok) {
              statusEl.className = 'form-status is-visible form-status--success';
              statusEl.innerHTML = '<strong>Đã gửi yêu cầu báo giá thành công!</strong> Đội ngũ kỹ sư ENVIMART sẽ phản hồi qua email hoặc điện thoại của bạn trong thời gian sớm nhất.';
              form.reset();
              return;
            }
            throw new Error('HTTP ' + (res ? res.status : 'error'));
          } catch (_) {
            // Fall through to manual channels below so customer never loses their inquiry
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Gửi yêu cầu báo giá';
            }
          }
        }

        const mailtoHref = `mailto:${encodeURIComponent(CFG.salesEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText)}`;
        const zaloHref = `https://zalo.me/${encodeURIComponent(CFG.zaloPhone)}`;

        statusEl.className = 'form-status is-visible form-status--success';
        statusEl.innerHTML = `
          <strong>Đã tổng hợp nội dung yêu cầu báo giá.</strong><br>
          Chọn 1 kênh bên dưới để gửi ngay cho bộ phận kinh doanh kỹ thuật (<code>${escapeHtml(CFG.salesEmail)}</code>):
          <div style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
            <a class="btn btn-primary btn-sm" href="${mailtoHref}">Mở Email gửi ngay</a>
            <a class="btn btn-outline btn-sm" href="${zaloHref}" target="_blank" rel="noopener noreferrer">Nhắn Zalo kỹ thuật</a>
            <button type="button" class="btn btn-outline btn-sm" id="copyQuoteBtn">Sao chép nội dung</button>
          </div>
        `;

        const copyBtn = document.getElementById('copyQuoteBtn');
        if (copyBtn && navigator.clipboard) {
          copyBtn.addEventListener('click', function () {
            navigator.clipboard.writeText(`${subject}\n\n${plainText}`).then(function () {
              copyBtn.textContent = 'Đã sao chép';
            });
          });
        }
      });
    }

    // Office Map Switcher
    const mapTabs = document.getElementById('officeMapTabs');
    const mapFrame = document.getElementById('officeMapFrame');
    const mapLink = document.getElementById('officeMapExternal');
    if (mapTabs && mapFrame) {
      mapTabs.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-query]');
        if (!btn) return;
        const q = btn.getAttribute('data-query');
        mapTabs.querySelectorAll('.map-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
        mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
        if (mapLink) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAnalytics();
    initMobileNav();
    initQuickContact();
    initHomePage();
    initCatalogPage();
    initDetailPage();
    initParamSelector();
    initContactPage();
  });
})();
