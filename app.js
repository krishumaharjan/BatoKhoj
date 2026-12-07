// BatoKhoj - Interactive Nepal Discovery, Favourites & Trip Planner

const STORAGE_KEYS = {
  favourites: "batokhoj_favourites_v1",
  trip: "batokhoj_trip_v1"
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function defaultTrip() {
  return {
    title: "My Nepal Discovery Trip",
    startDate: "",
    days: 5,
    travellers: 2,
    styleMultiplier: 1,
    stops: [
      { uid: "stop-init-1", placeId: "sailung", day: 1, note: "Catch sunrise over the 100 hills from Kalapani." },
      { uid: "stop-init-2", placeId: "bandipur", day: 3, note: "Evening walk through the car-free Newari bazaar." }
    ],
    packing: PACKING_DEFAULTS.map((label, idx) => ({
      id: `pack-${idx}`,
      label,
      checked: false
    }))
  };
}

const state = {
  view: "explore",
  search: "",
  category: "All",
  province: "All",
  hiddenOnly: false,
  sort: "featured",
  favourites: loadJson(STORAGE_KEYS.favourites, ["sailung", "rara-lake"]),
  trip: loadJson(STORAGE_KEYS.trip, defaultTrip())
};

// Ensure saved trip has all required properties
if (!Array.isArray(state.trip.stops)) state.trip.stops = [];
if (!Array.isArray(state.trip.packing)) state.trip.packing = defaultTrip().packing;

const el = {
  navBtns: document.querySelectorAll(".nav-btn"),
  views: {
    explore: document.getElementById("view-explore"),
    favourites: document.getElementById("view-favourites"),
    planner: document.getElementById("view-planner")
  },
  favCountBadge: document.getElementById("favCountBadge"),
  tripStopsBadge: document.getElementById("tripStopsBadge"),
  statPlaces: document.getElementById("statPlaces"),
  statHidden: document.getElementById("statHidden"),
  heroSpotlight: document.getElementById("heroSpotlight"),
  surpriseBtn: document.getElementById("surpriseBtn"),
  jumpPlannerBtn: document.getElementById("jumpPlannerBtn"),
  searchInput: document.getElementById("searchInput"),
  hiddenOnlyToggle: document.getElementById("hiddenOnlyToggle"),
  sortSelect: document.getElementById("sortSelect"),
  categoryChips: document.getElementById("categoryChips"),
  provinceChips: document.getElementById("provinceChips"),
  resultsSummary: document.getElementById("resultsSummary"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  placesGrid: document.getElementById("placesGrid"),
  favouritesGrid: document.getElementById("favouritesGrid"),
  clearFavsBtn: document.getElementById("clearFavsBtn"),
  tripMetaForm: document.getElementById("tripMetaForm"),
  tripTitleInput: document.getElementById("tripTitleInput"),
  tripStartInput: document.getElementById("tripStartInput"),
  tripDaysInput: document.getElementById("tripDaysInput"),
  tripTravellersInput: document.getElementById("tripTravellersInput"),
  tripStyleSelect: document.getElementById("tripStyleSelect"),
  quickAddPlaceSelect: document.getElementById("quickAddPlaceSelect"),
  quickAddDaySelect: document.getElementById("quickAddDaySelect"),
  quickAddStopBtn: document.getElementById("quickAddStopBtn"),
  itineraryList: document.getElementById("itineraryList"),
  summaryStops: document.getElementById("summaryStops"),
  summaryProvinces: document.getElementById("summaryProvinces"),
  summaryDays: document.getElementById("summaryDays"),
  summaryBudget: document.getElementById("summaryBudget"),
  packingProgress: document.getElementById("packingProgress"),
  packingList: document.getElementById("packingList"),
  packingForm: document.getElementById("packingForm"),
  newPackingInput: document.getElementById("newPackingInput"),
  copyPlanBtn: document.getElementById("copyPlanBtn"),
  printPlanBtn: document.getElementById("printPlanBtn"),
  placeModal: document.getElementById("placeModal"),
  modalBody: document.getElementById("modalBody"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  toast: document.getElementById("toast")
};

let toastTimer = null;

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2400);
}

function getPlace(id) {
  return PLACES.find((p) => p.id === id);
}

function isFavourite(id) {
  return state.favourites.includes(id);
}

function buildPlaceArt(place) {
  const [c1, c2, c3] = place.theme;
  let motifLayer = "";
  if (place.motif === "lake") {
    motifLayer = `
      <path d="M0 108 L75 56 L145 96 L230 42 L320 92 L400 62 L400 130 L0 130 Z" fill="${c2}" opacity="0.55"/>
      <rect x="0" y="114" width="400" height="56" fill="${c3}" opacity="0.32"/>
      <path d="M25 136 Q110 126 200 136 T380 136" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.65"/>
    `;
  } else if (place.motif === "heritage") {
    motifLayer = `
      <path d="M0 124 L110 72 L210 105 L315 62 L400 112 L400 170 L0 170 Z" fill="${c2}" opacity="0.35"/>
      <path d="M150 132 L175 95 L225 95 L250 132 Z" fill="#fff7ed" opacity="0.9"/>
      <path d="M168 95 L200 65 L232 95 Z" fill="${c3}"/>
      <rect x="195" y="54" width="10" height="14" fill="#fff7ed"/>
    `;
  } else if (place.motif === "tea") {
    motifLayer = `
      <path d="M0 98 Q130 70 260 102 T400 94 L400 170 L0 170 Z" fill="${c2}" opacity="0.72"/>
      <path d="M0 122 Q120 96 240 126 T400 118 L400 170 L0 170 Z" fill="${c3}" opacity="0.38"/>
    `;
  } else if (place.motif === "canyon") {
    motifLayer = `
      <path d="M0 125 L65 65 L125 112 L195 45 L265 115 L335 58 L400 115 L400 170 L0 170 Z" fill="${c2}" opacity="0.75"/>
      <path d="M155 170 L185 118 L215 118 L245 170 Z" fill="${c3}" opacity="0.45"/>
    `;
  } else {
    motifLayer = `
      <path d="M0 128 Q90 72 185 118 T400 102 L400 170 L0 170 Z" fill="${c2}" opacity="0.68"/>
      <path d="M0 144 Q140 108 265 142 T400 132 L400 170 L0 170 Z" fill="${c3}" opacity="0.38"/>
    `;
  }

  return `
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="grad-${place.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect width="400" height="170" fill="url(#grad-${place.id})" />
      <circle cx="330" cy="40" r="20" fill="${c3}" opacity="0.88" />
      ${motifLayer}
    </svg>
  `;
}

function setView(viewName) {
  state.view = viewName;
  el.navBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  Object.entries(el.views).forEach(([key, section]) => {
    section.classList.toggle("active", key === viewName);
  });

  if (viewName === "favourites") renderFavourites();
  if (viewName === "planner") renderPlanner();
}

function updateCounts() {
  el.favCountBadge.textContent = state.favourites.length;
  el.tripStopsBadge.textContent = state.trip.stops.length;
  el.statPlaces.textContent = PLACES.length;
  el.statHidden.textContent = PLACES.filter((p) => p.hiddenGem).length;
}

function toggleFavourite(placeId) {
  const place = getPlace(placeId);
  if (!place) return;
  if (isFavourite(placeId)) {
    state.favourites = state.favourites.filter((id) => id !== placeId);
    showToast(`Removed ${place.name} from favourites`);
  } else {
    state.favourites = [...state.favourites, placeId];
    showToast(`Saved ${place.name} to favourites`);
  }
  saveJson(STORAGE_KEYS.favourites, state.favourites);
  updateCounts();
  renderExplore();
  if (state.view === "favourites") renderFavourites();
}

function addStopToTrip(placeId, dayNumber = 1) {
  const place = getPlace(placeId);
  if (!place) return;
  const clampedDay = Math.max(1, Math.min(Number(state.trip.days) || 1, Number(dayNumber) || 1));
  state.trip.stops.push({
    uid: `stop-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    placeId,
    day: clampedDay,
    note: ""
  });
  saveJson(STORAGE_KEYS.trip, state.trip);
  updateCounts();
  showToast(`Added ${place.name} to Day ${clampedDay}`);
  if (state.view === "planner") renderPlanner();
}

function createPlaceCard(place) {
  const saved = isFavourite(place.id);
  return `
    <article class="place-card">
      <div class="card-art">
        ${buildPlaceArt(place)}
        <div class="art-badges">
          <span class="pill ${place.hiddenGem ? "pill-gem" : ""}">
            ${place.hiddenGem ? "Hidden Gem" : escapeHtml(place.category)}
          </span>
          <button
            class="fav-icon-btn ${saved ? "saved" : ""}"
            data-action="toggle-fav"
            data-id="${place.id}"
            aria-label="${saved ? "Remove from favourites" : "Save to favourites"}"
            title="${saved ? "Remove from favourites" : "Save to favourites"}"
          >
            ${saved ? "♥" : "♡"}
          </button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-location">${escapeHtml(place.province)} · ${escapeHtml(place.district)}</div>
        <h3>${escapeHtml(place.name)}</h3>
        <div class="nepal-sub">${escapeHtml(place.nepalName)} · ★ ${place.rating.toFixed(1)}</div>
        <p class="card-summary">${escapeHtml(place.summary)}</p>
        <div class="card-facts">
          <span>Elev: <strong>${escapeHtml(place.elevation)}</strong></span>
          <span>Est: <strong>NPR ${place.dailyBudgetNpr.toLocaleString()}/day</strong></span>
        </div>
        <div class="card-actions">
          <button class="btn btn-outline" data-action="view-details" data-id="${place.id}">Details</button>
          <button class="btn btn-primary" data-action="add-trip" data-id="${place.id}">+ Plan Trip</button>
        </div>
      </div>
    </article>
  `;
}

function getFilteredPlaces() {
  const q = state.search.trim().toLowerCase();
  const list = PLACES.filter((p) => {
    if (state.hiddenOnly && !p.hiddenGem) return false;
    if (state.category !== "All" && p.category !== state.category) return false;
    if (state.province !== "All" && p.province !== state.province) return false;
    if (!q) return true;
    const haystack = [
      p.name,
      p.nepalName,
      p.district,
      p.province,
      p.category,
      p.summary,
      ...p.highlights
    ].join(" ").toLowerCase();
    return haystack.includes(q);
  });

  if (state.sort === "rating") return [...list].sort((a, b) => b.rating - a.rating);
  if (state.sort === "budget-asc") return [...list].sort((a, b) => a.dailyBudgetNpr - b.dailyBudgetNpr);
  if (state.sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderFilterChips() {
  const catItems = ["All", ...CATEGORIES];
  el.categoryChips.innerHTML = catItems
    .map((cat) => {
      const count = cat === "All" ? PLACES.length : PLACES.filter((p) => p.category === cat).length;
      return `<button class="chip ${state.category === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
    })
    .join("");

  const provItems = ["All", ...PROVINCES];
  el.provinceChips.innerHTML = provItems
    .map((prov) => {
      const count = prov === "All" ? PLACES.length : PLACES.filter((p) => p.province === prov).length;
      return `<button class="chip ${state.province === prov ? "active" : ""}" data-prov="${escapeHtml(prov)}">${escapeHtml(prov)} (${count})</button>`;
    })
    .join("");
}

function renderExplore() {
  renderFilterChips();
  const filtered = getFilteredPlaces();
  el.resultsSummary.textContent = `Showing ${filtered.length} of ${PLACES.length} Nepal destinations`;

  if (filtered.length === 0) {
    el.placesGrid.innerHTML = `
      <div class="empty-state">
        <h3>No matching destinations found</h3>
        <p>Try clearing your search keyword or switching province/category filters.</p>
        <button class="btn btn-primary" id="inlineResetBtn">Reset All Filters</button>
      </div>
    `;
    document.getElementById("inlineResetBtn")?.addEventListener("click", resetFilters);
    return;
  }

  el.placesGrid.innerHTML = filtered.map(createPlaceCard).join("");
}

function renderFavourites() {
  const favPlaces = state.favourites.map(getPlace).filter(Boolean);
  if (favPlaces.length === 0) {
    el.favouritesGrid.innerHTML = `
      <div class="empty-state">
        <h3>No favourites saved yet</h3>
        <p>Tap the heart icon on any destination in Explore to save it here for quick trip planning.</p>
        <button class="btn btn-primary" id="browseFromFavBtn">Explore Destinations</button>
      </div>
    `;
    document.getElementById("browseFromFavBtn")?.addEventListener("click", () => setView("explore"));
    return;
  }
  el.favouritesGrid.innerHTML = favPlaces.map(createPlaceCard).join("");
}

function renderHeroSpotlight() {
  const hidden = PLACES.filter((p) => p.hiddenGem);
  const pick = hidden[0] || PLACES[0];
  el.heroSpotlight.innerHTML = `
    <span class="spotlight-tag">Featured Hidden Gem · ${escapeHtml(pick.province)}</span>
    <h2>${escapeHtml(pick.name)}</h2>
    <p>${escapeHtml(pick.summary)}</p>
    <div class="spotlight-meta">
      <span>District: ${escapeHtml(pick.district)}</span>
      <span>Best: ${escapeHtml(pick.bestSeason)}</span>
      <span>~NPR ${pick.dailyBudgetNpr.toLocaleString()}/day</span>
    </div>
    <button class="btn btn-primary" id="spotlightOpenBtn">Inspect Destination</button>
  `;
  document.getElementById("spotlightOpenBtn")?.addEventListener("click", () => openModal(pick.id));
}

function openModal(placeId) {
  const place = getPlace(placeId);
  if (!place) return;
  const saved = isFavourite(place.id);

  el.modalBody.innerHTML = `
    <div class="modal-hero">${buildPlaceArt(place)}</div>
    <div class="modal-content">
      <div class="card-location">${escapeHtml(place.province)} Province · ${escapeHtml(place.district)}</div>
      <h2 id="modalTitle">${escapeHtml(place.name)} (${escapeHtml(place.nepalName)})</h2>
      <p>${escapeHtml(place.summary)}</p>

      <div class="modal-specs">
        <div class="spec-box"><span>Category</span><strong>${escapeHtml(place.category)}</strong></div>
        <div class="spec-box"><span>Elevation</span><strong>${escapeHtml(place.elevation)}</strong></div>
        <div class="spec-box"><span>Best Season</span><strong>${escapeHtml(place.bestSeason)}</strong></div>
        <div class="spec-box"><span>Daily Est.</span><strong>NPR ${place.dailyBudgetNpr.toLocaleString()}</strong></div>
      </div>

      <h3>Top Highlights</h3>
      <ul class="modal-list">
        ${place.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <p><strong>Getting There:</strong> ${escapeHtml(place.gettingThere)} (${escapeHtml(place.travelFromKtm)})</p>

      <div class="tip-banner">
        <strong>Local Tip:</strong> ${escapeHtml(place.localTip)}
      </div>

      <div class="modal-footer">
        <button class="btn btn-outline" id="modalFavBtn">
          ${saved ? "♥ Saved in Favourites" : "♡ Save to Favourites"}
        </button>
        <button class="btn btn-primary" id="modalAddTripBtn">+ Add to Trip Planner</button>
      </div>
    </div>
  `;

  el.placeModal.hidden = false;
  document.getElementById("modalFavBtn")?.addEventListener("click", () => {
    toggleFavourite(place.id);
    openModal(place.id);
  });
  document.getElementById("modalAddTripBtn")?.addEventListener("click", () => {
    addStopToTrip(place.id, 1);
    closeModal();
    setView("planner");
  });
}

function closeModal() {
  el.placeModal.hidden = true;
}

function resetFilters() {
  state.search = "";
  state.category = "All";
  state.province = "All";
  state.hiddenOnly = false;
  state.sort = "featured";
  el.searchInput.value = "";
  el.hiddenOnlyToggle.checked = false;
  el.sortSelect.value = "featured";
  renderExplore();
}

// ---------------- TRIP PLANNER ----------------

function renderQuickAddOptions() {
  const options = ['<option value="">+ Choose a destination to add to your trip...</option>']
    .concat(PLACES.map((p) => `<option value="${p.id}">${escapeHtml(p.name)} (${escapeHtml(p.province)})</option>`));
  el.quickAddPlaceSelect.innerHTML = options.join("");

  const totalDays = Math.max(1, Number(state.trip.days) || 1);
  el.quickAddDaySelect.innerHTML = Array.from({ length: totalDays }, (_, i) => {
    const d = i + 1;
    return `<option value="${d}">Day ${d}</option>`;
  }).join("");
}

function renderPackingChecklist() {
  const items = state.trip.packing;
  const done = items.filter((item) => item.checked).length;
  el.packingProgress.textContent = `${done}/${items.length}`;

  el.packingList.innerHTML = items
    .map((item) => `
      <li class="packing-item ${item.checked ? "checked" : ""}">
        <label>
          <input type="checkbox" data-pack-toggle="${escapeHtml(item.id)}" ${item.checked ? "checked" : ""} />
          <span>${escapeHtml(item.label)}</span>
        </label>
        <button class="icon-btn" type="button" data-pack-remove="${escapeHtml(item.id)}" aria-label="Delete item">&times;</button>
      </li>
    `)
    .join("");
}

function updateTripSummary() {
  const totalDays = Math.max(1, Number(state.trip.days) || 1);
  const travellers = Math.max(1, Number(state.trip.travellers) || 1);
  const styleMult = Number(state.trip.styleMultiplier) || 1;
  const stops = state.trip.stops;

  const uniqueProvinces = new Set(
    stops.map((s) => getPlace(s.placeId)?.province).filter(Boolean)
  );
  const avgDailyBase = stops.length > 0
    ? stops.reduce((sum, s) => sum + (getPlace(s.placeId)?.dailyBudgetNpr || 3000), 0) / stops.length
    : 0;
  const estTotal = Math.round(avgDailyBase * totalDays * travellers * styleMult);

  el.summaryStops.textContent = stops.length;
  el.summaryProvinces.textContent = uniqueProvinces.size;
  el.summaryDays.textContent = `${totalDays} ${totalDays === 1 ? "day" : "days"}`;
  el.summaryBudget.textContent = `NPR ${estTotal.toLocaleString()}`;
}

function renderPlanner() {
  if (document.activeElement !== el.tripTitleInput) el.tripTitleInput.value = state.trip.title || "";
  if (document.activeElement !== el.tripStartInput) el.tripStartInput.value = state.trip.startDate || "";
  if (document.activeElement !== el.tripDaysInput) el.tripDaysInput.value = state.trip.days || 1;
  if (document.activeElement !== el.tripTravellersInput) el.tripTravellersInput.value = state.trip.travellers || 1;
  el.tripStyleSelect.value = String(state.trip.styleMultiplier || 1);

  renderQuickAddOptions();
  renderPackingChecklist();

  const totalDays = Math.max(1, Number(state.trip.days) || 1);
  const sortedStops = [...state.trip.stops].sort((a, b) => a.day - b.day);

  if (sortedStops.length === 0) {
    el.itineraryList.innerHTML = `
      <div class="empty-state">
        <h3>Your itinerary is empty</h3>
        <p>Add destinations above or click "+ Plan Trip" on any place card to map out your Nepal route.</p>
      </div>
    `;
  } else {
    el.itineraryList.innerHTML = sortedStops
      .map((stop) => {
        const place = getPlace(stop.placeId);
        if (!place) return "";
        const dayOptions = Array.from({ length: totalDays }, (_, i) => {
          const d = i + 1;
          return `<option value="${d}" ${stop.day === d ? "selected" : ""}>Day ${d}</option>`;
        }).join("");

        return `
          <article class="stop-card">
            <div class="stop-top">
              <div>
                <span class="stop-day-tag">Day ${stop.day}</span>
                <strong>${escapeHtml(place.name)}</strong>
                <div class="muted">${escapeHtml(place.province)} · ${escapeHtml(place.district)} · Est. NPR ${place.dailyBudgetNpr.toLocaleString()}/person/day</div>
              </div>
              <div class="stop-controls">
                <select data-stop-day="${escapeHtml(stop.uid)}" aria-label="Select day for ${escapeHtml(place.name)}">
                  ${dayOptions}
                </select>
                <button class="icon-btn" type="button" data-action="view-details" data-id="${place.id}">Info</button>
                <button class="icon-btn" type="button" data-stop-remove="${escapeHtml(stop.uid)}">Remove</button>
              </div>
            </div>
            <input
              type="text"
              class="stop-note"
              data-stop-note="${escapeHtml(stop.uid)}"
              value="${escapeHtml(stop.note || "")}"
              placeholder="Add personal notes (transport, homestay, sunrise plan)..."
            />
          </article>
        `;
      })
      .join("");
  }

  updateTripSummary();
}

function formatItineraryText() {
  const sortedStops = [...state.trip.stops].sort((a, b) => a.day - b.day);
  const header = `${state.trip.title || "BatoKhoj Trip"} (${state.trip.days} days, ${state.trip.travellers} travellers)`;
  const dateLine = state.trip.startDate ? `Start Date: ${state.trip.startDate}\n` : "";
  const stopsText = sortedStops.length
    ? sortedStops
        .map((s) => {
          const p = getPlace(s.placeId);
          if (!p) return "";
          return `- Day ${s.day}: ${p.name} (${p.district}, ${p.province})${s.note ? ` — ${s.note}` : ""}`;
        })
        .filter(Boolean)
        .join("\n")
    : "No stops planned yet.";
  return `${header}\n${dateLine}${stopsText}\nEstimated Budget: ${el.summaryBudget.textContent}`;
}

// ---------------- EVENT LISTENERS ----------------

el.navBtns.forEach((btn) => {
  btn.addEventListener("click", () => setView(btn.dataset.view));
});

el.jumpPlannerBtn.addEventListener("click", () => setView("planner"));

el.surpriseBtn.addEventListener("click", () => {
  const hidden = PLACES.filter((p) => p.hiddenGem);
  const pool = hidden.length ? hidden : PLACES;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  openModal(pick.id);
});

el.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderExplore();
});

