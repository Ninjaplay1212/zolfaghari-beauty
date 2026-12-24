/* ==========================================================================
   Zolfaghari Beauty — Interactive App Logic (Pure Vanilla JS)
   Handles navigation drawer, search, hero slider, glass header scroll,
   catalog filters/sort, product detail gallery, Telegram ordering modal,
   contact inquiry composer, FAQ enhancements, lightbox, and toasts.
   ========================================================================== */

(function () {
  "use strict";

  const STORE = window.ZB_STORE || {};
  const PRODUCTS = window.ZB_PRODUCTS || [];
  const CATEGORIES = window.ZB_CATEGORIES || [];
  const U = window.ZB_UTIL || {};

  /* ---------- Toast ---------- */
  function ensureToast() {
    let el = document.getElementById("zb-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "zb-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = ensureToast();
    el.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">check_circle</span><span>${U.escapeHtml(message)}</span>`;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  /* ---------- Clipboard Copy ---------- */
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg || "متن با موفقیت کپی شد");
    } catch (_) {
      showToast("امکان کپی خودکار نبود؛ لطفاً متن را دستی انتخاب کنید");
    }
  }

  /* ---------- Image Fallback Helper ---------- */
  window.zbHandleImgError = function (img, iconName, title) {
    const parent = img.parentElement;
    if (!parent || parent.querySelector(".img-fallback")) return;
    img.style.display = "none";
    const fb = document.createElement("div");
    fb.className = "img-fallback";
    fb.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">${U.escapeHtml(iconName || "spa")}</span><span>${U.escapeHtml(title || STORE.name)}</span>`;
    parent.appendChild(fb);
  };

  /* ---------- Telegram Order Modal ---------- */
  let activeOrderMessage = "";

  function ensureOrderModal() {
    let overlay = document.getElementById("zb-order-modal");
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.id = "zb-order-modal";
    overlay.className = "modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "zb-order-modal-title");
    overlay.innerHTML = `
      <div class="modal-card">
        <div class="modal-head">
          <div>
            <h3 id="zb-order-modal-title">ثبت سفارش در ربات تلگرام</h3>
            <p class="section-subtitle" style="margin-top:4px;">مشخصات سفارش را کپی کرده و در ربات تلگرام ارسال کنید</p>
          </div>
          <button type="button" class="drawer-close" id="zb-order-close" aria-label="بستن پنجره">
            <span class="material-symbols-outlined" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="order-preview" id="zb-order-preview"></div>
        <div class="modal-actions">
          <a href="${STORE.telegramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg btn-block" id="zb-order-launch">
            <span class="material-symbols-outlined" aria-hidden="true">send</span>
            <span>ورود به ربات تلگرام ذوالفقاری</span>
          </a>
          <button type="button" class="btn btn-outline btn-block" id="zb-order-copy">
            <span class="material-symbols-outlined" aria-hidden="true">content_copy</span>
            <span>کپی متن سفارش</span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const closeModal = () => overlay.classList.remove("open");
    overlay.querySelector("#zb-order-close").addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
    overlay.querySelector("#zb-order-copy").addEventListener("click", () => {
      copyText(activeOrderMessage, "متن سفارش کپی شد؛ آماده ارسال در تلگرام");
    });
    overlay.querySelector("#zb-order-launch").addEventListener("click", () => {
      copyText(activeOrderMessage, "متن سفارش کپی شد و تلگرام باز می‌شود");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    return overlay;
  }

  function openOrderModal(productId, qty = 1, customMessage = null) {
    const overlay = ensureOrderModal();
    if (customMessage) {
      activeOrderMessage = customMessage;
    } else {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) {
        window.open(STORE.telegramUrl, "_blank", "noopener,noreferrer");
        return;
      }
      activeOrderMessage = U.buildOrderMessage(product, qty);
    }
    overlay.querySelector("#zb-order-preview").textContent = activeOrderMessage;
    const launch = overlay.querySelector("#zb-order-launch");
    launch.href = STORE.telegramUrl;
    overlay.classList.add("open");
  }

  window.zbOpenOrder = openOrderModal;

  /* ---------- Image Lightbox ---------- */
  function openLightbox(src, alt) {
    let lb = document.getElementById("zb-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "zb-lightbox";
      lb.className = "modal-overlay";
      lb.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="بستن تصویر">
          <span class="material-symbols-outlined" aria-hidden="true">close</span>
        </button>
        <img class="lightbox-img" src="" alt="" />
      `;
      document.body.appendChild(lb);
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.closest(".lightbox-close")) {
          lb.classList.remove("open");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lb.classList.remove("open");
      });
    }
    const img = lb.querySelector(".lightbox-img");
    img.src = src;
    img.alt = alt || "تصویر محصول";
    lb.classList.add("open");
  }

  /* ---------- Product Card Template ---------- */
  function renderProductCard(product) {
    const badgeHtml = !product.inStock
      ? `<span class="badge badge-out product-badge-pos">ناموجود</span>`
      : product.discountPercent > 0
      ? `<span class="badge badge-discount product-badge-pos tabular-nums">${U.toFaDigits(product.discountPercent)}٪ تخفیف</span>`
      : product.isNew
      ? `<span class="badge badge-new product-badge-pos">جدید</span>`
      : "";

    const priceRowHtml = !product.inStock
      ? `<span class="stock-text out">اتمام موجودی</span><span class="price-current price-muted tabular-nums">${U.formatPrice(product.price)}</span>`
      : product.oldPrice
      ? `<span class="price-old tabular-nums">${U.formatPriceBare(product.oldPrice)}</span><span class="price-current tabular-nums">${U.formatPrice(product.price)}</span>`
      : `<span class="stock-text">موجود</span><span class="price-current tabular-nums">${U.formatPrice(product.price)}</span>`;

    const actionHtml = product.inStock
      ? `<button type="button" class="btn btn-primary btn-block" data-order-id="${U.escapeHtml(product.id)}">
           <span class="material-symbols-outlined" style="font-size:17px" aria-hidden="true">send</span>
           <span>سفارش در تلگرام</span>
         </button>`
      : `<button type="button" class="btn btn-block" disabled>ناموجود</button>`;

    return `
      <article class="product-card ${product.inStock ? "" : "unavailable"} reveal">
        <div>
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-thumb ${U.escapeHtml(product.bgClass || "")}">
            <img src="${U.escapeHtml(product.image)}" alt="${U.escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="window.zbHandleImgError(this, '${U.escapeHtml(product.fallbackIcon)}', '${U.escapeHtml(product.categoryLabel)}')" />
            ${badgeHtml}
          </a>
          <p class="product-meta">${U.escapeHtml(product.categoryLabel)} · ${U.escapeHtml(product.brand.split(" ")[0])}</p>
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-title">${U.escapeHtml(product.name)}</a>
        </div>
        <footer class="product-footer">
          <div class="price-row">${priceRowHtml}</div>
          ${actionHtml}
        </footer>
      </article>
    `;
  }

  /* ---------- Sticky Header Scroll Effect ---------- */
  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Slide Drawer ---------- */
  function initMobileDrawer() {
    const menuBtn = document.querySelector("[data-menu-open]");
    const drawer = document.getElementById("zb-mobile-drawer");
    const backdrop = document.getElementById("zb-drawer-backdrop");
    const closeBtn = drawer ? drawer.querySelector("[data-menu-close]") : null;
    if (!menuBtn || !drawer || !backdrop) return;

    const catsContainer = drawer.querySelector("[data-drawer-cats]");
    if (catsContainer && !catsContainer.children.length) {
      catsContainer.innerHTML = CATEGORIES.map(
        (c) => `<a href="products.html?cat=${encodeURIComponent(c.id)}" class="drawer-cat-link">${U.escapeHtml(c.name)}</a>`
      ).join("");
    }

    const open = () => {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    };

    menuBtn.addEventListener("click", open);
    backdrop.addEventListener("click", close);
    if (closeBtn) closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- Global Search Redirect ---------- */
  function initSearchForms() {
    document.querySelectorAll("form[data-search-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        const input = form.querySelector('input[type="search"]');
        const q = input ? input.value.trim() : "";
        if (document.body.dataset.page === "products") {
          e.preventDefault();
          const url = new URL(window.location.href);
          if (q) url.searchParams.set("q", q);
          else url.searchParams.delete("q");
          window.history.replaceState({}, "", url.toString());
          if (window._zbRenderCatalog) window._zbRenderCatalog();
        } else {
          e.preventDefault();
          const target = q ? `products.html?q=${encodeURIComponent(q)}` : "products.html";
          window.location.href = target;
        }
      });
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  let revealObserver = null;
  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.in-view)");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Hero Slider (Home Page) ---------- */
  function initHeroSlider() {
    const slider = document.querySelector("[data-hero-slider]");
    if (!slider) return;
    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".slider-dot"));
    const prevBtn = slider.querySelector("[data-slide-prev]");
    const nextBtn = slider.querySelector("[data-slide-next]");
    if (slides.length < 2) return;

    let current = 0;
    let timer = null;

    function go(idx) {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => {
        d.classList.toggle("active", i === current);
        d.setAttribute("aria-selected", String(i === current));
      });
    }

    function start() {
      stop();
      timer = setInterval(() => go(current + 1), 5800);
    }
    function stop() {
      if (timer) clearInterval(timer);
    }

    dots.forEach((d, i) =>
      d.addEventListener("click", () => {
        go(i);
        start();
      })
    );
    if (prevBtn)
      prevBtn.addEventListener("click", () => {
        go(current - 1);
        start();
      });
    if (nextBtn)
      nextBtn.addEventListener("click", () => {
        go(current + 1);
        start();
      });

    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    start();
  }

  /* ---------- Home Page Dynamic Sections ---------- */
  function initHomePage() {
    const catGrid = document.querySelector("[data-categories-grid]");
    if (catGrid) {
      catGrid.innerHTML = CATEGORIES.map(
        (c) => `
        <a href="products.html?cat=${encodeURIComponent(c.id)}" class="category-card ${c.theme} reveal">
          <div class="category-icon" style="color:${c.iconColor}">
            <span class="material-symbols-outlined" style="font-size:25px" aria-hidden="true">${c.icon}</span>
          </div>
          <span class="category-name">${U.escapeHtml(c.name)}</span>
        </a>`
      ).join("");
    }

    const specialGrid = document.querySelector("[data-special-grid]");
    if (specialGrid) {
      const specials = PRODUCTS.filter((p) => p.isSpecial).slice(0, 4);
      specialGrid.innerHTML = specials.map(renderProductCard).join("");
    }

    const bestGrid = document.querySelector("[data-bestsellers-grid]");
    if (bestGrid) {
      const bests = [
        PRODUCTS.find((p) => p.id === "pro-cordless-trimmer"),
        PRODUCTS.find((p) => p.id === "keratin-shampoo-500"),
        PRODUCTS.find((p) => p.id === "powder-pink-lipstick"),
        PRODUCTS.find((p) => p.id === "hyaluronic-serum-30"),
      ].filter(Boolean);
      bestGrid.innerHTML = bests.map(renderProductCard).join("");
    }
  }

  /* ---------- Catalog / Products Page ---------- */
  function initProductsPage() {
    const grid = document.querySelector("[data-catalog-grid]");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const searchInputs = document.querySelectorAll('form[data-search-form] input[type="search"]');
    const initialQ = params.get("q") || "";
    searchInputs.forEach((inp) => (inp.value = initialQ));

    const catContainer = document.querySelector("[data-filter-categories]");
    const brandContainer = document.querySelector("[data-filter-brands]");
    const stockCheck = document.getElementById("filter-in-stock");
    const discountCheck = document.getElementById("filter-discount");
    const newCheck = document.getElementById("filter-new");
    const priceRange = document.getElementById("filter-price-range");
    const priceLabel = document.getElementById("filter-price-label");
    const countEl = document.querySelector("[data-results-count]");
    const clearBtn = document.querySelector("[data-filter-clear]");
    const sortButtons = document.querySelectorAll("[data-sort-btn]");
    const sidebar = document.getElementById("zb-filter-sidebar");
    const filterOpenBtn = document.querySelector("[data-filter-open]");
    const filterCloseBtn = document.querySelector("[data-filter-close]");
    const filterBackdrop = document.getElementById("zb-filter-backdrop");

    // Populate Category checkboxes
    const initialCat = params.get("cat");
    if (catContainer) {
      catContainer.innerHTML = `
        <label class="check-label">
          <span class="check-label-start">
            <input type="checkbox" class="check-input" value="all" ${!initialCat ? "checked" : ""} />
            <span>همه دسته‌بندی‌ها</span>
          </span>
          <span class="tabular-nums" style="font-size:12px">${U.toFaDigits(PRODUCTS.length)}</span>
        </label>
        ${CATEGORIES.map((c) => {
          const cnt = PRODUCTS.filter((p) => p.category === c.id).length;
          return `
            <label class="check-label">
              <span class="check-label-start">
                <input type="checkbox" class="check-input" value="${c.id}" ${initialCat === c.id ? "checked" : ""} />
                <span>${U.escapeHtml(c.name)}</span>
              </span>
              <span class="tabular-nums" style="font-size:12px">${U.toFaDigits(cnt)}</span>
            </label>`;
        }).join("")}
      `;
    }

    // Populate Brand checkboxes
    const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand)));
    if (brandContainer) {
      brandContainer.innerHTML = brands
        .map(
          (b) => `
          <label class="check-label">
            <span class="check-label-start">
              <input type="checkbox" class="check-input" value="${U.escapeHtml(b)}" />
              <span>${U.escapeHtml(b)}</span>
            </span>
          </label>`
        )
        .join("");
    }

    // Apply URL filter shortcuts (?filter=discount | new | bestseller)
    const initialFilter = params.get("filter");
    let currentSort = params.get("sort") || "bestseller";
    if (initialFilter === "discount" && discountCheck) discountCheck.checked = true;
    if (initialFilter === "new" && newCheck) {
      newCheck.checked = true;
      currentSort = "newest";
    }
    if (initialFilter === "bestseller") currentSort = "bestseller";

    // Handle category checkbox mutual logic
    if (catContainer) {
      catContainer.addEventListener("change", (e) => {
        const input = e.target;
        if (input.value === "all" && input.checked) {
          catContainer.querySelectorAll('input:not([value="all"])').forEach((el) => (el.checked = false));
        } else if (input.value !== "all" && input.checked) {
          const allCb = catContainer.querySelector('input[value="all"]');
          if (allCb) allCb.checked = false;
        }
        const anyChecked = Array.from(catContainer.querySelectorAll("input:checked")).length > 0;
        if (!anyChecked) {
          const allCb = catContainer.querySelector('input[value="all"]');
          if (allCb) allCb.checked = true;
        }
        renderCatalog();
      });
    }

    if (brandContainer) brandContainer.addEventListener("change", renderCatalog);
    if (stockCheck) stockCheck.addEventListener("change", renderCatalog);
    if (discountCheck) discountCheck.addEventListener("change", renderCatalog);
    if (newCheck) newCheck.addEventListener("change", renderCatalog);

    if (priceRange && priceLabel) {
      const updatePriceLabel = () => {
        priceLabel.textContent = `تا ${U.formatPrice(priceRange.value)}`;
      };
      priceRange.addEventListener("input", () => {
        updatePriceLabel();
        renderCatalog();
      });
      updatePriceLabel();
    }

    sortButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sortBtn === currentSort);
      btn.addEventListener("click", () => {
        currentSort = btn.dataset.sortBtn;
        sortButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog();
      });
    });

    searchInputs.forEach((inp) => {
      inp.addEventListener("input", () => {
        searchInputs.forEach((other) => {
          if (other !== inp) other.value = inp.value;
        });
        renderCatalog();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchInputs.forEach((inp) => (inp.value = ""));
        if (catContainer) {
          catContainer.querySelectorAll("input").forEach((el) => (el.checked = el.value === "all"));
        }
        if (brandContainer) {
          brandContainer.querySelectorAll("input").forEach((el) => (el.checked = false));
        }
        if (stockCheck) stockCheck.checked = false;
        if (discountCheck) discountCheck.checked = false;
        if (newCheck) newCheck.checked = false;
        if (priceRange && priceLabel) {
          priceRange.value = priceRange.max;
          priceLabel.textContent = `تا ${U.formatPrice(priceRange.value)}`;
        }
        currentSort = "bestseller";
        sortButtons.forEach((b) => b.classList.toggle("active", b.dataset.sortBtn === currentSort));
        window.history.replaceState({}, "", "products.html");
        renderCatalog();
      });
    }

    // Mobile Filter Drawer
    if (sidebar && filterOpenBtn && filterBackdrop) {
      const openFilters = () => {
        sidebar.classList.add("open");
        filterBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
      };
      const closeFilters = () => {
        sidebar.classList.remove("open");
        filterBackdrop.classList.remove("open");
        document.body.style.overflow = "";
      };
      filterOpenBtn.addEventListener("click", openFilters);
      filterBackdrop.addEventListener("click", closeFilters);
      if (filterCloseBtn) filterCloseBtn.addEventListener("click", closeFilters);
    }

    function renderCatalog() {
      const query = (searchInputs[0] ? searchInputs[0].value : "").trim().toLowerCase();
      const checkedCats = catContainer
        ? Array.from(catContainer.querySelectorAll("input:checked"))
            .map((el) => el.value)
            .filter((v) => v !== "all")
        : [];
      const checkedBrands = brandContainer
        ? Array.from(brandContainer.querySelectorAll("input:checked")).map((el) => el.value)
        : [];
      const onlyStock = stockCheck ? stockCheck.checked : false;
      const onlyDiscount = discountCheck ? discountCheck.checked : false;
      const onlyNew = newCheck ? newCheck.checked : false;
      const maxPrice = priceRange ? Number(priceRange.value) : Infinity;

      let list = PRODUCTS.filter((p) => {
        if (query) {
          const hay = `${p.name} ${p.brand} ${p.categoryLabel} ${p.description}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        if (checkedCats.length && !checkedCats.includes(p.category)) return false;
        if (checkedBrands.length && !checkedBrands.includes(p.brand)) return false;
        if (onlyStock && !p.inStock) return false;
        if (onlyDiscount && !(p.discountPercent > 0)) return false;
        if (onlyNew && !p.isNew) return false;
        if (p.price > maxPrice) return false;
        return true;
      });

      switch (currentSort) {
        case "cheapest":
          list.sort((a, b) => a.price - b.price);
          break;
        case "expensive":
          list.sort((a, b) => b.price - a.price);
          break;
        case "newest":
          list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.discountPercent - a.discountPercent);
          break;
        case "discount":
          list.sort((a, b) => b.discountPercent - a.discountPercent);
          break;
        default:
          list.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || Number(b.inStock) - Number(a.inStock));
      }

      if (countEl) {
        countEl.textContent = `${U.toFaDigits(list.length)} محصول فعال`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <span class="material-symbols-outlined" aria-hidden="true">search_off</span>
            <h3>محصولی با این مشخصات پیدا نشد</h3>
            <p>فیلترها را تغییر دهید یا عبارت جستجوی دیگری را امتحان کنید.</p>
            <button type="button" class="btn btn-primary" id="empty-reset-btn">نمایش همه محصولات</button>
          </div>`;
        const reset = grid.querySelector("#empty-reset-btn");
        if (reset && clearBtn) reset.addEventListener("click", () => clearBtn.click());
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join("");
      observeReveals();
    }

    window._zbRenderCatalog = renderCatalog;
    renderCatalog();
  }

  /* ---------- Product Detail Page ---------- */
  function initProductDetailPage() {
    const root = document.querySelector("[data-product-detail-root]");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

    document.title = `${product.name} — ${STORE.name}`;

    const bcCat = document.querySelector("[data-bc-cat]");
    const bcName = document.querySelector("[data-bc-name]");
    if (bcCat) {
      bcCat.textContent = product.categoryLabel;
      bcCat.href = `products.html?cat=${encodeURIComponent(product.category)}`;
    }
    if (bcName) bcName.textContent = product.name;

    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    const mainImg = document.getElementById("main-product-img");
    const mainFrame = document.getElementById("gallery-main-frame");
    const mainBadge = document.getElementById("main-product-badge");
    const thumbsWrap = document.getElementById("gallery-thumbs");

    if (mainImg) {
      mainImg.src = gallery[0];
      mainImg.alt = product.name;
      mainImg.onerror = () => window.zbHandleImgError(mainImg, product.fallbackIcon, product.categoryLabel);
    }
    if (mainBadge) {
      if (!product.inStock) {
        mainBadge.className = "badge badge-out product-badge-pos";
        mainBadge.textContent = "ناموجود";
      } else if (product.discountPercent > 0) {
        mainBadge.className = "badge badge-discount product-badge-pos tabular-nums";
        mainBadge.textContent = `${U.toFaDigits(product.discountPercent)}٪ تخفیف`;
      } else if (product.isNew) {
        mainBadge.className = "badge badge-new product-badge-pos";
        mainBadge.textContent = "جدید";
      } else {
        mainBadge.hidden = true;
      }
    }
    if (mainFrame) {
      mainFrame.addEventListener("click", () => {
        if (mainImg && mainImg.src) openLightbox(mainImg.src, product.name);
      });
    }
    if (thumbsWrap) {
      thumbsWrap.innerHTML = gallery
        .map(
          (src, idx) => `
          <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-thumb-src="${U.escapeHtml(src)}" aria-label="نمای ${U.toFaDigits(idx + 1)} محصول">
            <img src="${U.escapeHtml(src)}" alt="نمای ${U.toFaDigits(idx + 1)}" referrerpolicy="no-referrer" onerror="window.zbHandleImgError(this, '${U.escapeHtml(product.fallbackIcon)}', '')" />
          </button>`
        )
        .join("");

      thumbsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".thumb-btn");
        if (!btn || !mainImg) return;
        mainImg.style.display = "block";
        const fb = mainFrame ? mainFrame.querySelector(".img-fallback") : null;
        if (fb) fb.remove();
        mainImg.src = btn.dataset.thumbSrc;
        thumbsWrap.querySelectorAll(".thumb-btn").forEach((b) => b.classList.toggle("active", b === btn));
      });
    }

    // Textual fields
    const setTxt = (sel, text) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = text;
    };
    setTxt("[data-p-brand]", `برند: ${product.brand}`);
    setTxt("[data-p-cat]", `دسته: ${product.categoryLabel}`);
    setTxt("[data-p-title]", product.name);
    setTxt("[data-p-desc]", product.description);

    const stockBadge = document.querySelector("[data-p-stock]");
    if (stockBadge) {
      if (product.inStock) {
        stockBadge.className = "badge badge-success";
        stockBadge.innerHTML = `<span class="material-symbols-outlined" style="font-size:15px" aria-hidden="true">check_circle</span><span>موجود در فروشگاه</span>`;
      } else {
        stockBadge.className = "badge badge-out";
        stockBadge.innerHTML = `<span class="material-symbols-outlined" style="font-size:15px" aria-hidden="true">cancel</span><span>ناموجود</span>`;
      }
    }

    const priceCurrent = document.querySelector("[data-p-price]");
    const priceOld = document.querySelector("[data-p-old-price]");
    const savingsEl = document.querySelector("[data-p-savings]");
    if (priceCurrent) priceCurrent.textContent = U.formatPrice(product.price);
    if (priceOld) {
      if (product.oldPrice) {
        priceOld.textContent = U.formatPrice(product.oldPrice);
        priceOld.hidden = false;
      } else {
        priceOld.hidden = true;
      }
    }
    if (savingsEl) {
      if (product.oldPrice && product.oldPrice > product.price) {
        savingsEl.textContent = `${U.formatPrice(product.oldPrice - product.price)} تخفیف`;
        savingsEl.hidden = false;
      } else {
        savingsEl.hidden = true;
      }
    }

    // Quantity selector & Order button
    let qty = 1;
    const qtyVal = document.getElementById("qty-value");
    const qtyMinus = document.getElementById("qty-minus");
    const qtyPlus = document.getElementById("qty-plus");
    const qtyTotal = document.getElementById("qty-total");
    const orderBtn = document.getElementById("detail-order-btn");

    const syncQty = () => {
      if (qtyVal) qtyVal.textContent = U.toFaDigits(qty);
      if (qtyTotal) qtyTotal.textContent = `جمع: ${U.formatPrice(product.price * qty)}`;
    };
    if (qtyMinus)
      qtyMinus.addEventListener("click", () => {
        qty = Math.max(1, qty - 1);
        syncQty();
      });
    if (qtyPlus)
      qtyPlus.addEventListener("click", () => {
        qty = Math.min(20, qty + 1);
        syncQty();
      });
    syncQty();

    if (orderBtn) {
      if (product.inStock) {
        orderBtn.addEventListener("click", () => openOrderModal(product.id, qty));
      } else {
        orderBtn.disabled = true;
        orderBtn.innerHTML = `<span>در حال حاضر ناموجود است</span>`;
      }
    }

    // Specs
    const specsWrap = document.querySelector("[data-p-specs]");
    if (specsWrap) {
      specsWrap.innerHTML = product.specs
        .map(
          (s) => `
          <div class="spec-item">
            <dt>${U.escapeHtml(s.label)}</dt>
            <dd class="tabular-nums">${U.escapeHtml(s.value)}</dd>
          </div>`
        )
        .join("");
    }

    // Similar Products
    const similarWrap = document.querySelector("[data-similar-grid]");
    if (similarWrap) {
      const similar = PRODUCTS.filter((p) => p.id !== product.id).sort(
        (a, b) => Number(b.category === product.category) - Number(a.category === product.category)
      ).slice(0, 4);
      similarWrap.innerHTML = similar.map(renderProductCard).join("");
    }
  }

  /* ---------- Contact Form (Static -> Telegram / Clipboard) ---------- */
  function initContactForm() {
    const form = document.getElementById("zb-contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector("#cf-name").value || "").trim();
      const phone = (form.querySelector("#cf-phone").value || "").trim();
      const subject = (form.querySelector("#cf-subject").value || "").trim();
      const msg = (form.querySelector("#cf-message").value || "").trim();
      if (!name || !msg) {
        showToast("لطفاً نام و متن پیام خود را وارد کنید");
        return;
      }
      const composed = [
        "سلام! پیام از فرم تماس سایت فروشگاه آرایشی و بهداشتی ذوالفقاری:",
        `نام: ${name}`,
        phone ? `شماره تماس: ${phone}` : null,
        subject ? `موضوع: ${subject}` : null,
        `پیام: ${msg}`,
      ]
        .filter(Boolean)
        .join("\n");
      openOrderModal(null, 1, composed);
    });
  }

  /* ---------- Copy Buttons ---------- */
  function initCopyButtons() {
    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        e.preventDefault();
        copyText(copyBtn.dataset.copyText, copyBtn.dataset.copyToast || "کپی شد");
      }
      const orderBtn = e.target.closest("[data-order-id]");
      if (orderBtn) {
        e.preventDefault();
        openOrderModal(orderBtn.dataset.orderId, 1);
      }
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileDrawer();
    initSearchForms();
    initCopyButtons();
    initHeroSlider();
    initHomePage();
    initProductsPage();
    initProductDetailPage();
    initContactForm();
    observeReveals();
  });
})();
