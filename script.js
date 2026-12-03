const FALLBACK_CAR_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#131a2a"/>
      <circle cx="400" cy="250" r="180" fill="#d4af37" fill-opacity="0.08"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#d4af37" font-family="Georgia, serif" font-size="28" font-weight="bold">ANOSH BARAKZAY</text>
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="15" letter-spacing="4">MOTOR GROUP</text>
    </svg>`
  );

const VEHICLES = [
  {
    id: "porsche-911-gt3-rs",
    year: 2025,
    make: "Porsche",
    model: "911 GT3 RS",
    category: "Sports & Exotic",
    price: 289500,
    mileage: "640 mi",
    horsepower: "518 HP",
    zeroToSixty: "3.0s",
    topSpeed: "184 mph",
    engine: "4.0L Naturally Aspirated Flat-6",
    transmission: "7-Speed PDK Dual-Clutch",
    drivetrain: "RWD",
    exterior: "GT Silver Metallic",
    interior: "Black Leather / Race-Tex with Guards Red Stitching",
    vin: "WP0AF2A99SS270412",
    featured: true,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Weissach Carbon Package",
      "Porsche Ceramic Composite Brakes (PCCB)",
      "Front Axle Lift System",
      "Carbon Fiber Full Bucket Seats",
      "BOSE Surround Sound System",
      "Chrono Package with Lap Trigger"
    ]
  },
  {
    id: "mercedes-amg-g63",
    year: 2025,
    make: "Mercedes-AMG",
    model: "G 63 Magno Edition",
    category: "Luxury SUV",
    price: 214900,
    mileage: "1,120 mi",
    horsepower: "577 HP",
    zeroToSixty: "4.4s",
    topSpeed: "149 mph",
    engine: "4.0L Handcrafted AMG Biturbo V8",
    transmission: "AMG SPEEDSHIFT TCT 9G",
    drivetrain: "AMG Performance 4MATIC AWD",
    exterior: "MANUFAKTUR Night Black Magno",
    interior: "Classic Red / Black Nappa Leather",
    vin: "W1NYC7HJ8SX491083",
    featured: true,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
    features: [
      "AMG Night Package Magno",
      "22-Inch Forged Cross-Spoke Matte Black Wheels",
      "Burmester 3D Surround Sound",
      "Active Multicontour Massage Seats",
      "Three Locking Differentials",
      "AMG Performance Exhaust System"
    ]
  },
  {
    id: "ferrari-roma",
    year: 2024,
    make: "Ferrari",
    model: "Roma V8 Coupe",
    category: "Sports & Exotic",
    price: 268000,
    mileage: "1,850 mi",
    horsepower: "612 HP",
    zeroToSixty: "3.3s",
    topSpeed: "199 mph",
    engine: "3.9L Twin-Turbocharged V8",
    transmission: "8-Speed F1 Dual-Clutch",
    drivetrain: "RWD",
    exterior: "Grigio Titanio Metallizzato",
    interior: "Cuoio Heritage Full-Grain Leather",
    vin: "ZFF98RNA2R0298341",
    featured: true,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Carbon Fiber Driver Zone + LEDs",
      "Passenger Digital Telemetry Display",
      "Scuderia Ferrari Fender Shields",
      "Magneride Dual Mode Suspension",
      "Daytona Style Ventilated Seats",
      "Surround View 360 Camera"
    ]
  },
  {
    id: "bmw-m5-cs",
    year: 2025,
    make: "BMW",
    model: "M5 Competition Executive",
    category: "Executive Sedan",
    price: 138500,
    mileage: "2,400 mi",
    horsepower: "617 HP",
    zeroToSixty: "3.1s",
    topSpeed: "190 mph",
    engine: "4.4L M TwinPower Turbo V8",
    transmission: "8-Speed M Steptronic",
    drivetrain: "M xDrive AWD (2WD Mode Selectable)",
    exterior: "Frozen Deep Green Metallic",
    interior: "Black Full Merino Leather",
    vin: "WBS83CH04SCJ81294",
    featured: false,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
    features: [
      "M Carbon Ceramic Brakes",
      "M Driver's Package",
      "Bowers & Wilkins Diamond Surround Sound",
      "Carbon Fiber Roof & Rear Diffuser",
      "Executive Soft-Close Doors",
      "Head-Up Display with M View"
    ]
  },
  {
    id: "audi-rs-etron-gt",
    year: 2025,
    make: "Audi",
    model: "RS e-tron GT Performance",
    category: "Electric & Hybrid",
    price: 149800,
    mileage: "910 mi",
    horsepower: "637 HP",
    zeroToSixty: "3.1s",
    topSpeed: "155 mph",
    engine: "Dual Synchronous Electric Motors (93.4 kWh)",
    transmission: "2-Speed Performance Transmission",
    drivetrain: "Electric quattro AWD",
    exterior: "Kemora Gray Metallic",
    interior: "Arras Red Fine Nappa Leather",
    vin: "WA1AAAFW6S7004918",
    featured: false,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Carbon Matte Roof & Exterior Trim",
      "All-Wheel Steering & Adaptive Air Suspension",
      "Matrix-Design LED Headlights with Laser Light",
      "Bang & Olufsen 3D Sound System",
      "800V DC Fast Charging (5–80% in 22 min)",
      "e-tron Sport Sound Acoustic Generator"
    ]
  },
  {
    id: "lamborghini-huracan-evo",
    year: 2024,
    make: "Lamborghini",
    model: "Huracán EVO Spyder",
    category: "Sports & Exotic",
    price: 319000,
    mileage: "1,340 mi",
    horsepower: "631 HP",
    zeroToSixty: "2.9s",
    topSpeed: "202 mph",
    engine: "5.2L Naturally Aspirated V10",
    transmission: "7-Speed LDF Dual-Clutch",
    drivetrain: "AWD with Rear-Wheel Steering",
    exterior: "Nero Helene Metallic",
    interior: "Nero Ade Alcantara with Giallo Accents",
    vin: "ZHWUT5ZF9RLA21804",
    featured: true,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85",
    features: [
      "LDVI Predictive Vehicle Dynamics",
      "Electro-Hydraulic Retractable Soft Top",
      "Forged Composites Interior Trim",
      "Front Nose Lifting System",
      "Sensonum Lamborghini Sound System",
      "Aesir 20-Inch Diamond Cut Wheels"
    ]
  },
  {
    id: "range-rover-autobiography",
    year: 2025,
    make: "Land Rover",
    model: "Range Rover Autobiography P530",
    category: "Luxury SUV",
    price: 174500,
    mileage: "1,600 mi",
    horsepower: "523 HP",
    zeroToSixty: "4.4s",
    topSpeed: "155 mph",
    engine: "4.4L Twin-Turbo V8 Mild Hybrid",
    transmission: "8-Speed ZF Automatic",
    drivetrain: "Intelligent All-Wheel Drive",
    exterior: "Carpathian Grey",
    interior: "Perlino Semi-Aniline Leather",
    vin: "SALK19E71SA109472",
    featured: false,
    image: "https://images.unsplash.com/photo-1563720223185-11003d5169ad?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Executive Class Comfort-Plus Rear Seating",
      "Meridian Signature 35-Speaker Audio",
      "All-Wheel Steering & Electronic Active Differential",
      "Sliding Panoramic Roof",
      "Deployable Side Steps",
      "ClearSight Interior Rear View Mirror"
    ]
  },
  {
    id: "aston-martin-vantage",
    year: 2025,
    make: "Aston Martin",
    model: "Vantage F1 Edition Coupe",
    category: "Sports & Exotic",
    price: 198900,
    mileage: "790 mi",
    horsepower: "656 HP",
    zeroToSixty: "3.4s",
    topSpeed: "202 mph",
    engine: "4.0L Hand-Built Twin-Turbo V8",
    transmission: "8-Speed ZF Rear Mid-Mounted",
    drivetrain: "RWD with Electronic Rear Differential",
    exterior: "Aston Martin Racing Green",
    interior: "Onyx Black Semi-Aniline & Alcantara",
    vin: "SCFSMGAW4SGN08415",
    featured: false,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Bowers & Wilkins 1,170W Halo Audio",
      "21-Inch Satin Black Y-Spoke Forged Wheels",
      "Carbon Fiber Sports Plus Seats",
      "Bilstein DTX Adaptive Dampers",
      "360-Degree Surround Camera",
      "Satin Twill Carbon Fiber Interior Pack"
    ]
  }
];

const STORAGE_KEY = "anosh_barakzay_saved_garage_v1";

const state = {
  category: "all",
  make: "all",
  maxPrice: 350000,
  search: "",
  sort: "featured",
  savedIds: loadSavedIds(),
  compareIds: []
};

function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistSavedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function estimateMonthly(price, downPercent = 0.2, apr = 4.9, months = 60) {
  const principal = price * (1 - downPercent);
  const monthlyRate = apr / 100 / 12;
  if (monthlyRate === 0) return Math.round(principal / months);
  const factor = Math.pow(1 + monthlyRate, months);
  return Math.round((principal * (monthlyRate * factor)) / (factor - 1));
}

function showToast(message) {
  const toast = document.getElementById("formToast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 4200);
}

function getFilteredVehicles() {
  const term = state.search.trim().toLowerCase();
  const filtered = VEHICLES.filter((v) => {
    if (state.category !== "all" && v.category !== state.category) return false;
    if (state.make !== "all" && v.make !== state.make) return false;
    if (v.price > state.maxPrice) return false;
    if (term) {
      const haystack = `${v.year} ${v.make} ${v.model} ${v.category} ${v.engine} ${v.exterior}`.toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    return true;
  });

  switch (state.sort) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "year-desc":
      filtered.sort((a, b) => b.year - a.year || b.price - a.price);
      break;
    default:
      filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return filtered;
}

function renderInventory() {
  const grid = document.getElementById("inventoryGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsCount = document.getElementById("resultsCount");
  const list = getFilteredVehicles();

  resultsCount.textContent = `Showing ${list.length} of ${VEHICLES.length} certified vehicles`;

  if (list.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = list
    .map((v) => {
      const isSaved = state.savedIds.includes(v.id);
      const isCompared = state.compareIds.includes(v.id);
      const estMo = estimateMonthly(v.price);

      return `
        <article class="vehicle-card">
          <div class="card-media">
            <img src="${v.image}" alt="${v.year} ${v.make} ${v.model}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_CAR_IMG}'" />
            <span class="card-tag">${v.category}</span>
            <button type="button" class="card-save-btn ${isSaved ? "saved" : ""}" data-action="save" data-id="${v.id}" aria-label="Save ${v.make} ${v.model}">
              <i data-lucide="heart"></i>
            </button>
          </div>
          <div class="card-body">
            <span class="card-year-make">${v.year} • ${v.make}</span>
            <h3 class="card-title" data-action="inspect" data-id="${v.id}">${v.model}</h3>
            <div class="card-specs">
              <div class="spec-pill">
                <span>Power</span>
                <strong>${v.horsepower}</strong>
              </div>
              <div class="spec-pill">
                <span>0–60 mph</span>
                <strong>${v.zeroToSixty}</strong>
              </div>
              <div class="spec-pill">
                <span>Mileage</span>
                <strong>${v.mileage}</strong>
              </div>
            </div>
            <div class="card-price-row">
              <span class="card-price">${formatCurrency(v.price)}</span>
              <span class="card-est-mo">Est. ${formatCurrency(estMo)}/mo</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-gold btn-sm" data-action="inspect" data-id="${v.id}">
                View Specs
              </button>
              <button type="button" class="compare-toggle ${isCompared ? "active" : ""}" data-action="compare" data-id="${v.id}">
                ${isCompared ? "✓ Comparing" : "+ Compare"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  if (window.lucide) lucide.createIcons();
}