el.hiddenOnlyToggle.addEventListener("change", (e) => {
  state.hiddenOnly = e.target.checked;
  renderExplore();
});

el.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderExplore();
});

el.categoryChips.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  state.category = btn.dataset.cat;
  renderExplore();
});

el.provinceChips.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-prov]");
  if (!btn) return;
  state.province = btn.dataset.prov;
  renderExplore();
});

el.resetFiltersBtn.addEventListener("click", resetFilters);

el.clearFavsBtn.addEventListener("click", () => {
  if (state.favourites.length === 0) return;
  state.favourites = [];
  saveJson(STORAGE_KEYS.favourites, state.favourites);
  updateCounts();
  renderExplore();
  renderFavourites();
  showToast("Cleared all saved favourites");
});

document.addEventListener("click", (e) => {
  const actionBtn = e.target.closest("[data-action]");
  if (!actionBtn) return;
  const { action, id } = actionBtn.dataset;
  if (action === "toggle-fav") toggleFavourite(id);
  if (action === "view-details") openModal(id);
  if (action === "add-trip") addStopToTrip(id, 1);
});

el.tripMetaForm.addEventListener("input", () => {
  state.trip.title = el.tripTitleInput.value;
  state.trip.startDate = el.tripStartInput.value;
  state.trip.days = Math.max(1, Math.min(30, Number(el.tripDaysInput.value) || 1));
  state.trip.travellers = Math.max(1, Math.min(20, Number(el.tripTravellersInput.value) || 1));
  state.trip.styleMultiplier = Number(el.tripStyleSelect.value) || 1;
  state.trip.stops.forEach((s) => {
    if (s.day > state.trip.days) s.day = state.trip.days;
  });
  saveJson(STORAGE_KEYS.trip, state.trip);
  renderPlanner();
});

