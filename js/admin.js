/**
 * AERVANTA TRAVELS - Admin Console Controller
 * Full CRUD for Packages, Destinations, Gallery, Testimonials, Enquiries, and Settings.
 */

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  // 1. AUTHENTICATION CONTROLLER
  const loginOverlay = document.getElementById("loginOverlay");
  const loginForm = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");

  const isAuthenticated = sessionStorage.getItem("aervanta_admin_logged_in") === "true";
  if (isAuthenticated && loginOverlay) {
    loginOverlay.style.display = "none";
  }

  if (loginForm) {
    const adminUserInput = document.getElementById("adminUser");
    const adminPassInput = document.getElementById("adminPass");
    const togglePassBtn = document.getElementById("togglePassBtn");
    const eyeShowIcon = document.getElementById("eyeShowIcon");
    const eyeHideIcon = document.getElementById("eyeHideIcon");
    const loginError = document.getElementById("loginError");

    if (togglePassBtn && adminPassInput) {
      togglePassBtn.addEventListener("click", () => {
        const isHidden = adminPassInput.type === "password";
        adminPassInput.type = isHidden ? "text" : "password";
        if (eyeShowIcon) eyeShowIcon.style.display = isHidden ? "none" : "flex";
        if (eyeHideIcon) eyeHideIcon.style.display = isHidden ? "flex" : "none";
        togglePassBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
      });
    }

    const clearLoginError = () => {
      if (loginError) {
        loginError.style.display = "none";
        loginError.textContent = "";
      }
    };

    if (adminUserInput) adminUserInput.addEventListener("input", clearLoginError);
    if (adminPassInput) adminPassInput.addEventListener("input", clearLoginError);

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = adminUserInput ? adminUserInput.value.trim() : "";
      const pass = adminPassInput ? adminPassInput.value.trim() : "";

      if ((user === "admin" || user === "aervanta") && pass === "Mohd@121#") {
        clearLoginError();
        sessionStorage.setItem("aervanta_admin_logged_in", "true");
        loginOverlay.style.display = "none";
        showToast("Welcome to Aervanta Travels Admin Console", "success");
        initDashboard();
      } else {
        const errorMsg = "Wrong username or password. Please try again.";
        if (loginError) {
          loginError.textContent = errorMsg;
          loginError.style.display = "block";
        }
        showToast(errorMsg, "error");
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("aervanta_admin_logged_in");
      location.reload();
    });
  }

  // 2. TAB SWITCHING
  const tabNavItems = document.querySelectorAll(".admin-nav-item[data-tab]");
  const tabPanes = document.querySelectorAll(".admin-tab-pane");

  tabNavItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetTab = item.getAttribute("data-tab");

      tabNavItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");

      tabPanes.forEach(p => {
        p.style.display = p.id === `tab-${targetTab}` ? "block" : "none";
      });

      // Refresh corresponding tab data
      if (targetTab === "dashboard") initDashboard();
      if (targetTab === "enquiries") renderEnquiriesTable();
      if (targetTab === "packages") renderPackagesTable();
      if (targetTab === "destinations") renderDestinationsTable();
      if (targetTab === "gallery") renderGalleryGrid();
      if (targetTab === "testimonials") renderTestimonialsTable();
      if (targetTab === "settings") loadSettingsForm();

      if (window.lucide) window.lucide.createIcons();
    });
  });

  // 3. DASHBOARD TAB
  function initDashboard() {
    const pkgs = window.DataStore ? window.DataStore.getPackages() : [];
    const dests = window.DataStore ? window.DataStore.getDestinations() : [];
    const gallery = window.DataStore ? window.DataStore.getGallery() : [];
    const enquiries = window.DataStore ? window.DataStore.getEnquiries() : [];

    const statEnquiries = document.getElementById("statEnquiries");
    const statPackages = document.getElementById("statPackages");
    const statDestinations = document.getElementById("statDestinations");
    const statGallery = document.getElementById("statGallery");
    const navBadge = document.getElementById("navEnquiryBadge");

    if (statEnquiries) statEnquiries.textContent = enquiries.length;
    if (statPackages) statPackages.textContent = pkgs.length;
    if (statDestinations) statDestinations.textContent = dests.length;
    if (statGallery) statGallery.textContent = gallery.length;
    if (navBadge) navBadge.textContent = enquiries.filter(e => e.status === "New").length || enquiries.length;

    // Render snapshot
    const snapTable = document.getElementById("dashboardRecentEnquiries");
    if (snapTable) {
      const tbody = snapTable.querySelector("tbody");
      const recent = enquiries.slice(0, 5);
      if (!recent.length) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-muted); padding: 24px;">No enquiries received yet. Test by submitting the contact form on the live site!</td></tr>`;
      } else {
        tbody.innerHTML = recent.map(e => `
          <tr>
            <td><strong>${e.fullName}</strong></td>
            <td>${e.phone}</td>
            <td>${e.travelDate || "Flexible"}</td>
            <td>${e.destination || "Entire Kashmir"}</td>
            <td><span class="badge-status badge-status-${(e.status || 'New').toLowerCase()}">${e.status || 'New'}</span></td>
            <td>
              <a href="https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${e.fullName}, greetings from Aervanta Travels! Regarding your Kashmir holiday enquiry...`)}" target="_blank" class="btn btn-whatsapp btn-sm">
                <i data-lucide="message-circle" style="width:13px; height:13px;"></i> WhatsApp
              </a>
            </td>
          </tr>
        `).join('');
      }
    }
    if (window.lucide) window.lucide.createIcons();
  }

  // 4. ENQUIRIES TAB
  function renderEnquiriesTable() {
    const table = document.getElementById("enquiriesTable");
    if (!table) return;
    const tbody = table.querySelector("tbody");
    const enquiries = window.DataStore ? window.DataStore.getEnquiries() : [];

    if (!enquiries.length) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color: var(--text-muted); padding: 30px;">No customer enquiries yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = enquiries.map(e => `
      <tr>
        <td>
          <strong style="color:var(--sunset-peach);">${e.id || 'ENQ'}</strong><br>
          <small style="color:var(--text-muted);">${new Date(e.submittedAt || Date.now()).toLocaleDateString()}</small>
        </td>
        <td><strong>${e.fullName}</strong></td>
        <td>
          <a href="tel:${e.phone}" style="color:var(--text-white); font-weight:600;">${e.phone}</a>
        </td>
        <td>${e.travelDate || "Flexible"}</td>
        <td>${e.travellers || "2 Adults"}</td>
        <td>
          <div style="font-size:0.85rem;"><strong>${e.destination || "Kashmir"}</strong></div>
          <div style="font-size:0.75rem; color:var(--text-muted);">${e.package || ""}</div>
          ${e.message ? `<div style="font-size:0.78rem; color:var(--text-mist); font-style:italic; margin-top:4px;">"${e.message}"</div>` : ''}
        </td>
        <td>
          <select class="form-control" style="padding: 4px 8px; font-size: 0.8rem;" onchange="window.handleEnquiryStatusChange('${e.id}', this.value)">
            <option value="New" ${e.status === 'New' ? 'selected' : ''}>New</option>
            <option value="Quoted" ${e.status === 'Quoted' ? 'selected' : ''}>Quoted</option>
            <option value="Closed" ${e.status === 'Closed' ? 'selected' : ''}>Booked / Closed</option>
          </select>
        </td>
        <td>
          <div class="action-btn-group">
            <a href="https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${e.fullName}, greetings from Zahid Maqbool & Sajad Ahmad Reshi at Aervanta Travels! We received your enquiry for ${e.destination || 'Kashmir'}. How can we assist you?`)}" target="_blank" class="btn-icon" title="Reply via WhatsApp" style="background: rgba(37, 211, 102, 0.2); color: #34d399;">
              <i data-lucide="message-circle" style="width:16px; height:16px;"></i>
            </a>
            <button class="btn-icon btn-icon-danger" title="Delete Enquiry" onclick="window.handleDeleteEnquiry('${e.id}')">
              <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  window.handleEnquiryStatusChange = (id, newStatus) => {
    if (window.DataStore) {
      window.DataStore.updateEnquiryStatus(id, newStatus);
      showToast(`Enquiry ${id} updated to ${newStatus}`, "info");
    }
  };

  window.handleDeleteEnquiry = (id) => {
    if (confirm(`Are you sure you want to delete enquiry ${id}?`)) {
      if (window.DataStore) {
        window.DataStore.deleteEnquiry(id);
        renderEnquiriesTable();
        initDashboard();
        showToast("Enquiry deleted.", "info");
      }
    }
  };

  // Export Enquiries as CSV
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      const enquiries = window.DataStore ? window.DataStore.getEnquiries() : [];
      if (!enquiries.length) {
        showToast("No enquiries to export.", "error");
        return;
      }

      let csv = "ID,Date,Guest Name,Phone,Travel Date,Travellers,Destination,Package,Status,Message\n";
      enquiries.forEach(e => {
        csv += `"${e.id}","${e.submittedAt || ''}","${e.fullName}","${e.phone}","${e.travelDate || ''}","${e.travellers || ''}","${e.destination || ''}","${e.package || ''}","${e.status || 'New'}","${(e.message || '').replace(/"/g, '""')}"\n`;
      });

      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Aervanta_Travels_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("CSV file exported successfully", "success");
    });
  }

  // 5. PACKAGES TAB
  function renderPackagesTable() {
    const table = document.getElementById("packagesTable");
    if (!table) return;
    const tbody = table.querySelector("tbody");
    const pkgs = window.DataStore ? window.DataStore.getPackages() : [];

    tbody.innerHTML = pkgs.map(p => `
      <tr>
        <td style="width: 80px;">
          <img src="${p.image}" alt="${p.title}" style="width: 70px; height: 50px; object-fit: cover; border-radius: 8px;">
        </td>
        <td>
          <strong>${p.title}</strong><br>
          <small style="color:var(--sunset-peach);">${p.badge || ''}</small>
        </td>
        <td>${p.duration}</td>
        <td style="color:var(--sky-blue); font-size:0.85rem;">${p.route}</td>
        <td><span class="badge-status badge-status-quoted">${p.category}</span></td>
        <td>
          <div class="action-btn-group">
            <button class="btn-icon" title="Edit Package" onclick="window.handleEditPackage('${p.id}')">
              <i data-lucide="edit" style="width:16px; height:16px;"></i>
            </button>
            <button class="btn-icon btn-icon-danger" title="Delete Package" onclick="window.handleDeletePackage('${p.id}')">
              <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  // Add / Edit Package Modal
  window.handleEditPackage = (pkgId) => {
    const pkgs = window.DataStore ? window.DataStore.getPackages() : [];
    const p = pkgs.find(item => item.id === pkgId);
    if (!p) return;
    openPackageFormModal(p);
  };

  const addPackageBtn = document.getElementById("addPackageBtn");
  if (addPackageBtn) {
    addPackageBtn.addEventListener("click", () => {
      openPackageFormModal(null);
    });
  }

  function openPackageFormModal(existingPkg) {
    const modal = document.getElementById("adminCrudModal");
    const content = document.getElementById("adminCrudModalContent");
    const isEdit = !!existingPkg;

    content.innerHTML = `
      <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: #fff; margin-bottom: 20px;">
        ${isEdit ? 'Edit Tour Package' : 'Create New Kashmir Tour Package'}
      </h3>
      <form id="packageCrudForm" style="display: flex; flex-direction: column; gap: 16px;">
        <input type="hidden" id="crudPkgId" value="${isEdit ? existingPkg.id : 'pkg-' + Date.now()}">

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Package Title</label>
            <input type="text" id="crudPkgTitle" class="form-control" value="${isEdit ? existingPkg.title : ''}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Duration</label>
            <input type="text" id="crudPkgDuration" class="form-control" placeholder="e.g. 4 Nights / 5 Days" value="${isEdit ? existingPkg.duration : ''}" required>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Route Summary</label>
            <input type="text" id="crudPkgRoute" class="form-control" placeholder="e.g. Srinagar • Gulmarg • Pahalgam" value="${isEdit ? existingPkg.route : ''}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="crudPkgCategory" class="form-control">
              <option value="Popular" ${isEdit && existingPkg.category === 'Popular' ? 'selected' : ''}>Popular</option>
              <option value="Honeymoon" ${isEdit && existingPkg.category === 'Honeymoon' ? 'selected' : ''}>Honeymoon</option>
              <option value="Family" ${isEdit && existingPkg.category === 'Family' ? 'selected' : ''}>Family</option>
              <option value="Adventure" ${isEdit && existingPkg.category === 'Adventure' ? 'selected' : ''}>Adventure</option>
              <option value="Luxury" ${isEdit && existingPkg.category === 'Luxury' ? 'selected' : ''}>Luxury</option>
              <option value="Budget" ${isEdit && existingPkg.category === 'Budget' ? 'selected' : ''}>Budget</option>
              <option value="Grand" ${isEdit && existingPkg.category === 'Grand' ? 'selected' : ''}>Grand</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Banner Image URL / Path</label>
          <input type="text" id="crudPkgImage" class="form-control" value="${isEdit ? existingPkg.image : 'images/packages/kashmir-highlights/1.jpg'}" required>
        </div>

        <div class="form-group">
          <label class="form-label">Short Description</label>
          <textarea id="crudPkgDesc" class="form-control" rows="3" required>${isEdit ? existingPkg.shortDesc : ''}</textarea>
        </div>

        <div style="display: flex; gap: 12px; margin-top: 10px;">
          <button type="submit" class="btn btn-primary" style="flex:1;">
            <i data-lucide="check"></i> Save Package
          </button>
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('adminCrudModal').classList.remove('active');">
            Cancel
          </button>
        </div>
      </form>
    `;

    modal.classList.add("active");
    if (window.lucide) window.lucide.createIcons();

    document.getElementById("packageCrudForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("crudPkgId").value;
      const title = document.getElementById("crudPkgTitle").value;
      const duration = document.getElementById("crudPkgDuration").value;
      const route = document.getElementById("crudPkgRoute").value;
      const category = document.getElementById("crudPkgCategory").value;
      const image = document.getElementById("crudPkgImage").value;
      const shortDesc = document.getElementById("crudPkgDesc").value;

      let pkgs = window.DataStore ? window.DataStore.getPackages() : [];
      if (isEdit) {
        const target = pkgs.find(p => p.id === id);
        if (target) {
          target.title = title;
          target.duration = duration;
          target.route = route;
          target.category = category;
          target.image = image;
          target.shortDesc = shortDesc;
        }
      } else {
        pkgs.unshift({
          id,
          title,
          duration,
          route,
          category,
          badge: "Special Offer",
          image,
          shortDesc,
          features: ["Dedicated Heated Private Cab", "Hotel & Houseboat Stays", "24/7 Ground Assistance"],
          itinerary: [{ day: "Day 1", title: "Arrival & Sightseeing", desc: "Welcome to Kashmir." }],
          inclusions: ["Transfers & sightseeing", "Breakfast & dinner"],
          exclusions: ["Airfare"]
        });
      }

      window.DataStore.setPackages(pkgs);
      modal.classList.remove("active");
      renderPackagesTable();
      initDashboard();
      showToast(`Package "${title}" saved successfully.`, "success");
    });
  }

  window.handleDeletePackage = (pkgId) => {
    if (confirm("Delete this tour package from the website?")) {
      let pkgs = window.DataStore ? window.DataStore.getPackages() : [];
      pkgs = pkgs.filter(p => p.id !== pkgId);
      window.DataStore.setPackages(pkgs);
      renderPackagesTable();
      initDashboard();
      showToast("Package deleted.", "info");
    }
  };

  // 6. DESTINATIONS TAB
  function renderDestinationsTable() {
    const table = document.getElementById("destinationsTable");
    if (!table) return;
    const tbody = table.querySelector("tbody");
    const dests = window.DataStore ? window.DataStore.getDestinations() : [];

    tbody.innerHTML = dests.map(d => `
      <tr>
        <td style="width: 80px;">
          <img src="${d.image}" alt="${d.name}" style="width: 70px; height: 50px; object-fit: cover; border-radius: 8px;">
        </td>
        <td><strong>${d.name}</strong></td>
        <td style="color:var(--sunset-peach);">${d.tagline}</td>
        <td>${d.altitude}</td>
        <td>${d.distance}</td>
        <td>
          <div class="action-btn-group">
            <button class="btn-icon" title="Edit Destination" onclick="window.handleEditDestination('${d.id}')">
              <i data-lucide="edit" style="width:16px; height:16px;"></i>
            </button>
            <button class="btn-icon btn-icon-danger" title="Delete Destination" onclick="window.handleDeleteDestination('${d.id}')">
              <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  window.handleEditDestination = (destId) => {
    const dests = window.DataStore ? window.DataStore.getDestinations() : [];
    const d = dests.find(item => item.id === destId);
    if (!d) return;

    const modal = document.getElementById("adminCrudModal");
    const content = document.getElementById("adminCrudModalContent");

    content.innerHTML = `
      <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: #fff; margin-bottom: 20px;">
        Edit Destination: ${d.name}
      </h3>
      <form id="destCrudForm" style="display: flex; flex-direction: column; gap: 16px;">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Destination Name</label>
            <input type="text" id="crudDestName" class="form-control" value="${d.name}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Tagline</label>
            <input type="text" id="crudDestTagline" class="form-control" value="${d.tagline}" required>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Altitude</label>
            <input type="text" id="crudDestAltitude" class="form-control" value="${d.altitude}">
          </div>
          <div class="form-group">
            <label class="form-label">Distance</label>
            <input type="text" id="crudDestDistance" class="form-control" value="${d.distance}">
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Image URL / Local Path</label>
          <input type="text" id="crudDestImage" class="form-control" value="${d.image}" required>
        </div>

        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea id="crudDestDesc" class="form-control" rows="4" required>${d.description}</textarea>
        </div>

        <div style="display: flex; gap: 12px;">
          <button type="submit" class="btn btn-primary" style="flex:1;">Save Destination</button>
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('adminCrudModal').classList.remove('active');">Cancel</button>
        </div>
      </form>
    `;

    modal.classList.add("active");
    if (window.lucide) window.lucide.createIcons();

    document.getElementById("destCrudForm").addEventListener("submit", (e) => {
      e.preventDefault();
      d.name = document.getElementById("crudDestName").value;
      d.tagline = document.getElementById("crudDestTagline").value;
      d.altitude = document.getElementById("crudDestAltitude").value;
      d.distance = document.getElementById("crudDestDistance").value;
      d.image = document.getElementById("crudDestImage").value;
      d.description = document.getElementById("crudDestDesc").value;

      window.DataStore.setDestinations(dests);
      modal.classList.remove("active");
      renderDestinationsTable();
      showToast(`Destination "${d.name}" updated.`, "success");
    });
  };

  window.handleDeleteDestination = (destId) => {
    if (confirm("Delete this destination from the gallery?")) {
      let dests = window.DataStore ? window.DataStore.getDestinations() : [];
      dests = dests.filter(d => d.id !== destId);
      window.DataStore.setDestinations(dests);
      renderDestinationsTable();
      initDashboard();
      showToast("Destination deleted.", "info");
    }
  };

  // 7. GALLERY TAB
  function renderGalleryGrid() {
    const grid = document.getElementById("adminGalleryGrid");
    if (!grid) return;
    const gallery = window.DataStore ? window.DataStore.getGallery() : [];

    grid.innerHTML = gallery.map(g => `
      <div style="background: rgba(18, 31, 58, 0.6); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--radius-md); overflow: hidden; position: relative;">
        <img src="${g.image}" alt="${g.title}" style="width: 100%; height: 160px; object-fit: cover;">
        <div style="padding: 12px 14px;">
          <div style="font-size: 0.74rem; color: var(--sunset-peach); text-transform: uppercase;">${g.category}</div>
          <div style="font-weight: 700; color: #fff; font-size: 0.92rem; margin-bottom: 8px;">${g.title}</div>
          <button class="btn btn-secondary btn-sm" style="width: 100%; font-size: 0.78rem;" onclick="window.handleDeletePhoto(${g.id})">
            <i data-lucide="trash-2" style="width:13px; height:13px;"></i> Remove Photo
          </button>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  const addGalleryBtn = document.getElementById("addGalleryBtn");
  if (addGalleryBtn) {
    addGalleryBtn.addEventListener("click", () => {
      const modal = document.getElementById("adminCrudModal");
      const content = document.getElementById("adminCrudModalContent");

      content.innerHTML = `
        <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: #fff; margin-bottom: 20px;">
          Add Photo to Gallery
        </h3>
        <form id="galleryAddForm" style="display: flex; flex-direction: column; gap: 16px;">
          <div class="form-group">
            <label class="form-label">Photo Title</label>
            <input type="text" id="newPhotoTitle" class="form-control" placeholder="e.g. Shikara at sunset" required>
          </div>
          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="newPhotoCategory" class="form-control">
              <option value="dal-lake">Dal Lake & Houseboats</option>
              <option value="gulmarg">Gulmarg Snow</option>
              <option value="pahalgam">Pahalgam Valleys</option>
              <option value="sonamarg">Sonamarg Glaciers</option>
              <option value="sunsets">Kashmir Sunsets</option>
              <option value="scenic">Scenic Roads</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Image URL / Path</label>
            <input type="text" id="newPhotoUrl" class="form-control" placeholder="https://..." required>
          </div>
          <div class="form-group">
            <label class="form-label">Caption</label>
            <input type="text" id="newPhotoCaption" class="form-control" placeholder="Short description for lightbox...">
          </div>
          <div style="display: flex; gap: 12px;">
            <button type="submit" class="btn btn-primary" style="flex:1;">Add Photo</button>
            <button type="button" class="btn btn-secondary" onclick="document.getElementById('adminCrudModal').classList.remove('active');">Cancel</button>
          </div>
        </form>
      `;

      modal.classList.add("active");
      if (window.lucide) window.lucide.createIcons();

      document.getElementById("galleryAddForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const gallery = window.DataStore ? window.DataStore.getGallery() : [];
        gallery.unshift({
          id: Date.now(),
          title: document.getElementById("newPhotoTitle").value,
          category: document.getElementById("newPhotoCategory").value,
          image: document.getElementById("newPhotoUrl").value,
          caption: document.getElementById("newPhotoCaption").value
        });
        window.DataStore.setGallery(gallery);
        modal.classList.remove("active");
        renderGalleryGrid();
        initDashboard();
        showToast("Photo added to gallery.", "success");
      });
    });
  }

  window.handleDeletePhoto = (id) => {
    if (confirm("Remove this photo from the gallery?")) {
      let gallery = window.DataStore ? window.DataStore.getGallery() : [];
      gallery = gallery.filter(g => g.id !== id);
      window.DataStore.setGallery(gallery);
      renderGalleryGrid();
      initDashboard();
      showToast("Photo removed.", "info");
    }
  };

  // 8. TESTIMONIALS TAB
  function renderTestimonialsTable() {
    const table = document.getElementById("testimonialsTable");
    if (!table) return;
    const tbody = table.querySelector("tbody");
    const list = window.DataStore ? window.DataStore.getTestimonials() : [];

    tbody.innerHTML = list.map(t => `
      <tr>
        <td><strong>${t.name}</strong></td>
        <td>${t.location}</td>
        <td style="color:var(--sky-blue);">${t.trip}</td>
        <td style="color:var(--sunset-gold);">★ ${t.rating || 5}/5</td>
        <td style="font-size:0.85rem; max-width:280px; color:var(--text-mist); font-style:italic;">"${t.text.slice(0, 70)}..."</td>
        <td>
          <button class="btn-icon btn-icon-danger" onclick="window.handleDeleteTestimonial(${t.id})">
            <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
          </button>
        </td>
      </tr>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  window.handleDeleteTestimonial = (id) => {
    if (confirm("Delete this testimonial?")) {
      let list = window.DataStore ? window.DataStore.getTestimonials() : [];
      list = list.filter(t => t.id !== id);
      window.DataStore.setTestimonials(list);
      renderTestimonialsTable();
      showToast("Testimonial removed.", "info");
    }
  };

  const addTestimonialBtn = document.getElementById("addTestimonialBtn");
  if (addTestimonialBtn) {
    addTestimonialBtn.addEventListener("click", () => {
      const modal = document.getElementById("adminCrudModal");
      const content = document.getElementById("adminCrudModalContent");

      content.innerHTML = `
        <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: #fff; margin-bottom: 20px;">
          Add Traveler Testimonial
        </h3>
        <form id="testAddForm" style="display: flex; flex-direction: column; gap: 16px;">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Traveler Name</label>
              <input type="text" id="newTestName" class="form-control" required>
            </div>
            <div class="form-group">
              <label class="form-label">City / Country</label>
              <input type="text" id="newTestLocation" class="form-control" placeholder="e.g. Bangalore, India" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Tour Package Taken</label>
              <input type="text" id="newTestTrip" class="form-control" placeholder="e.g. Kashmir Honeymoon Special" required>
            </div>
            <div class="form-group">
              <label class="form-label">Star Rating (1-5)</label>
              <select id="newTestRating" class="form-control">
                <option value="5">5 Stars (Excellent)</option>
                <option value="4">4 Stars (Very Good)</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Feedback / Review</label>
            <textarea id="newTestText" class="form-control" rows="4" required></textarea>
          </div>
          <div style="display: flex; gap: 12px;">
            <button type="submit" class="btn btn-primary" style="flex:1;">Add Testimonial</button>
            <button type="button" class="btn btn-secondary" onclick="document.getElementById('adminCrudModal').classList.remove('active');">Cancel</button>
          </div>
        </form>
      `;

      modal.classList.add("active");
      if (window.lucide) window.lucide.createIcons();

      document.getElementById("testAddForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const list = window.DataStore ? window.DataStore.getTestimonials() : [];
        list.unshift({
          id: Date.now(),
          name: document.getElementById("newTestName").value,
          location: document.getElementById("newTestLocation").value,
          trip: document.getElementById("newTestTrip").value,
          rating: parseInt(document.getElementById("newTestRating").value, 10),
          text: document.getElementById("newTestText").value
        });
        window.DataStore.setTestimonials(list);
        modal.classList.remove("active");
        renderTestimonialsTable();
        showToast("Testimonial added.", "success");
      });
    });
  }

  // 9. SETTINGS TAB
  function loadSettingsForm() {
    const config = window.DataStore ? window.DataStore.getSiteConfig() : window.DEFAULT_SITE_CONFIG;

    document.getElementById("setBrandName").value = config.brandName || "";
    document.getElementById("setTagline").value = config.tagline || "";
    if (document.getElementById("setFounder")) {
      document.getElementById("setFounder").value = config.founder || "Zahid Maqbool";
    }
    if (document.getElementById("setCoFounder")) {
      document.getElementById("setCoFounder").value = config.coFounder || "Sajad Ahmad Reshi";
    }
    document.getElementById("setOwner").value = config.owner || "Zahid Maqbool & Sajad Ahmad Reshi";
    document.getElementById("setContactPerson").value = config.contactPerson || "";
    document.getElementById("setPhone").value = config.phone || "";
    document.getElementById("setWhatsapp").value = config.whatsapp || "";
    document.getElementById("setEmail").value = config.email || "";
    document.getElementById("setOfficeAddress").value = config.officeAddress || "";
    document.getElementById("setAboutSummary").value = config.aboutSummary || "";
    document.getElementById("setAboutStory").value = config.aboutStory || "";
  }

  const settingsForm = document.getElementById("settingsForm");
  if (settingsForm) {
    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const current = window.DataStore ? window.DataStore.getSiteConfig() : window.DEFAULT_SITE_CONFIG;

      const founderVal = document.getElementById("setFounder") ? document.getElementById("setFounder").value.trim() : (current.founder || "Zahid Maqbool");
      const coFounderVal = document.getElementById("setCoFounder") ? document.getElementById("setCoFounder").value.trim() : (current.coFounder || "Sajad Ahmad Reshi");

      const updated = {
        ...current,
        brandName: document.getElementById("setBrandName").value.trim(),
        tagline: document.getElementById("setTagline").value.trim(),
        founder: founderVal,
        coFounder: coFounderVal,
        owner: document.getElementById("setOwner").value.trim() || `${founderVal} & ${coFounderVal}`,
        contactPerson: document.getElementById("setContactPerson").value.trim(),
        phone: document.getElementById("setPhone").value.trim(),
        phoneFormatted: "+91 " + document.getElementById("setPhone").value.trim(),
        whatsapp: document.getElementById("setWhatsapp").value.trim(),
        email: document.getElementById("setEmail").value.trim(),
        officeAddress: document.getElementById("setOfficeAddress").value.trim(),
        aboutSummary: document.getElementById("setAboutSummary").value.trim(),
        aboutStory: document.getElementById("setAboutStory").value.trim()
      };

      if (window.DataStore) {
        window.DataStore.setSiteConfig(updated);
        showToast("Business profile updated! Changes are live on website.", "success");
      }
    });
  }

  // Backup JSON Download
  const backupBtn = document.getElementById("backupDataBtn");
  if (backupBtn) {
    backupBtn.addEventListener("click", () => {
      const dump = {
        config: window.DataStore.getSiteConfig(),
        packages: window.DataStore.getPackages(),
        destinations: window.DataStore.getDestinations(),
        gallery: window.DataStore.getGallery(),
        testimonials: window.DataStore.getTestimonials(),
        enquiries: window.DataStore.getEnquiries(),
        exportedAt: new Date().toISOString()
      };

      const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Aervanta_Travels_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Website database downloaded as JSON.", "success");
    });
  }

  // Reset to Factory Defaults
  const resetBtn = document.getElementById("resetDefaultsBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (confirm("Restore original curated packages, destinations, gallery, and settings? This will reset custom edits.")) {
        if (window.DataStore) {
          window.DataStore.resetAllToDefaults();
          showToast("Factory defaults restored.", "info");
          setTimeout(() => location.reload(), 800);
        }
      }
    });
  }

  // Close modal helper
  const closeCrudBtn = document.getElementById("closeCrudModalBtn");
  if (closeCrudBtn) {
    closeCrudBtn.addEventListener("click", () => {
      document.getElementById("adminCrudModal").classList.remove("active");
    });
  }

  // Toast Helper
  function showToast(message, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const iconMap = {
      success: { name: "check-circle", color: "#10b981" },
      error: { name: "alert-circle", color: "#ef4444" },
      info: { name: "info", color: "#ff6b35" }
    };
    const icon = iconMap[type] || iconMap.info;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i data-lucide="${icon.name}" style="width:20px; height:20px; color: ${icon.color};"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      toast.style.transition = "opacity 0.4s, transform 0.4s";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(15px)";
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  }

  // Initial tab trigger
  initDashboard();
});
