// ==========================================================================
//  AVIGNON — logica site-ului
// ==========================================================================

/* ---------- 1. POZE LIVE DIN WIKIMEDIA COMMONS ---------- */
// Tragem imagini din categoria Commons a fiecărui obiectiv prin API-ul public
// (CORS activat → merge pe GitHub Pages fără server propriu).

const COMMONS_API = "https://commons.wikimedia.org/w/api.php";

// Caută fișiere foto pe Commons după un termen liber și întoarce URL-uri stabile.
async function searchCommons(query, limit) {
  const params = new URLSearchParams({
    action: "query", format: "json", origin: "*",
    generator: "search",
    gsrsearch: "filetype:bitmap " + query,
    gsrnamespace: "6",          // namespace File
    gsrlimit: "30",
    prop: "imageinfo",
    iiprop: "url|mime|extmetadata",
    iiurlwidth: "1100"
  });
  const res = await fetch(COMMONS_API + "?" + params.toString());
  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return [];
  const out = [];
  for (const k in pages) {
    const ii = pages[k].imageinfo?.[0];
    if (!ii) continue;
    if (!/jpe?g|png/i.test(ii.mime || "")) continue;
    if (/\.svg|logo|\bmap\b|plan|coat|blason|diagram|drawing/i.test(ii.url)) continue;
    const credit = ii.extmetadata?.Artist?.value
      ? ii.extmetadata.Artist.value.replace(/<[^>]+>/g, "").trim().slice(0, 60)
      : "Wikimedia Commons";
    out.push({ src: ii.thumburl || ii.url, full: ii.url, credit });
  }
  return out;
}

async function fetchLandmarkImages(queries, limit = 8) {
  try {
    let imgs = await searchCommons(queries[0], limit);
    // dacă prima căutare aduce puține, completăm cu a doua
    if (imgs.length < 4 && queries[1]) {
      const more = await searchCommons(queries[1], limit);
      const seen = new Set(imgs.map(i => i.full));
      more.forEach(m => { if (!seen.has(m.full)) imgs.push(m); });
    }
    // shuffle ușor
    for (let i = imgs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [imgs[i], imgs[j]] = [imgs[j], imgs[i]];
    }
    return imgs.slice(0, limit);
  } catch (e) {
    console.warn("Commons search failed:", queries, e);
    return [];
  }
}

function buildCarousel(container, images) {
  if (!images.length) {
    container.innerHTML =
      '<div class="carousel-empty">Imaginile nu au putut fi încărcate acum. ' +
      'Reîncarcă pagina sau verifică conexiunea.</div>';
    return;
  }
  const track = document.createElement("div");
  track.className = "carousel-track";
  images.forEach((im, i) => {
    const fig = document.createElement("figure");
    fig.className = "slide" + (i === 0 ? " active" : "");
    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = im.src;
    img.alt = "";
    img.onerror = () => { fig.remove(); rebuildDots(); };
    const cap = document.createElement("figcaption");
    cap.innerHTML = "📷 " + im.credit;
    fig.appendChild(img); fig.appendChild(cap);
    track.appendChild(fig);
  });

  const prev = document.createElement("button");
  prev.className = "car-btn prev"; prev.setAttribute("aria-label", "Imaginea anterioară");
  prev.innerHTML = "‹";
  const next = document.createElement("button");
  next.className = "car-btn next"; next.setAttribute("aria-label", "Imaginea următoare");
  next.innerHTML = "›";
  const dots = document.createElement("div");
  dots.className = "car-dots";

  container.innerHTML = "";
  container.appendChild(track);
  container.appendChild(prev);
  container.appendChild(next);
  container.appendChild(dots);

  let idx = 0;
  function slides() { return [...track.querySelectorAll(".slide")]; }
  function show(n) {
    const s = slides();
    if (!s.length) return;
    idx = (n + s.length) % s.length;
    s.forEach((el, i) => el.classList.toggle("active", i === idx));
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === idx));
  }
  function rebuildDots() {
    dots.innerHTML = "";
    slides().forEach((_, i) => {
      const d = document.createElement("button");
      d.setAttribute("aria-label", "Imaginea " + (i + 1));
      d.addEventListener("click", () => { show(i); restart(); });
      dots.appendChild(d);
    });
    show(Math.min(idx, slides().length - 1));
  }
  rebuildDots();

  prev.addEventListener("click", () => { show(idx - 1); restart(); });
  next.addEventListener("click", () => { show(idx + 1); restart(); });

  let timer = null;
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(idx + 1), 4500);
  }
  // pornim auto-play doar când caruselul e vizibil
  const io = new IntersectionObserver((ents) => {
    ents.forEach(e => e.isIntersecting ? restart() : clearInterval(timer));
  }, { threshold: 0.25 });
  io.observe(container);
}