function updateSavedGarageUI() {
  const count = state.savedIds.length;
  document.getElementById("garageCountBadge").textContent = count;
  document.getElementById("mobileGarageCountBadge").textContent = count;

  const container = document.getElementById("garageItemsContainer");
  if (count === 0) {
    container.innerHTML = `<p class="muted-text">No vehicles saved yet. Click the heart icon on any showroom vehicle to add it to your private shortlist.</p>`;
    return;
  }

  container.innerHTML = state.savedIds
    .map((id) => {
      const v = VEHICLES.find((item) => item.id === id);
      if (!v) return "";
      return `
        <div class="garage-item">
          <img src="${v.image}" alt="${v.model}" onerror="this.onerror=null;this.src='${FALLBACK_CAR_IMG}'" />
          <div class="garage-item-info">
            <h4>${v.year} ${v.make} ${v.model}</h4>
            <span class="gold-text">${formatCurrency(v.price)}</span>
          </div>
          <button type="button" class="icon-btn" data-remove-saved="${v.id}" aria-label="Remove from saved">
            <i data-lucide="x"></i>
          </button>
        </div>
      `;
    })
    .join("");

  if (window.lucide) lucide.createIcons();
}

function toggleSavedVehicle(id) {
  const index = state.savedIds.indexOf(id);
  if (index > -1) {
    state.savedIds.splice(index, 1);
    showToast("Removed vehicle from your Saved Garage.");
  } else {
    state.savedIds.push(id);
    showToast("Added vehicle to your Saved Garage.");
  }
  persistSavedIds();
  updateSavedGarageUI();
  renderInventory();
}

