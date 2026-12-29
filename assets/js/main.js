(function () {
  'use strict';

  const DATA = window.ENVIMART_DATA || { categories: [], products: [], brands: [], company: {} };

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

  function renderProductCard(p) {
    const detailUrl = `chi-tiet-san-pham.html?slug=${encodeURIComponent(p.slug)}`;
    const quoteUrl = `lien-he.html?product=${encodeURIComponent(p.name + ' (' + p.model + ')')}`;
    return `
      <article class="product-card" data-category="${escapeHtml(p.category)}">
        <a class="product-thumb-wrap" href="${detailUrl}" aria-label="Xem chi tiết ${escapeHtml(p.name)}">
          <img class="product-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} - ${escapeHtml(p.brand)}" loading="lazy" width="400" height="300">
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
        </div>
      </article>
    `;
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
      featuredEl.innerHTML = featured.map(renderProductCard).join('');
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

  /* 3. Products Catalog Page */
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

    const params = new URLSearchParams(window.location.search);
    const state = {
      cat: params.get('cat') || 'all',
      brand: params.get('brand') || 'all',
      q: params.get('q') || '',
      sort: 'featured'
    };

    if (searchInput && state.q) {
      searchInput.value = state.q;
    }

    // Build category filter buttons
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

    // Populate brand dropdown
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

      grid.innerHTML = list.map(renderProductCard).join('');
    }

    render();
  }

  /* 4. Product Detail Page */
  function initDetailPage() {
    const container = document.getElementById('productDetailRoot');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const product = DATA.products.find((p) => p.slug === slug) || DATA.products[0];
    if (!product) return;

    const catObj = DATA.categories.find((c) => c.id === product.category);
    const catName = catObj ? catObj.name : product.category;

    // Update page SEO title, canonical, Open Graph & Twitter tags dynamically
    const pageTitle = `${product.name} (${product.model}) | ENVIMART`;
    const pageDesc = `${product.name} - ${product.brand} (${product.origin}). ${product.summary}`;
    const absUrl = `https://iamtee999-sketch.github.io/qt/chi-tiet-san-pham.html?slug=${encodeURIComponent(product.slug)}`;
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
    setMeta('meta[property="og:image:secure_url"]', absImg);
    setMeta('meta[property="og:image:alt"]', product.name);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', pageDesc);
    setMeta('meta[name="twitter:url"]', absUrl);
    setMeta('meta[name="twitter:image"]', absImg);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', absUrl);

    const bcCat = document.getElementById('breadcrumbCategory');
    const bcName = document.getElementById('breadcrumbProduct');
    if (bcCat) {
      bcCat.textContent = catName;
      bcCat.href = `san-pham.html?cat=${encodeURIComponent(product.category)}`;
    }
    if (bcName) {
      bcName.textContent = product.name;
    }

    const quoteUrl = `lien-he.html?product=${encodeURIComponent(product.name + ' (' + product.model + ')')}`;
    const specRows = (product.specs || [])
      .map(
        ([k, v]) => `
        <tr>
          <th scope="row">${escapeHtml(k)}</th>
          <td>${escapeHtml(v)}</td>
        </tr>`
      )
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
            <a class="btn btn-outline btn-lg" href="tel:+842877727979">Gọi kỹ thuật: 028 7772 7979</a>
          </div>
          <p class="form-hint" style="margin-top: 14px;">
            Nguồn tham khảo gốc:
            <a href="${escapeHtml(product.sourceUrl)}" target="_blank" rel="noopener noreferrer">Xem hồ sơ thiết bị tại envimart.vn</a>
          </p>
        </div>
      </div>

      <section style="margin-top: 48px;">
        <h2>Thông số kỹ thuật cơ bản</h2>
        <table class="spec-table">
          <tbody>
            ${specRows}
          </tbody>
        </table>
      </section>
    `;

    // Inject Product JSON-LD dynamically
    const ldEl = document.getElementById('dynamicProductSchema');
    if (ldEl) {
      ldEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        sku: product.sku,
        mpn: product.model,
        description: product.description,
        image: product.image,
        brand: {
          '@type': 'Brand',
          name: product.brand
        },
        category: catName,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'VND',
          availability: 'https://schema.org/InStock',
          url: product.sourceUrl,
          seller: {
            '@type': 'Organization',
            name: DATA.company.name
          }
        }
      });
    }

    // Related products
    const relatedEl = document.getElementById('relatedProducts');
    if (relatedEl) {
      let related = DATA.products.filter((p) => p.category === product.category && p.slug !== product.slug);
      if (related.length < 4) {
        const extras = DATA.products.filter((p) => p.slug !== product.slug && !related.includes(p));
        related = related.concat(extras).slice(0, 4);
      } else {
        related = related.slice(0, 4);
      }
      relatedEl.innerHTML = related.map(renderProductCard).join('');
    }
  }

  /* 5. Contact Form Handling + Prefill */
  function initContactForm() {
    const form = document.getElementById('quoteForm');
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const prefillProduct = params.get('product');
    const productInput = document.getElementById('fieldProduct');
    if (prefillProduct && productInput) {
      productInput.value = prefillProduct;
    }

    const statusEl = document.getElementById('formStatus');
    form.addEventListener('submit', function (e) {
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
      const bodyLines = [
        `Họ tên: ${name}`,
        `Số điện thoại: ${phone}`,
        `Email: ${email}`,
        company ? `Đơn vị / Công ty: ${company}` : null,
        topic ? `Nhóm quan tâm: ${topic}` : null,
        product ? `Sản phẩm / Model: ${product}` : null,
        message ? `Nội dung yêu cầu:\n${message}` : null
      ].filter(Boolean);

      const mailtoHref = `mailto:sales@envimart.vn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      statusEl.className = 'form-status is-visible form-status--success';
      statusEl.innerHTML = `
        <strong>Đã ghi nhận thông tin yêu cầu báo giá.</strong><br>
        Do đây là website tĩnh, bạn có thể nhấn nút bên dưới để gửi trực tiếp qua ứng dụng email đến <code>sales@envimart.vn</code> hoặc gọi nhanh Hotline <strong>028 7772 7979</strong>.<br>
        <div style="margin-top: 10px; display: flex; gap: 10px; flex-wrap: wrap;">
          <a class="btn btn-primary btn-sm" href="${mailtoHref}">Mở Email gửi sales@envimart.vn</a>
          <a class="btn btn-outline btn-sm" href="tel:+842877727979">Gọi 028 7772 7979</a>
        </div>
      `;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initHomePage();
    initCatalogPage();
    initDetailPage();
    initContactForm();
  });
})();