/* ---------- 2. RANDARE OBIECTIVE ---------- */
function renderLandmarks() {
  const wrap = document.getElementById("landmarks");
  LANDMARKS.forEach(L => {
    const sec = document.createElement("section");
    sec.className = "landmark";
    sec.id = "obj-" + L.id;

    const infoRows = L.info.map(([k, v]) =>
      `<div class="info-row"><span class="info-k">${k}</span><span class="info-v">${v}</span></div>`
    ).join("");

    const storyP = L.story.map(p => `<p>${p}</p>`).join("");
    const seeP = L.see.map(p => `<p>${p}</p>`).join("");

    sec.innerHTML = `
      <div class="lm-head">
        <span class="lm-num">${String(L.n).padStart(2, "0")}</span>
        <div class="lm-title">
          <span class="lm-tag">${L.tag}</span>
          <h2>${L.name}</h2>
          <p class="lm-sub">${L.sub}</p>
        </div>
        <div class="lm-actions">
          ${L.free ? '<span class="badge free">Gratuit</span>' : '<span class="badge paid">Bilet</span>'}
          <a class="link-pill" href="${L.official}" target="_blank" rel="noopener">Site oficial ↗</a>
          ${L.tickets ? `<a class="link-pill alt" href="${L.tickets}" target="_blank" rel="noopener">Bilete ↗</a>` : ""}
        </div>
      </div>
      <div class="carousel" aria-label="Galerie ${L.name}">
        <div class="carousel-loading">Se încarcă imaginile…</div>
      </div>
      <div class="lm-body">
        <div class="lm-text">
          <h3 class="block-label">Povestea</h3>
          ${storyP}
          <h3 class="block-label">Ce vei vedea</h3>
          ${seeP}
        </div>
        <aside class="lm-aside">
          <h3 class="block-label">Bun de știut</h3>
          ${infoRows}
          <div class="map-cta">
            <a href="https://www.google.com/maps/search/?api=1&query=${L.lat},${L.lng}" target="_blank" rel="noopener">Deschide în Google Maps ↗</a>
          </div>
        </aside>
      </div>
    `;
    wrap.appendChild(sec);

    // încarcă poze pentru carusel
    const carEl = sec.querySelector(".carousel");
    fetchLandmarkImages(L.photoQueries).then(imgs => buildCarousel(carEl, imgs));
  });
}

/* ---------- 3. HARTĂ INTERACTIVĂ (Leaflet) ---------- */
let MAP, MARKERS = {};
function initMap() {
  MAP = L.map("map", { scrollWheelZoom: false }).setView([43.9512, 4.8075], 15);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: '© OpenStreetMap © CARTO', maxZoom: 19
  }).addTo(MAP);

  const ordered = [...LANDMARKS].sort((a, b) => {
    const sa = SCHEDULE_DEFAULT.findIndex(s => s.id === a.id);
    const sb = SCHEDULE_DEFAULT.findIndex(s => s.id === b.id);
    return sa - sb;
  });

  const latlngs = [];
  ordered.forEach((L0, i) => {
    const icon = L.divIcon({
      className: "pin",
      html: `<span>${i + 1}</span>`,
      iconSize: [30, 30], iconAnchor: [15, 15]
    });
    const m = L.marker([L0.lat, L0.lng], { icon }).addTo(MAP);
    m.bindPopup(
      `<strong>${L0.name}</strong><br><span style="color:#8a6d3b">${L0.sub}</span><br>` +
      `<a href="#obj-${L0.id}">Vezi în ghid ↓</a>`
    );
    m.on("click", () => {
      document.getElementById("obj-" + L0.id)
        .scrollIntoView({ behavior: "smooth", block: "start" });
    });
    MARKERS[L0.id] = m;
    latlngs.push([L0.lat, L0.lng]);
  });

  // traseul de mers, ca linie întreruptă
  L.polyline(latlngs, { color: "#7a1f1f", weight: 3, opacity: .55, dashArray: "2 9" }).addTo(MAP);
  MAP.fitBounds(latlngs, { padding: [40, 40] });

  // click pe hartă activează scroll-zoom; ieșirea îl dezactivează
  MAP.on("focus", () => MAP.scrollWheelZoom.enable());
  MAP.on("blur", () => MAP.scrollWheelZoom.disable());
}