function updateCompareBar() {
  const bar = document.getElementById("compareBar");
  const slots = document.getElementById("compareSlots");
  const countEl = document.getElementById("compareCount");

  countEl.textContent = state.compareIds.length;

  if (state.compareIds.length === 0) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  slots.innerHTML = state.compareIds
    .map((id) => {
      const v = VEHICLES.find((item) => item.id === id);
      if (!v) return "";
      return `
        <span class="compare-chip">
          ${v.year} ${v.make} ${v.model}
          <button type="button" data-remove-compare="${v.id}" aria-label="Remove ${v.model}">&times;</button>
        </span>
      `;
    })
    .join("");
}

function toggleCompareVehicle(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx > -1) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 3) {
      showToast("You can compare up to 3 vehicles at once.");
      return;
    }
    state.compareIds.push(id);
  }
  updateCompareBar();
  renderInventory();
}

function openSpecModal(id) {
  const v = VEHICLES.find((item) => item.id === id);
  if (!v) return;

  const modal = document.getElementById("specModal");
  const content = document.getElementById("specModalContent");

  content.innerHTML = `
    <img src="${v.image}" alt="${v.year} ${v.make} ${v.model}" class="spec-modal-hero" onerror="this.onerror=null;this.src='${FALLBACK_CAR_IMG}'" />
    <div class="spec-modal-body">
      <div class="spec-modal-top">
        <div>
          <span class="card-year-make">${v.year} • ${v.category} • VIN: ${v.vin}</span>
          <h2>${v.make} ${v.model}</h2>
          <p class="muted-text">${v.exterior} over ${v.interior}</p>
        </div>
        <div class="showcase-price">${formatCurrency(v.price)}</div>
      </div>

      <div class="spec-grid-boxes">
        <div class="spec-box"><span>Engine</span><strong>${v.engine}</strong></div>
        <div class="spec-box"><span>Horsepower</span><strong>${v.horsepower}</strong></div>
        <div class="spec-box"><span>0–60 mph</span><strong>${v.zeroToSixty}</strong></div>
        <div class="spec-box"><span>Top Speed</span><strong>${v.topSpeed}</strong></div>
        <div class="spec-box"><span>Transmission</span><strong>${v.transmission}</strong></div>
        <div class="spec-box"><span>Drivetrain</span><strong>${v.drivetrain}</strong></div>
        <div class="spec-box"><span>Odometer</span><strong>${v.mileage}</strong></div>
        <div class="spec-box"><span>Est. Monthly</span><strong>${formatCurrency(estimateMonthly(v.price))}/mo</strong></div>
      </div>

      <h4>Notable Factory Equipment</h4>
      <div class="feature-tags">
        ${v.features.map((feat) => `<span class="feature-tag">✓ ${feat}</span>`).join("")}
      </div>

      <div class="modal-cta-row">
        <button type="button" class="btn btn-gold" id="modalBookTestDriveBtn" data-id="${v.id}">
          Schedule Private Test Drive
        </button>
        <button type="button" class="btn btn-outline" id="modalLoadFinanceBtn" data-id="${v.id}">
          Calculate Monthly Payment
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");

  document.getElementById("modalBookTestDriveBtn").addEventListener("click", () => {
    closeModal("specModal");
    activateBookingTab("test-drive");
    document.getElementById("tdVehicleSelect").value = v.id;
    document.getElementById("concierge").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("modalLoadFinanceBtn").addEventListener("click", () => {
    closeModal("specModal");
    loadVehicleIntoCalculator(v.id);
    document.getElementById("financing").scrollIntoView({ behavior: "smooth" });
  });
}

function openCompareModal() {
  if (state.compareIds.length < 2) {
    showToast("Select at least 2 vehicles to compare specifications.");
    return;
  }

  const selected = state.compareIds.map((id) => VEHICLES.find((v) => v.id === id)).filter(Boolean);
  const rows = [
    { label: "Price", render: (v) => `<strong class="gold-text">${formatCurrency(v.price)}</strong>` },
    { label: "Est. Monthly (20% Down)", render: (v) => `${formatCurrency(estimateMonthly(v.price))}/mo` },
    { label: "Powertrain", render: (v) => v.engine },
    { label: "Output", render: (v) => v.horsepower },
    { label: "0–60 mph", render: (v) => v.zeroToSixty },
    { label: "Top Speed", render: (v) => v.topSpeed },
    { label: "Transmission", render: (v) => v.transmission },
    { label: "Drivetrain", render: (v) => v.drivetrain },
    { label: "Mileage", render: (v) => v.mileage },
    { label: "Exterior Finish", render: (v) => v.exterior }
  ];

  const wrapper = document.getElementById("compareTableWrapper");
  wrapper.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Specification</th>
          ${selected
            .map(
              (v) => `
              <td>
                <img src="${v.image}" alt="${v.model}" onerror="this.onerror=null;this.src='${FALLBACK_CAR_IMG}'" />
                <strong>${v.year} ${v.make} ${v.model}</strong>
              </td>
            `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) => `
            <tr>
              <th>${row.label}</th>
              ${selected.map((v) => `<td>${row.render(v)}</td>`).join("")}
            </tr>
          `
          )
          .join("")}
      </tbody>
    </table>
  `;

  document.getElementById("compareModal").classList.remove("hidden");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
}