el.quickAddStopBtn.addEventListener("click", () => {
  const placeId = el.quickAddPlaceSelect.value;
  const day = Number(el.quickAddDaySelect.value) || 1;
  if (!placeId) {
    showToast("Please pick a destination first");
    return;
  }
  addStopToTrip(placeId, day);
  el.quickAddPlaceSelect.value = "";
});

el.itineraryList.addEventListener("change", (e) => {
  const daySel = e.target.closest("[data-stop-day]");
  if (daySel) {
    const stop = state.trip.stops.find((s) => s.uid === daySel.dataset.stopDay);
    if (stop) {
      stop.day = Number(daySel.value) || 1;
      saveJson(STORAGE_KEYS.trip, state.trip);
      renderPlanner();
    }
  }
});

el.itineraryList.addEventListener("input", (e) => {
  const noteInput = e.target.closest("[data-stop-note]");
  if (noteInput) {
    const stop = state.trip.stops.find((s) => s.uid === noteInput.dataset.stopNote);
    if (stop) {
      stop.note = noteInput.value;
      saveJson(STORAGE_KEYS.trip, state.trip);
    }
  }
});

el.itineraryList.addEventListener("click", (e) => {
  const remBtn = e.target.closest("[data-stop-remove]");
  if (!remBtn) return;
  state.trip.stops = state.trip.stops.filter((s) => s.uid !== remBtn.dataset.stopRemove);
  saveJson(STORAGE_KEYS.trip, state.trip);
  updateCounts();
  renderPlanner();
  showToast("Removed stop from itinerary");
});