/* ---------- 4. SIDEBAR LIVE — PLANIFICATORUL ZILEI ---------- */
function toMin(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function fmt(min) {
  min = ((min % 1440) + 1440) % 1440;
  const h = Math.floor(min / 60), m = min % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}

const DAY_END = toMin("18:15"); // ultima activitate se încheie; apoi trenul

function buildPlanner() {
  const list = document.getElementById("plan-list");
  list.innerHTML = "";
  SCHEDULE_DEFAULT.forEach(s => {
    const L = LANDMARKS.find(x => x.id === s.id);
    const li = document.createElement("li");
    li.className = "plan-item";
    li.id = "plan-" + s.id;
    li.innerHTML = `
      <button class="plan-jump" data-id="${s.id}">
        <span class="plan-time">${s.start}</span>
        <span class="plan-name">${L.name}</span>
        <span class="plan-dur">${L.duration}</span>
      </button>`;
    list.appendChild(li);
  });
  list.querySelectorAll(".plan-jump").forEach(b => {
    b.addEventListener("click", () => {
      const id = b.dataset.id;
      document.getElementById("obj-" + id).scrollIntoView({ behavior: "smooth", block: "start" });
      if (MARKERS[id]) MARKERS[id].openPopup();
    });
  });
}

// permite testarea cu altă oră prin ?now=HH:MM
function currentMinutes() {
  const q = new URLSearchParams(location.search).get("now");
  if (q && /^\d{1,2}:\d{2}$/.test(q)) return toMin(q);
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function updatePlanner() {
  const now = currentMinutes();
  const dayStart = toMin(SCHEDULE_DEFAULT[0].start);
  let currentId = null, nextId = null;

  SCHEDULE_DEFAULT.forEach(s => {
    const li = document.getElementById("plan-" + s.id);
    li.classList.remove("now", "done", "soon");
    const st = toMin(s.start), en = toMin(s.end);
    if (now >= en) {
      li.classList.add("done");
    } else if (now >= st && now < en) {
      li.classList.add("now");
      currentId = s.id;
    } else if (now < st && nextId === null) {
      li.classList.add("soon");
      nextId = s.id;
    }
  });

  const statusEl = document.getElementById("plan-status");
  const clockEl = document.getElementById("plan-clock");
  const barEl = document.getElementById("plan-bar-fill");
  const leftEl = document.getElementById("plan-left");

  clockEl.textContent = fmt(now);

  // progres prin zi
  const total = DAY_END - dayStart;
  let pct = Math.round(((now - dayStart) / total) * 100);
  pct = Math.max(0, Math.min(100, pct));
  barEl.style.width = pct + "%";

  if (now < dayStart) {
    const mins = dayStart - now;
    statusEl.innerHTML = `Ziua începe la <b>${SCHEDULE_DEFAULT[0].start}</b> în Place de l'Horloge. ` +
      `Mai sunt <b>${Math.floor(mins / 60)}h ${mins % 60}m</b> până la start.`;
    leftEl.textContent = "Plan complet înainte";
  } else if (now >= DAY_END) {
    statusEl.innerHTML = `Programul de vizitare s-a încheiat. ` +
      `E momentul perfect pentru un apéro și trenul de seară spre Nîmes. 🚆`;
    leftEl.textContent = "Zi încheiată";
  } else {
    const cur = LANDMARKS.find(x => x.id === currentId);
    const sCur = SCHEDULE_DEFAULT.find(s => s.id === currentId);
    const minsLeftHere = sCur ? toMin(sCur.end) - now : 0;
    const minsLeftDay = DAY_END - now;
    if (cur) {
      statusEl.innerHTML = `Acum ar trebui să fii la <b>${cur.name}</b>. ` +
        `Îți mai rămân ~<b>${minsLeftHere}m</b> aici înainte de pasul următor.`;
    } else if (nextId) {
      const nx = LANDMARKS.find(x => x.id === nextId);
      const sNx = SCHEDULE_DEFAULT.find(s => s.id === nextId);
      statusEl.innerHTML = `Ești între obiective. Urmează <b>${nx.name}</b> la <b>${sNx.start}</b> — ` +
        `bun moment de mers pe jos.`;
    }
    leftEl.innerHTML = `<b>${Math.floor(minsLeftDay / 60)}h ${minsLeftDay % 60}m</b> rămase din zi`;
  }

  // evidențiază markerul activ pe hartă
  Object.entries(MARKERS).forEach(([id, m]) => {
    const el = m._icon;
    if (el) el.classList.toggle("pin-active", id === (currentId || nextId));
  });
}

/* ---------- 5. SCROLLSPY: leagă scroll-ul de sidebar ---------- */
function initScrollSpy() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id.replace("obj-", "");
        document.querySelectorAll(".plan-item").forEach(li =>
          li.classList.toggle("viewing", li.id === "plan-" + id));
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll(".landmark").forEach(s => obs.observe(s));
}

/* ---------- 6. BOOT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderLandmarks();
  buildPlanner();
  initMap();
  initScrollSpy();
  updatePlanner();
  setInterval(updatePlanner, 30000); // reîmprospătare la 30s

  // toggle sidebar pe mobil
  const fab = document.getElementById("plan-fab");
  const panel = document.getElementById("planner");
  fab.addEventListener("click", () => {
    panel.classList.toggle("open");
    fab.classList.toggle("active");
  });

  // an curent în footer
  document.getElementById("year").textContent = new Date().getFullYear();
});