/* Financing Calculator */
function populateVehicleDropdowns() {
  const calcSelect = document.getElementById("calcVehicleSelect");
  const tdSelect = document.getElementById("tdVehicleSelect");

  const optionsHtml = VEHICLES.map(
    (v) => `<option value="${v.id}">${v.year} ${v.make} ${v.model} (${formatCurrency(v.price)})</option>`
  ).join("");

  calcSelect.innerHTML = optionsHtml + `<option value="custom">Custom Vehicle Price</option>`;
  tdSelect.innerHTML = optionsHtml;
}

function loadVehicleIntoCalculator(vehicleId) {
  const v = VEHICLES.find((item) => item.id === vehicleId);
  if (!v) return;
  document.getElementById("calcVehicleSelect").value = v.id;
  document.getElementById("calcPriceInput").value = v.price;
  const defaultDown = Math.round(v.price * 0.2);
  document.getElementById("calcDownInput").value = defaultDown;
  document.getElementById("calcDownRange").max = v.price;
  document.getElementById("calcDownRange").value = defaultDown;
  recalculateFinancing();
}

function recalculateFinancing() {
  const price = Math.max(0, Number(document.getElementById("calcPriceInput").value) || 0);
  const trade = Math.max(0, Number(document.getElementById("calcTradeInput").value) || 0);
  const down = Math.max(0, Number(document.getElementById("calcDownInput").value) || 0);
  const months = Number(document.getElementById("calcTermSelect").value) || 60;
  const apr = Math.max(0, Number(document.getElementById("calcAprInput").value) || 0);

  const downPct = price > 0 ? Math.min(100, Math.round((down / price) * 100)) : 0;
  document.getElementById("downPercentLabel").textContent = `${downPct}% down`;

  const principal = Math.max(0, price - down - trade);
  const monthlyRate = apr / 100 / 12;
  let monthlyPayment = 0;

  if (principal > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      monthlyPayment = (principal * (monthlyRate * factor)) / (factor - 1);
    }
  }

  const totalCost = monthlyPayment * months;
  const totalInterest = Math.max(0, totalCost - principal);

  document.getElementById("monthlyPaymentDisplay").innerHTML = `${formatCurrency(Math.round(monthlyPayment))}<span>/mo</span>`;
  document.getElementById("loanPrincipalDisplay").textContent = formatCurrency(Math.round(principal));
  document.getElementById("totalInterestDisplay").textContent = formatCurrency(Math.round(totalInterest));
  document.getElementById("totalCostDisplay").textContent = formatCurrency(Math.round(totalCost));

  const principalShare = totalCost > 0 ? Math.round((principal / totalCost) * 100) : 100;
  const interestShare = Math.max(0, 100 - principalShare);
  document.getElementById("principalBarFill").style.width = `${principalShare}%`;
  document.getElementById("interestBarFill").style.width = `${interestShare}%`;
}