el.packingList.addEventListener("change", (e) => {
  const box = e.target.closest("[data-pack-toggle]");
  if (!box) return;
  const item = state.trip.packing.find((p) => p.id === box.dataset.packToggle);
  if (item) {
    item.checked = box.checked;
    saveJson(STORAGE_KEYS.trip, state.trip);
    renderPackingChecklist();
  }
});

el.packingList.addEventListener("click", (e) => {
  const rem = e.target.closest("[data-pack-remove]");
  if (!rem) return;
  state.trip.packing = state.trip.packing.filter((p) => p.id !== rem.dataset.packRemove);
  saveJson(STORAGE_KEYS.trip, state.trip);
  renderPackingChecklist();
});

el.packingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const label = el.newPackingInput.value.trim();
  if (!label) return;
  state.trip.packing.push({
    id: `pack-${Date.now()}`,
    label,
    checked: false
  });
  el.newPackingInput.value = "";
  saveJson(STORAGE_KEYS.trip, state.trip);
  renderPackingChecklist();
});

el.copyPlanBtn.addEventListener("click", async () => {
  const text = formatItineraryText();
  try {
    await navigator.clipboard.writeText(text);
    showToast("Trip itinerary copied to clipboard");
  } catch {
    showToast("Use Print / Save PDF to export your itinerary");
  }
});

el.printPlanBtn.addEventListener("click", () => window.print());

el.modalCloseBtn.addEventListener("click", closeModal);
el.placeModal.addEventListener("click", (e) => {
  if (e.target === el.placeModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !el.placeModal.hidden) closeModal();
});

// Initial bootstrap
updateCounts();
renderHeroSpotlight();
renderExplore();
