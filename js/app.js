/**
 * AERVANTA TRAVELS - Main Interactive Application Script
 * Clean, Compact, High-Performance Controller
 */

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  const AppState = {
    destSlideIndex: 0,
    destMaxIndex: 7,
    cardsPerView: 3,
    testimonialIndex: 0,
    testimonialsList: []
  };

  // 1. DYNAMIC BRAND & CONTACT POPULATION
  function populateSiteMetadata() {
    const config = window.DataStore ? window.DataStore.getSiteConfig() : window.DEFAULT_SITE_CONFIG;

    document.querySelectorAll("[data-bind]").forEach(el => {
      const key = el.getAttribute("data-bind");
      if (config[key] !== undefined) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.value = config[key];
        } else {
          el.textContent = config[key];
        }
      }
    });

    document.querySelectorAll("a[href^='tel:']").forEach(el => {
      el.setAttribute("href", `tel:${config.phone}`);
    });
    document.querySelectorAll("a[href^='mailto:']").forEach(el => {
      el.setAttribute("href", `mailto:${config.email}`);
    });

    document.querySelectorAll(".dynamic-whatsapp-link").forEach(el => {
      const customMsg = el.getAttribute("data-whatsapp-msg") || 
        `Hello Aervanta Travels, I would like to plan a Kashmir trip. Please share package details and quotation.`;
      el.setAttribute("href", `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(customMsg)}`);
    });
  }

  // 2. VIDEO AUTOPLAY ASSURANCE
  function initHeroVideo() {
    const video = document.getElementById("heroBackgroundVideo");
    if (video) {
      video.muted = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          document.addEventListener("click", () => {
            video.play();
          }, { once: true });
        });
      }
    }
  }

  // 3. NAVIGATION & MOBILE DRAWER
  function initNavigation() {
    const mobileToggle = document.getElementById("mobileToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");

    function openDrawer() {
      if (mobileDrawer) mobileDrawer.classList.add("open");
      if (drawerBackdrop) drawerBackdrop.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      if (mobileDrawer) mobileDrawer.classList.remove("open");
      if (drawerBackdrop) drawerBackdrop.classList.remove("active");
      document.body.style.overflow = "";
    }

    if (mobileToggle) mobileToggle.addEventListener("click", openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
  }

  // 4. KASHMIR TOUR PACKAGES (SHOW ONLY 3 ON HOMEPAGE, PRESERVE ALL ORIGINAL PHOTOS)
  function renderPackages() {
    const packagesGrid = document.getElementById("packagesGrid");
    if (!packagesGrid) return;

    const allPackages = window.DataStore ? window.DataStore.getPackages() : window.DEFAULT_PACKAGES;
    // Show only first 3 featured packages on the homepage; all 8 are displayed on packages.html
    const packages = allPackages.slice(0, 3);

    packagesGrid.innerHTML = packages.map(pkg => `
      <div class="package-card" data-package-id="${pkg.id}">
        <div class="package-img-wrap">
          <img src="${pkg.image}" alt="${pkg.title}" class="package-img" loading="lazy">
          ${pkg.badge ? `<span class="package-badge">${pkg.badge}</span>` : ''}
          <span class="package-duration-tag">
            <i data-lucide="clock" style="width:12px; height:12px;"></i>
            ${pkg.duration}
          </span>
        </div>
        <div class="package-body">
          <h3 class="package-title">${pkg.title}</h3>
          <div class="package-route">
            <i data-lucide="map-pin"></i>
            <span>${pkg.route}</span>
          </div>
          <p class="package-desc">${pkg.shortDesc}</p>
          <div class="package-features">
            ${(pkg.features || []).slice(0, 3).map(f => `
              <div class="package-feature-item">
                <i data-lucide="check"></i>
                <span>${f}</span>
              </div>
            `).join('')}
          </div>
          <div class="package-card-footer">
            <button class="btn btn-secondary btn-sm view-package-btn" data-id="${pkg.id}">
              <i data-lucide="info" style="width:13px; height:13px;"></i> View Details
            </button>
            <button class="btn btn-primary btn-sm enquire-package-btn" data-id="${pkg.id}" data-title="${pkg.title}">
              <i data-lucide="send" style="width:13px; height:13px;"></i> Enquire
            </button>
          </div>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();

    // Attach click handlers
    document.querySelectorAll(".view-package-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        openPackageModal(id);
      });
    });

    document.querySelectorAll(".enquire-package-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const title = e.currentTarget.getAttribute("data-title");
        prefillOrWhatsApp(title);
      });
    });
  }

  function prefillOrWhatsApp(packageName) {
    const config = window.DataStore ? window.DataStore.getSiteConfig() : window.DEFAULT_SITE_CONFIG;
    const waMsg = `Hello Aervanta Travels, I would like to enquire about the "${packageName}" Kashmir package. Please share itinerary & quotation.`;
    window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(waMsg)}`, "_blank");
  }

  // 5. PACKAGE MODAL (FULL DETAILS & ITINERARY)
  function openPackageModal(packageId) {
    const packages = window.DataStore ? window.DataStore.getPackages() : window.DEFAULT_PACKAGES;
    const pkg = packages.find(p => p.id === packageId);
    if (!pkg) return;

    const modal = document.getElementById("packageModal");
    const modalContent = document.getElementById("packageModalContent");
    if (!modal || !modalContent) return;

    const config = window.DataStore ? window.DataStore.getSiteConfig() : window.DEFAULT_SITE_CONFIG;
    const waMsg = `Hello Aervanta Travels, I am interested in "${pkg.title}" (${pkg.duration}). Please send details.`;

    modalContent.innerHTML = `
      <img id="modalMainHeroImg" src="${pkg.image}" alt="${pkg.title}" class="modal-hero-img">
      ${pkg.gallery && pkg.gallery.length > 1 ? `
        <div class="modal-gallery-row" style="display: flex; gap: 8px; padding: 10px 20px; background: rgba(2, 6, 23, 0.95); border-bottom: 1px solid rgba(255, 107, 53, 0.2);">
          ${pkg.gallery.map((gImg, idx) => `
            <img src="${gImg}" alt="Gallery ${idx + 1}" style="width: 75px; height: 50px; object-fit: cover; border-radius: 6px; cursor: pointer; border: 2px solid ${idx === 0 ? 'var(--sunset-orange)' : 'rgba(255,255,255,0.2)'};" onclick="document.getElementById('modalMainHeroImg').src = '${gImg}'; this.parentElement.querySelectorAll('img').forEach(el => el.style.borderColor = 'rgba(255,255,255,0.2)'); this.style.borderColor = 'var(--sunset-orange)';" title="Photo ${idx + 1}">
          `).join('')}
        </div>
      ` : ''}
      <div class="modal-body">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; margin-bottom: 14px; flex-wrap: wrap;">
          <div>
            <span class="section-pill" style="margin-bottom: 6px;">${pkg.duration}</span>
            <h2 style="font-family: var(--font-serif); font-size: 1.6rem; color: #fff; margin-bottom: 4px;">${pkg.title}</h2>
            <div style="color: var(--sky-blue); font-size: 0.85rem; font-weight: 600;">${pkg.route}</div>
          </div>
          <a href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent(waMsg)}" target="_blank" class="btn btn-whatsapp btn-sm">
            <i data-lucide="message-circle" style="width:14px; height:14px;"></i> WhatsApp Quote
          </a>
        </div>

        <p style="color: var(--text-mist); font-size: 0.9rem; line-height: 1.6; margin-bottom: 20px;">${pkg.shortDesc}</p>

        <h4 style="font-family: var(--font-serif); font-size: 1.15rem; color: #fff; margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
          <i data-lucide="calendar" style="color: var(--sunset-orange); width: 16px; height: 16px;"></i> Day-Wise Itinerary
        </h4>

        <div style="margin-bottom: 22px;">
          ${(pkg.itinerary || []).map(item => `
            <div class="itinerary-day-box">
              <h5>${item.day}: ${item.title}</h5>
              <p>${item.desc}</p>
            </div>
          `).join('')}
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
          <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: var(--radius-md); padding: 14px;">
            <h5 style="color: #34d399; font-weight: 700; font-size: 0.85rem; margin-bottom: 8px;">Inclusions</h5>
            <ul style="font-size: 0.8rem; color: var(--text-cloud); display: flex; flex-direction: column; gap: 4px;">
              ${(pkg.inclusions || []).map(inc => `<li>• ${inc}</li>`).join('')}
            </ul>
          </div>
          <div style="background: rgba(244, 63, 94, 0.08); border: 1px solid rgba(244, 63, 94, 0.25); border-radius: var(--radius-md); padding: 14px;">
            <h5 style="color: #fb7185; font-weight: 700; font-size: 0.85rem; margin-bottom: 8px;">Exclusions</h5>
            <ul style="font-size: 0.8rem; color: var(--text-cloud); display: flex; flex-direction: column; gap: 4px;">
              ${(pkg.exclusions || []).map(exc => `<li>• ${exc}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent(waMsg)}" target="_blank" class="btn btn-primary btn-sm">
            <i data-lucide="message-circle" style="width:14px; height:14px;"></i> Request Official Quotation
          </a>
          <button class="btn btn-secondary btn-sm" onclick="window.closeAllModals();">
            Close
          </button>
        </div>
      </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    if (window.lucide) window.lucide.createIcons();
  }

  // 6. DESTINATIONS HORIZONTAL SLIDER / CAROUSEL
  function initDestinationsSlider() {
    const track = document.getElementById("destSliderTrack");
    const prevBtn = document.getElementById("destPrevBtn");
    const nextBtn = document.getElementById("destNextBtn");
    const dotsContainer = document.getElementById("destSliderDots");
    if (!track) return;

    const destinations = window.DataStore ? window.DataStore.getDestinations() : window.DEFAULT_DESTINATIONS;

    track.innerHTML = destinations.map(dest => `
      <div class="dest-slide-card" data-id="${dest.id}">
        <img src="${dest.image}" alt="${dest.name}" class="dest-card-img" loading="lazy">
        <div class="dest-card-overlay"></div>
        <div class="dest-card-content">
          <div class="dest-card-tag">${dest.tagline}</div>
          <h3 class="dest-card-title">${dest.name}</h3>
          <div class="dest-card-meta">${dest.altitude} • ${dest.distance}</div>
          <p class="dest-card-desc">${dest.description}</p>
          <a href="destination-detail.html?id=${dest.id}" class="btn btn-outline-sunset btn-sm" style="display:inline-flex; width: auto; padding: 4px 14px; font-size: 0.76rem;">
            Explore ${dest.name} <i data-lucide="arrow-right" style="width:12px; height:12px;"></i>
          </a>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();

    function updateSliderMetrics() {
      const width = window.innerWidth;
      if (width > 1024) {
        AppState.cardsPerView = 3;
      } else if (width > 768) {
        AppState.cardsPerView = 2;
      } else {
        AppState.cardsPerView = 1;
      }
      AppState.destMaxIndex = Math.max(0, destinations.length - AppState.cardsPerView);
      renderDots();
      moveSlider();
    }

    function renderDots() {
      if (!dotsContainer) return;
      const totalSteps = AppState.destMaxIndex + 1;
      dotsContainer.innerHTML = Array.from({ length: totalSteps }).map((_, idx) => `
        <div class="dest-dot ${idx === AppState.destSlideIndex ? 'active' : ''}" data-idx="${idx}"></div>
      `).join('');

      dotsContainer.querySelectorAll(".dest-dot").forEach(d => {
        d.addEventListener("click", (e) => {
          AppState.destSlideIndex = parseInt(e.currentTarget.getAttribute("data-idx"), 10);
          moveSlider();
        });
      });
    }

    function moveSlider() {
      const card = track.querySelector(".dest-slide-card");
      if (!card) return;
      const cardWidth = card.offsetWidth;
      const gap = 20; // 20px gap
      const offset = AppState.destSlideIndex * (cardWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;

      if (dotsContainer) {
        dotsContainer.querySelectorAll(".dest-dot").forEach((d, idx) => {
          d.classList.toggle("active", idx === AppState.destSlideIndex);
        });
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        AppState.destSlideIndex = Math.max(0, AppState.destSlideIndex - 1);
        moveSlider();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        AppState.destSlideIndex = Math.min(AppState.destMaxIndex, AppState.destSlideIndex + 1);
        moveSlider();
      });
    }

    // Touch Swipe for Slider
    let startX = 0;
    track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      if (endX < startX - 40) {
        AppState.destSlideIndex = Math.min(AppState.destMaxIndex, AppState.destSlideIndex + 1);
        moveSlider();
      } else if (endX > startX + 40) {
        AppState.destSlideIndex = Math.max(0, AppState.destSlideIndex - 1);
        moveSlider();
      }
    }, { passive: true });

    window.addEventListener("resize", updateSliderMetrics);
    updateSliderMetrics();
  }

  // 7. WHY CHOOSE AERVANTA (6 COMPACT CARDS)
  function renderWhyUs() {
    const grid = document.getElementById("whyUsGrid");
    if (!grid) return;
    const list = window.DEFAULT_WHY_US || [];

    grid.innerHTML = list.map(item => `
      <div class="why-card">
        <div class="why-icon-wrap">
          <i data-lucide="${item.icon}"></i>
        </div>
        <h4 class="why-title">${item.title}</h4>
        <p class="why-desc">${item.desc}</p>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  // 8. TESTIMONIALS SLIDER (COMPACT)
  function initTestimonials() {
    const container = document.getElementById("testimonialCompactContainer");
    if (!container) return;
    const list = window.DataStore ? window.DataStore.getTestimonials() : window.DEFAULT_TESTIMONIALS;
    if (!list.length) return;

    AppState.testimonialsList = list;

    function renderCurrentTestimonial() {
      const item = list[AppState.testimonialIndex];
      container.innerHTML = `
        <div class="test-compact-card">
          <div class="test-rating">
            ${Array.from({ length: item.rating || 5 }).map(() => `
              <svg viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            `).join('')}
          </div>
          <p class="test-quote">"${item.text}"</p>
          <div class="test-author">${item.name}</div>
          <div class="test-meta">${item.location} • <span style="color:var(--sunset-peach);">${item.trip}</span></div>
        </div>
      `;
    }

    renderCurrentTestimonial();

    const prev = document.getElementById("testCompactPrev");
    const next = document.getElementById("testCompactNext");
    if (prev) {
      prev.addEventListener("click", () => {
        AppState.testimonialIndex = (AppState.testimonialIndex - 1 + list.length) % list.length;
        renderCurrentTestimonial();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        AppState.testimonialIndex = (AppState.testimonialIndex + 1) % list.length;
        renderCurrentTestimonial();
      });
    }
  }

  // GLOBAL MODAL CLOSE
  window.closeAllModals = function() {
    document.querySelectorAll(".custom-modal").forEach(m => m.classList.remove("active"));
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".modal-close-btn").forEach(btn => {
    btn.addEventListener("click", window.closeAllModals);
  });
  document.querySelectorAll(".custom-modal").forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) window.closeAllModals();
    });
  });

  // INITIAL BOOTSTRAP
  populateSiteMetadata();
  initHeroVideo();
  initNavigation();
  renderPackages();
  initDestinationsSlider();
  renderWhyUs();
  initTestimonials();
});