/* Drawers & Tabs */
function openDrawer(drawerId) {
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById(drawerId).classList.add("open");
}

function closeAllDrawers() {
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("mobileDrawer").classList.remove("open");
  document.getElementById("garageDrawer").classList.remove("open");
}

function activateBookingTab(tabName) {
  document.querySelectorAll(".booking-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".booking-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === tabName);
  });
}

/* Initialization */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("currentYear").textContent = new Date().getFullYear();
  document.getElementById("heroTotalVehicles").textContent = VEHICLES.length;

  populateVehicleDropdowns();
  renderInventory();
  updateSavedGarageUI();
  recalculateFinancing();

  // Set default test-drive date to tomorrow
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  document.getElementById("tdDate").value = tomorrow;
  document.getElementById("tdDate").min = tomorrow;

  // Category Tabs
  document.querySelectorAll(".category-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".category-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.category = btn.dataset.category;
      renderInventory();
    });
  });

  // Search, Make, Price & Sort Filters
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderInventory();
  });

  document.getElementById("makeFilter").addEventListener("change", (e) => {
    state.make = e.target.value;
    renderInventory();
  });

  document.getElementById("priceRange").addEventListener("input", (e) => {
    state.maxPrice = Number(e.target.value);
    document.getElementById("priceRangeValue").textContent = formatCurrency(state.maxPrice);
    renderInventory();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderInventory();
  });

  const resetAllFilters = () => {
    state.category = "all";
    state.make = "all";
    state.maxPrice = 350000;
    state.search = "";
    state.sort = "featured";

    document.querySelectorAll(".category-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    document.getElementById("searchInput").value = "";
    document.getElementById("makeFilter").value = "all";
    document.getElementById("priceRange").value = 350000;
    document.getElementById("priceRangeValue").textContent = "$350,000";
    document.getElementById("sortSelect").value = "featured";
    renderInventory();
  };

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  // Inventory Card Delegation
  document.getElementById("inventoryGrid").addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    const { action, id } = trigger.dataset;
    if (action === "save") toggleSavedVehicle(id);
    if (action === "compare") toggleCompareVehicle(id);
    if (action === "inspect") openSpecModal(id);
  });

  // Saved Garage Drawer Events
  document.getElementById("openGarageBtn").addEventListener("click", () => openDrawer("garageDrawer"));
  document.getElementById("mobileGarageBtn").addEventListener("click", () => {
    closeAllDrawers();
    openDrawer("garageDrawer");
  });
  document.getElementById("closeGarageBtn").addEventListener("click", closeAllDrawers);
  document.getElementById("garageItemsContainer").addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-saved]");
    if (removeBtn) toggleSavedVehicle(removeBtn.dataset.removeSaved);
  });
  document.getElementById("clearGarageBtn").addEventListener("click", () => {
    state.savedIds = [];
    persistSavedIds();
    updateSavedGarageUI();
    renderInventory();
  });

  // Mobile Menu Drawer
  document.getElementById("mobileMenuBtn").addEventListener("click", () => openDrawer("mobileDrawer"));
  document.getElementById("closeDrawerBtn").addEventListener("click", closeAllDrawers);
  document.getElementById("drawerBackdrop").addEventListener("click", closeAllDrawers);
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", closeAllDrawers);
  });

  // Comparison Bar & Modal
  document.getElementById("compareSlots").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-compare]");
    if (btn) toggleCompareVehicle(btn.dataset.removeCompare);
  });
  document.getElementById("clearCompareBtn").addEventListener("click", () => {
    state.compareIds = [];
    updateCompareBar();
    renderInventory();
  });
  document.getElementById("openCompareModalBtn").addEventListener("click", openCompareModal);
  document.getElementById("closeCompareModalBtn").addEventListener("click", () => closeModal("compareModal"));
  document.getElementById("closeSpecModalBtn").addEventListener("click", () => closeModal("specModal"));

  // Close Modals on Backdrop Click or Escape Key
  ["specModal", "compareModal"].forEach((modalId) => {
    document.getElementById(modalId).addEventListener("click", (e) => {
      if (e.target.id === modalId) closeModal(modalId);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("specModal");
      closeModal("compareModal");
      closeAllDrawers();
    }
  });

  // Financing Calculator Listeners
  document.getElementById("calcVehicleSelect").addEventListener("change", (e) => {
    if (e.target.value !== "custom") loadVehicleIntoCalculator(e.target.value);
  });

  document.getElementById("calcPriceInput").addEventListener("input", (e) => {
    document.getElementById("calcVehicleSelect").value = "custom";
    document.getElementById("calcDownRange").max = Number(e.target.value) || 350000;
    recalculateFinancing();
  });

  document.getElementById("calcTradeInput").addEventListener("input", recalculateFinancing);
  document.getElementById("calcTermSelect").addEventListener("change", recalculateFinancing);

  document.getElementById("calcDownInput").addEventListener("input", (e) => {
    document.getElementById("calcDownRange").value = e.target.value;
    recalculateFinancing();
  });

  document.getElementById("calcDownRange").addEventListener("input", (e) => {
    document.getElementById("calcDownInput").value = e.target.value;
    recalculateFinancing();
  });

  document.getElementById("calcAprInput").addEventListener("input", (e) => {
    document.getElementById("calcAprRange").value = e.target.value;
    recalculateFinancing();
  });

  document.getElementById("calcAprRange").addEventListener("input", (e) => {
    document.getElementById("calcAprInput").value = e.target.value;
    recalculateFinancing();
  });

  document.getElementById("applyFinanceBtn").addEventListener("click", () => {
    activateBookingTab("inquiry");
    document.getElementById("inqSubject").value = "Financing Pre-Approval";
    const monthly = document.getElementById("monthlyPaymentDisplay").textContent;
    document.getElementById("inqMessage").value = `Hello Anosh Barakzay Finance Team, I would like to request pre-approval details based on an estimated ${monthly} payment structure.`;
    document.getElementById("concierge").scrollIntoView({ behavior: "smooth" });
  });

  // Concierge Booking Tabs & Submissions
  document.querySelectorAll(".booking-tab").forEach((tab) => {
    tab.addEventListener("click", () => activateBookingTab(tab.dataset.tab));
  });

  document.getElementById("testDriveForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("tdName").value.trim();
    const vehicleText = document.getElementById("tdVehicleSelect").selectedOptions[0].text;
    const date = document.getElementById("tdDate").value;
    showToast(`Thank you, ${name}. Your private test drive for the ${vehicleText} on ${date} has been reserved.`);
    e.target.reset();
    document.getElementById("tdDate").value = tomorrow;
  });

  document.getElementById("tradeInForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const vehicle = document.getElementById("tiVehicle").value.trim();
    showToast(`Appraisal request received for your ${vehicle}. Our valuation specialist will respond within 24 hours.`);
    e.target.reset();
  });

  document.getElementById("inquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName").value.trim();
    showToast(`Message sent. An Anosh Barakzay concierge advisor will contact ${name} shortly.`);
    e.target.reset();
  });

  if (window.lucide) lucide.createIcons();
});
