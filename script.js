/* =====================================================================
   script.js — Parcours interactif « METRO – Les ingrédients d'une marque forte »
   JavaScript natif, sans dépendance ni compilation (compatible GitHub Pages).
   Le contenu vient de data.js (SITE_DATA). Navigation par adresses « # »
   (ex. #/produit/1.6) : l'actualisation d'une page fonctionne sans serveur.
   ===================================================================== */

(function () {
  "use strict";

  if (typeof SITE_DATA === "undefined") {
    document.getElementById("app").innerHTML =
      '<p style="padding:2rem">Erreur : le fichier data.js est introuvable ou contient une faute de syntaxe.</p>';
    return;
  }

  const D = SITE_DATA;
  const FICHES = D.fiches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const app = $("#app");

  /* ================= Icônes (SVG intégrés, dessins originaux) ================= */
  const P = (d) =>
    `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    search: P('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    cart: P('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 8H6"/>'),
    heart: P('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'),
    book: P('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
    check: P('<path d="M20 6 9 17l-5-5"/>'),
    clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    eye: P('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    print: P('<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>'),
    menu: P('<path d="M3 6h18M3 12h18M3 18h18"/>'),
    x: P('<path d="M18 6 6 18M6 6l12 12"/>'),
    left: P('<path d="m15 18-6-6 6-6"/>'),
    right: P('<path d="m9 18 6-6-6-6"/>'),
    map: P('<path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z"/><path d="M9 3v15M15 6v15"/>'),
    image: P('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>'),
    trash: P('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>'),
    leaf: P('<path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10 0 10-4 16-10 16"/><path d="M4 21c3-6 7-9 12-11"/>'),
    jar: P('<path d="M8 2h8v4H8zM7 6h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M5 12h14"/>'),
    chef: P('<path d="M6 13.9A4 4 0 0 1 7.5 6a5 5 0 0 1 9 0A4 4 0 0 1 18 13.9V21H6z"/><path d="M6 17h12"/>'),
    tool: P('<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L2 10l8-8z"/>'),
    star: P('<path d="m12 2 3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z"/>'),
    list: P('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
    receipt: P('<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 9h8M8 13h8"/>'),
    sparkle: P('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    store: P('<path d="M3 9 5 4h14l2 5"/><path d="M4 9v11h16V9"/><path d="M3 9h18M9 20v-6h6v6"/>'),
    box: P('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>'),
    truck: P('<path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'),
    globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>'),
    share: P('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
    chart: P('<path d="M3 3v18h18"/><path d="M7 15v3M11 11v7M15 8v10M19 5v13"/>'),
    coin: P('<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>'),
    pdf: P('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/>'),
    info: P('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    zoom: P('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>'),
    play: P('<path d="m7 4 13 8-13 8z"/>'),
    plus: P('<path d="M12 5v14M5 12h14"/>'),
    arrow: P('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    help: P('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>'),
    door: P('<path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M14 12h.01"/>'),
    user: P('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>')
  };
  const icon = (n) => ICONS[n] || "";
  function fillIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });
  }

  /* ================= Utilitaires ================= */
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = (s = "") => String(s).replace(/<[^>]*>/g, " ");
  const norm = (s = "") => strip(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const getRayon = (id) => D.rayons.find((r) => r.id === Number(id));
  const getFiche = (ref) => FICHES.find((f) => f.ref === ref);
  const fichesOf = (rid) => FICHES.filter((f) => f.rayon === Number(rid));
  const paras = (arr = []) => (Array.isArray(arr) ? arr : [arr]).map((t) => `<p>${t}</p>`).join("");

  /* Tout le texte d'un bloc (y compris les modules), pour la recherche et le temps de lecture */
  function deepText(v) {
    if (v == null) return "";
    if (typeof v === "string") return /\.(jpg|png|svg)$/i.test(v) ? "" : v;
    if (typeof v === "number") return "";
    if (Array.isArray(v)) return v.map(deepText).join(" ");
    return Object.keys(v).filter((k) => !["t", "m", "src", "img", "icone", "id", "style", "actif", "credit"].includes(k))
      .map((k) => deepText(v[k])).join(" ");
  }
  const TEXT = {};
  FICHES.forEach((f) => { TEXT[f.ref] = [f.ref, f.titre, f.titreRapport, f.description, deepText(f.contenu), (f.sources || []).join(" ")].join(" "); });
  function readingTime(f) {
    if (typeof f.lecture === "number" && f.lecture > 0) return f.lecture;
    const words = strip(deepText(f.contenu)).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }
  const fmtTime = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}` : `${m} min`);

  /* Images : agrandissement au clic ; une image manquante est remplacée par un visuel neutre */
  window.metroImgFail = function (img) {
    const next = (img.dataset.fallback || "").split("|").filter(Boolean);
    if (next.length) {
      img.dataset.fallback = next.slice(1).join("|");
      img.src = next[0];
      return;
    }
    const ph = document.createElement("div");
    ph.className = "ph " + (img.className || "");
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", img.alt || "Illustration");
    ph.innerHTML = `<span class="logo__mark">METRO</span>`;
    img.replaceWith(ph);
  };
  const img = (src, alt = "", cls = "", zoom = false, cap = "") =>
    `<img src="${esc(src)}" alt="${esc(strip(alt))}" class="${cls}${zoom ? " zoomable" : ""}" loading="lazy" decoding="async"${zoom ? ` data-cap="${esc(strip(cap || alt))}" tabindex="0" role="button" aria-label="Agrandir : ${esc(strip(cap || alt))}"` : ""} onerror="metroImgFail(this)">`;

  /* ================= Sauvegarde locale (localStorage) ================= */
  const KEY = "metro-ingredients-marque-v2";
  const EMPTY = { cart: [], fav: [], read: [], visited: [], last: null, reading: false };
  let S;
  try { S = Object.assign({}, EMPTY, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = Object.assign({}, EMPTY); }
  ["cart", "fav", "read", "visited"].forEach((k) => { S[k] = (S[k] || []).filter((r) => getFiche(r)); });
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* navigation privée */ }
    updateHeader();
  }
  const has = (list, ref) => S[list].includes(ref);
  function toggle(list, ref, force) {
    const on = force !== undefined ? force : !has(list, ref);
    S[list] = S[list].filter((r) => r !== ref);
    if (on) S[list].push(ref);
    save();
    return on;
  }
  const byOrder = (refs) => FICHES.filter((f) => refs.includes(f.ref));
  const pct = () => Math.round((S.read.length / FICHES.length) * 100);

  /* ================= En-tête ================= */
  function updateHeader() {
    const cart = byOrder(S.cart);
    $("#cart-count").textContent = cart.length;
    $("#cart-time").textContent = fmtTime(cart.reduce((t, f) => t + readingTime(f), 0));
    $("#fav-count").textContent = S.fav.length;
    $("#progress-count").textContent = `${S.read.length}/${FICHES.length}`;
    document.body.classList.toggle("reading", !!S.reading);
    $("#reading-toggle").setAttribute("aria-pressed", String(!!S.reading));
  }

  function buildChrome() {
    const promo = $("#promo");
    let i = 0;
    const showPromo = () => { promo.innerHTML = `<span>${esc(D.bandeaux[i % D.bandeaux.length])}</span>`; i++; };
    showPromo();
    if (D.bandeaux.length > 1) setInterval(showPromo, 6000);

    $("#burger").innerHTML = icon("menu");
    $("#search-btn").innerHTML = icon("search");
    $("#menu-list").innerHTML = [
      `<li><a href="#/">Accueil</a></li>`,
      ...D.rayons.map((r) => `<li><a href="#/rayon/${r.id}" title="Rayon ${r.id} – ${esc(r.nom)}"><span class="menu__num">${r.id}</span><span class="menu__full">${esc(r.nom)}</span><span class="menu__short">${esc(["", "Fruits et légumes", "Épicerie", "Produits frais", "Matériel pro"][r.id] || r.nom)}</span></a></li>`),
      `<li><a href="#/plan"><span data-icon="map"></span>Plan du magasin</a></li>`,
      `<li><a href="#/sommaire">Sommaire</a></li>`,
      `<li class="menu__checkout-li"><a href="#/caisse" class="menu__checkout"><span data-icon="cart"></span>Passage en caisse</a></li>`
    ].join("");
    $("#footer-slogan").textContent = D.meta.slogan;
    $("#footer-author").textContent = `${D.meta.edition} · ${D.meta.auteur} – ${D.meta.formation} · ${D.meta.cours}`;
    $("#footer-mention").textContent = D.meta.mention;
    $$(".js-pdf").forEach((a) => (a.href = D.meta.pdf));
    $("#footer-rayons").innerHTML = D.rayons.map((r) => `<li><a href="#/rayon/${r.id}">Rayon ${r.id} – ${esc(r.nom)}</a></li>`).join("");
    fillIcons();
  }
  function setMenu(open) {
    $("#menu").classList.toggle("is-open", open);
    $("#burger").setAttribute("aria-expanded", String(open));
    $("#burger").innerHTML = icon(open ? "x" : "menu");
  }

  /* ================= Recherche ================= */
  function search(q) {
    const t = norm(q).trim();
    if (!t) return FICHES.slice();
    const terms = t.split(/\s+/);
    return FICHES.map((f) => {
      const title = norm(`${f.ref} ${f.titre} ${f.titreRapport}`);
      const all = norm(TEXT[f.ref]);
      let score = 0;
      for (const w of terms) {
        if (!all.includes(w)) return null;
        score += title.includes(w) ? 5 : 1;
      }
      return { f, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).map((x) => x.f);
  }
  function initSearch() {
    const input = $("#search-input");
    const box = $("#search-suggest");
    const hide = () => { box.hidden = true; input.setAttribute("aria-expanded", "false"); };
    input.addEventListener("input", () => {
      const q = input.value.trim();
      if (!q) return hide();
      const res = search(q).slice(0, 6);
      box.innerHTML = res.length
        ? res.map((f) => `<a role="option" href="#/produit/${f.ref}" class="suggest__item">
              <span class="suggest__ref">${f.ref}</span><span>${esc(f.titre)}</span><small>${fmtTime(readingTime(f))}</small></a>`).join("") +
          `<a class="suggest__all" href="#/catalogue?q=${encodeURIComponent(q)}">Voir tous les résultats (${search(q).length})</a>`
        : `<p class="suggest__empty">Aucune référence trouvée pour « ${esc(q)} ».</p>`;
      box.hidden = false;
      input.setAttribute("aria-expanded", "true");
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide();
      if (e.key === "ArrowDown") { const first = $("a", box); if (first && !box.hidden) { e.preventDefault(); first.focus(); } }
    });
    box.addEventListener("keydown", (e) => {
      const items = $$("a", box);
      const i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < items.length - 1) { e.preventDefault(); items[i + 1].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? items[i - 1] : input).focus(); }
      if (e.key === "Escape") { hide(); input.focus(); }
    });
    box.addEventListener("click", hide);
    document.addEventListener("click", (e) => { if (!e.target.closest(".search")) hide(); });
    $("#search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      hide();
      location.hash = `#/catalogue?q=${encodeURIComponent(input.value.trim())}`;
    });
  }

  /* ================= Composants de catalogue ================= */
  function priceTag(f, big) {
    return `<div class="price${big ? " price--big" : ""}">
      <span class="price__time"><span data-icon="clock"></span><strong>${readingTime(f)}</strong> min</span>
      <span class="price__label">de lecture · <s>prix</s> 0,00 €</span>
    </div>`;
  }
  function cartBtn(f, cls = "") {
    const on = has("cart", f.ref);
    return `<button class="btn btn--cart ${cls}${on ? " is-in" : ""}" data-action="cart" data-ref="${f.ref}" aria-pressed="${on}">
      <span data-icon="${on ? "check" : "cart"}"></span><span>${on ? "Dans le panier" : "Ajouter au panier"}</span></button>`;
  }
  function favBtn(f, cls = "") {
    const on = has("fav", f.ref);
    return `<button class="fav ${cls}${on ? " is-on" : ""}" data-action="fav" data-ref="${f.ref}" aria-pressed="${on}"
      aria-label="${on ? "Retirer des favoris" : "Ajouter aux favoris"} : ${esc(f.titre)}" title="${on ? "Retirer des favoris" : "Ajouter aux favoris"}"><span data-icon="heart"></span></button>`;
  }
  function statusBadge(f) {
    if (has("read", f.ref)) return `<span class="card__status is-read"><span data-icon="check"></span>Lue</span>`;
    if (has("visited", f.ref)) return `<span class="card__status is-seen"><span data-icon="eye"></span>Consultée</span>`;
    return "";
  }
  const hasModule = (f) => f.contenu.some((b) => b && b.t === "mod");
  /* Image de carte : photo commerciale locale, puis la même photo en ligne, puis l'illustration de la fiche */
  function cardImg(item, alt) {
    const c = item.cardImage;
    if (!c) return img(item.detailImage, alt, "card__img");
    const chain = c.url || "";
    return `<img src="${esc(c.src || c.url)}" alt="${esc(c.alt || strip(alt))}" class="card__img" loading="lazy" decoding="async" data-fallback="${esc(chain)}" onerror="metroImgFail(this)">`;
  }
  /* Photo principale de la fiche détaillée : la même que la carte produit */
  function productPhoto(f) {
    const c = f.cardImage;
    if (!c) return img(f.detailImage, f.titre, "", true, f.titre);
    const cap = `${c.alt} – ${c.credit}`;
    const chain = c.url || "";
    return `<img src="${esc(c.src || c.url)}" alt="${esc(c.alt)}" class="zoomable" decoding="async" data-cap="${esc(cap)}" tabindex="0" role="button" aria-label="Agrandir : ${esc(c.alt)}" data-fallback="${esc(chain)}" onerror="metroImgFail(this)">
      <p class="product__credit">${esc(c.credit)}</p>`;
  }
  function card(f) {
    return `<article class="card${has("read", f.ref) ? " is-read" : ""}" data-ref="${f.ref}">
      <div class="card__media">
        <a href="#/produit/${f.ref}" tabindex="-1" aria-hidden="true">${cardImg(f, f.titre)}</a>
        ${statusBadge(f)}
        ${favBtn(f, "card__fav")}
      </div>
      <div class="card__body">
        <h3 class="card__title"><a href="#/produit/${f.ref}">${esc(f.titre)}</a></h3>
        <p class="card__desc">${f.description}</p>
        <div class="card__foot">
          ${priceTag(f)}
          <div class="card__actions">
            <a class="btn btn--outline" href="#/produit/${f.ref}">Découvrir le produit</a>
            ${cartBtn(f)}
          </div>
        </div>
      </div>
    </article>`;
  }
  const grid = (list) => list.length
    ? `<div class="grid">${list.map(card).join("")}</div>`
    : `<div class="empty"><span data-icon="search"></span><p>Aucune référence ne correspond à votre sélection.</p><a class="btn btn--blue" href="#/catalogue">Voir toutes les références</a></div>`;

  /* ================= Blocs de contenu ================= */
  function figure(src, cap, credit, cls = "") {
    return `<figure class="figure ${cls}">${img(src, cap, "", true, cap)}
      <figcaption>${cap ? `<span>${cap}</span>` : ""}${credit ? `<small>${esc(credit)}</small>` : ""}<span class="figure__zoom" aria-hidden="true">${icon("zoom")} Agrandir</span></figcaption></figure>`;
  }
  function table(head, rows, caption, note, cls = "") {
    return `<figure class="table-wrap ${cls}">${caption ? `<figcaption>${caption}</figcaption>` : ""}
      <div class="table-scroll"><table>
      ${head ? `<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>` : ""}
      <tbody>${rows.map((l) => `<tr>${l.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody>
      </table></div>${note ? `<p class="table-note">${note}</p>` : ""}</figure>`;
  }
  function renderBlocks(blocks = [], ctx = {}) {
    return blocks.map((b, i) => {
      if (typeof b === "string") return `<p>${b}</p>`;
      switch (b.t) {
        case "h": return `<h3 class="article__h">${b.x}</h3>`;
        case "quote": return `<blockquote class="pullquote"><p>${b.x}</p></blockquote>`;
        case "box": return `<aside class="box">${b.titre ? `<h4>${b.titre}</h4>` : ""}<p>${b.x}</p></aside>`;
        case "note": return `<p class="note"><span data-icon="info"></span><span>${b.x}</span></p>`;
        case "list": { const tag = b.ordered ? "ol" : "ul"; return `<${tag}>${b.items.map((x) => `<li>${x}</li>`).join("")}</${tag}>`; }
        case "tiles": return `<div class="tiles">${b.items.map((it) => `<div class="tile"><span class="tile__n">${it.n}</span><strong>${it.titre}</strong>${it.x ? `<p>${it.x}</p>` : ""}</div>`).join("")}</div>`;
        case "table": return table(b.head, b.rows, b.caption, b.note);
        case "stats": return `<div class="stats${b.style ? " stats--" + b.style : ""}">${b.items.map((s) => `<div class="stat-tile"><strong>${s.v}</strong><span>${s.l}</span>${s.d ? `<small>${s.d}</small>` : ""}</div>`).join("")}</div>${b.note ? `<p class="note note--warn"><span data-icon="info"></span><span>${b.note}</span></p>` : ""}`;
        case "jalons": return `<div class="jalons">${b.items.map((j) => `<div class="jalon"><span class="jalon__date">${j.date}</span><span>${j.x}</span></div>`).join("")}</div>`;
        case "img": return figure(b.src, b.cap, b.credit, b.side ? "figure--side" : "");
        case "carousel": return carousel(b.items);
        case "mod": {
          const M = MODS[b.m];
          if (!M) return "";
          if (ctx.static) return `<div class="mod-static">${M.all(b)}</div>`;
          return `<div class="mod" data-mod="${b.m}" data-key="${ctx.ref}|${i}">
              <div class="mod__ui">${M.ui(b, ctx)}</div>
              <div class="mod__all" hidden>${M.all(b)}</div>
              <button class="mod__toggle" data-action="mod-all" aria-expanded="false"><span data-icon="list"></span><span>Afficher tout le contenu en texte</span></button>
            </div>`;
        }
        default: return "";
      }
    }).join("");
  }
  function carousel(items) {
    return `<div class="carousel" data-carousel>
      <div class="carousel__track">${items.map((it, i) => `<figure class="carousel__slide${i === 0 ? " is-active" : ""}" aria-hidden="${i !== 0}">
        ${img(it.src, it.cap, "", true, it.cap)}<figcaption>${it.cap}${it.credit ? ` <small>${esc(it.credit)}</small>` : ""}</figcaption></figure>`).join("")}</div>
      <div class="carousel__nav">
        <button class="icon-btn" data-car="-1" aria-label="Image précédente">${icon("left")}</button>
        <span class="carousel__dots">${items.map((_, i) => `<button class="carousel__dot${i === 0 ? " is-active" : ""}" data-dot="${i}" aria-label="Image ${i + 1}"></button>`).join("")}</span>
        <button class="icon-btn" data-car="1" aria-label="Image suivante">${icon("right")}</button>
      </div></div>`;
  }

  /* ================= Modules interactifs ================= */
  const dl = (rows) => `<dl class="static">${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
  const panelHint = (t) => `<p class="mod__hint">${t}</p>`;
  const dateBadge = (date) => `<div class="date-visual" aria-hidden="true"><span>METRO</span><strong>${date}</strong></div>`;

  const MODS = {
    /* 1.2 Frise chronologique */
    frise: {
      ui: (b) => `<div class="frise">
        <div class="frise__line" role="tablist" aria-label="Étapes de l'histoire de METRO">
          ${b.etapes.map((e, i) => `<button role="tab" class="frise__dot" data-i="${i}" aria-selected="false"><span>${e.date}</span></button>`).join("")}
        </div>
        <div class="frise__panel" aria-live="polite"></div>
        <div class="mod__nav">
          <button class="icon-btn" data-step="-1" aria-label="Étape précédente">${icon("left")}</button>
          <span class="frise__count"></span>
          <button class="icon-btn" data-step="1" aria-label="Étape suivante">${icon("right")}</button>
        </div></div>`,
      all: (b) => `<ol class="frise-static">${b.etapes.map((e) => `<li><strong>${e.date} – ${e.titre}</strong><br>${e.x}</li>`).join("")}</ol>`,
      mount(m, b) {
        let cur = 0;
        const dots = $$(".frise__dot", m);
        const show = (i) => {
          cur = (i + b.etapes.length) % b.etapes.length;
          const e = b.etapes[cur];
          dots.forEach((d, k) => { d.classList.toggle("is-active", k === cur); d.classList.toggle("is-past", k < cur); d.setAttribute("aria-selected", k === cur); d.tabIndex = k === cur ? 0 : -1; });
          $(".frise__panel", m).innerHTML = `<div class="frise__media">${e.img ? img(e.img, e.cap || e.titre, "frise__img" + (e.fit === "contain" ? " is-contain" : ""), true, e.cap).replace("<img ", `<img style="object-position:${e.pos || "50% 50%"}" `) : dateBadge(e.date)}</div>
            <div class="frise__text"><span class="frise__date">${e.date}</span><h4>${e.titre}</h4><p>${e.x}</p>${e.cap ? `<p class="frise__cap">${e.cap}</p>` : ""}</div>`;
          $(".frise__count", m).textContent = `Étape ${cur + 1} / ${b.etapes.length}`;
        };
        dots.forEach((d) => d.addEventListener("click", () => show(+d.dataset.i)));
        $$("[data-step]", m).forEach((x) => x.addEventListener("click", () => show(cur + +x.dataset.step)));
        $(".frise__line", m).addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight") { show(cur + 1); dots[cur].focus(); }
          if (e.key === "ArrowLeft") { show(cur - 1); dots[cur].focus(); }
        });
        show(0);
      }
    },

    /* 1.3 Le schéma du récit */
    recit: {
      ui: () => `<div class="recit">
        <div class="recit__role recit__role--hero"><span class="recit__tag">Le héros</span><strong>Le professionnel indépendant</strong><p>Un savoir-faire, une ambition, la volonté de développer son activité.</p></div>
        <div class="recit__arrow" aria-hidden="true">${icon("arrow")}<span>fournit les ressources</span></div>
        <div class="recit__role recit__role--ally"><span class="recit__tag">L'allié</span><strong>METRO</strong><p>Fournit les ressources nécessaires à sa réussite.</p></div>
      </div>`,
      all: () => dl([["Le héros", "Le professionnel indépendant : un savoir-faire, une ambition, la volonté de développer son activité."], ["L'allié", "METRO : fournit les ressources nécessaires à sa réussite."]])
    },

    /* 1.4 ADN : six piliers en cercle */
    ring: {
      ui: (b) => `<div class="ring">
        <div class="ring__wheel">
          <div class="ring__core"><strong>${b.centre}</strong><span>${b.sous}</span></div>
          ${b.items.map((p, i) => `<button class="ring__pill" style="--i:${i};--n:${b.items.length}" data-i="${i}" aria-pressed="false"><span class="ring__n">${p.n}</span><span>${p.titre}</span></button>`).join("")}
        </div>
        <div class="mod__panel ring__panel" aria-live="polite">${panelHint("Cliquez sur l'un des six piliers pour afficher son explication.")}</div>
      </div>`,
      all: (b) => dl(b.items.map((p) => [`${p.n}. ${p.titre}`, paras(p.x)])),
      mount: (m, b) => select(m, ".ring__pill", ".ring__panel", (i) => `<span class="mod__kicker">Pilier ${b.items[i].n}</span><h4>${b.items[i].titre}</h4>${paras(b.items[i].x)}`)
    },

    /* Onglets (1.5 plateforme, 2.1 leviers, 2.8 rhétorique) */
    tabs: {
      ui: (b) => `<div class="tabsmod tabsmod--${b.style || "default"}">
        <div class="tabsmod__list" role="tablist">${b.items.map((it, i) => `<button role="tab" class="tabsmod__tab" data-i="${i}" aria-selected="false"><span class="tabsmod__n">${i + 1}</span>${it.label}</button>`).join("")}</div>
        <div class="tabsmod__panel" role="tabpanel" aria-live="polite"></div></div>`,
      all: (b) => b.head
        ? table(b.head, b.items.map((it) => [it.label, it.x.join(" ")]))
        : b.items.map((it) => `<h4>${it.titre || it.label}</h4>${paras(it.x)}${it.quote ? `<blockquote class="pullquote"><p>${it.quote}</p></blockquote>` : ""}`).join(""),
      mount(m, b) {
        const tabs = $$(".tabsmod__tab", m);
        const show = (i) => {
          tabs.forEach((t, k) => { t.classList.toggle("is-active", k === i); t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
          const it = b.items[i];
          $(".tabsmod__panel", m).innerHTML = `<div class="tabsmod__content${it.img ? " has-img" : ""}">
            <div>${b.head ? `<span class="mod__kicker">${b.head[0]}</span>` : ""}<h4>${it.titre || it.label}</h4>${paras(it.x)}
            ${it.quote ? `<blockquote class="pullquote"><p>${it.quote}</p></blockquote>` : ""}</div>
            ${it.img ? figure(it.img, it.cap, "Visuel fourni par l'auteur du rapport") : ""}</div>`;
          fillIcons(m);
        };
        tabs.forEach((t) => t.addEventListener("click", () => show(+t.dataset.i)));
        $(".tabsmod__list", m).addEventListener("keydown", (e) => {
          const i = tabs.findIndex((t) => t.classList.contains("is-active"));
          if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); const n = (i + 1) % tabs.length; show(n); tabs[n].focus(); }
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); const n = (i - 1 + tabs.length) % tabs.length; show(n); tabs[n].focus(); }
        });
        show(0);
      }
    },

    /* 1.6 Prisme de Kapferer */
    kapferer: {
      ui(b) {
        const cx = 160, cy = 160, R = 140;
        const start = { physique: 210, personnalite: 270, culture: 330, mentalisation: 30, reflet: 90, relation: 150 };
        const pt = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
        const segs = b.items.map((f, i) => {
          const a = start[f.id] ?? i * 60;
          const [x1, y1] = pt(a), [x2, y2] = pt(a + 60), [lx, ly] = pt(a + 30, R * 0.62);
          const label = f.nom.replace(/^(Le |La |L')/, "");
          return `<g class="kap__seg" tabindex="0" role="button" data-i="${i}" aria-label="Facette : ${label}">
            <path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} Z"/>
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${label}</text></g>`;
        }).join("");
        return `<div class="kap">
          <div class="kap__figure">
            <span class="kap__axis kap__axis--top">Émetteur – marque construite</span>
            <span class="kap__axis kap__axis--left">Extériorisation</span>
            <svg viewBox="0 0 320 320" class="kap__svg" role="group" aria-label="Prisme d'identité de Kapferer appliqué à METRO">${segs}<circle cx="160" cy="160" r="30" fill="#ffdf00" stroke="#fff" stroke-width="3"/><text x="160" y="161" text-anchor="middle" dominant-baseline="middle" class="kap__center">METRO</text></svg>
            <span class="kap__axis kap__axis--right">Intériorisation</span>
            <span class="kap__axis kap__axis--bottom">Récepteur – marque perçue</span>
          </div>
          <div class="mod__panel kap__panel" aria-live="polite">${panelHint("Cliquez sur l'une des six facettes du prisme.")}</div></div>`;
      },
      all: (b) => dl(b.items.map((k) => [`${k.n}. ${k.nom}`, paras(k.x)])),
      mount: (m, b) => select(m, ".kap__seg", ".kap__panel", (i) => `<span class="mod__kicker">Facette ${b.items[i].n}</span><h4>${b.items[i].nom}</h4>${paras(b.items[i].x)}`)
    },

    /* 1.7 Persona : fiche client */
    persona: {
      ui: (b) => `<div class="persona">
        <div class="persona__card">
          <div class="persona__head">
            <div class="persona__avatar" aria-hidden="true">${b.initiale}</div>
            <div><span class="persona__badge">${b.mention}</span><h4>${b.nom}</h4>${b.profil.map((p) => `<p>${p}</p>`).join("")}</div>
            <div class="persona__card-id" aria-hidden="true"><span>Carte client</span><strong>PRO</strong></div>
          </div>
          <div class="persona__grid">${b.rows.map(([k, v], i) => `<button class="persona__item" data-i="${i}" aria-pressed="false"><span>${k}</span><p>${v}</p></button>`).join("")}</div>
        </div></div>`,
      all: (b) => `<p><strong>${b.nom}</strong> – ${b.mention}<br>${b.profil.join("<br>")}</p>` + table(b.head, b.rows.map((r) => r.slice(0, 2))),
      mount(m) {
        $$(".persona__item", m).forEach((x) => x.addEventListener("click", () => {
          const on = x.getAttribute("aria-pressed") !== "true";
          $$(".persona__item", m).forEach((y) => { y.classList.remove("is-active"); y.setAttribute("aria-pressed", "false"); });
          if (on) { x.classList.add("is-active"); x.setAttribute("aria-pressed", "true"); }
        }));
      }
    },

    /* 1.8 Positionnement qualitatif */
    positionnement: {
      ui: (b) => {
        const liens = { "Offre étendue": ["1.1", "2.5"], "Expertise professionnelle": ["1.4", "2.7"], "Services complémentaires": ["2.3", "2.11"] };
        return `<div class="pos">
          <svg viewBox="0 0 400 330" class="pos__svg" role="group" aria-label="Carte de positionnement qualitative de METRO">
            <polygon points="200,40 50,280 350,280" class="pos__tri"/>
            <line x1="200" y1="175" x2="200" y2="40" class="pos__ray"/><line x1="200" y1="175" x2="50" y2="280" class="pos__ray"/><line x1="200" y1="175" x2="350" y2="280" class="pos__ray"/>
            ${[[200, 40], [50, 280], [350, 280]].map(([x, y], i) => `<g class="pos__node" tabindex="0" role="button" data-i="${i}" aria-label="${b.dims[i]}"><circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${i === 0 ? y - 32 : y + 42}" text-anchor="middle">${b.dims[i]}</text></g>`).join("")}
            <circle cx="200" cy="175" r="44" class="pos__metro"/><text x="200" y="181" text-anchor="middle" class="pos__metro-t">${b.centre}</text>
          </svg>
          <div class="mod__panel pos__panel" aria-live="polite" data-liens='${esc(JSON.stringify(liens))}'>${panelHint("Cliquez sur une dimension du positionnement.")}</div></div>`;
      },
      all: (b) => `<p>${b.centre} combine trois dimensions : ${b.dims.join(", ")}.</p>`,
      mount(m, b) {
        const liens = JSON.parse($(".pos__panel", m).dataset.liens);
        select(m, ".pos__node", ".pos__panel", (i) => {
          const d = b.dims[i];
          return `<span class="mod__kicker">Dimension ${i + 1} sur 3</span><h4>${d}</h4>
            <p>METRO possède un positionnement qui combine plusieurs dimensions : une offre étendue, une expertise professionnelle et des services complémentaires.</p>
            <p class="mod__links">Voir aussi dans le magasin : ${liens[d].map((r) => `<a href="#/produit/${r}">Réf. ${r} ${esc(getFiche(r).titre)}</a>`).join(" · ")}</p>`;
        });
      }
    },

    /* 1.9 et 3.2 Comparateur à deux colonnes */
    compare: {
      ui: (b) => `<div class="cmp">
        <div class="cmp__switch" role="group" aria-label="Choisir la vue">
          <button class="chip is-on" data-view="both">Comparer</button>
          <button class="chip" data-view="a">${b.a}</button>
          <button class="chip" data-view="b">${b.b}</button>
        </div>
        <div class="cmp__grid" data-view="both">
          <div class="cmp__head cmp__a">${b.a}</div><div class="cmp__vs" aria-hidden="true">VS</div><div class="cmp__head cmp__b">${b.b}</div>
          ${b.rows.map((r, i) => `${b.labels ? `<div class="cmp__label">${b.labels[i]}</div>` : ""}<div class="cmp__cell cmp__a">${r[0]}</div><div class="cmp__mid" aria-hidden="true">${icon("arrow")}</div><div class="cmp__cell cmp__b">${r[1]}</div>`).join("")}
        </div></div>`,
      all: (b) => table(["", b.a, b.b], b.rows.map((r, i) => [b.labels ? b.labels[i] : String(i + 1), r[0], r[1]])),
      mount(m) {
        $$(".cmp__switch .chip", m).forEach((c) => c.addEventListener("click", () => {
          $$(".cmp__switch .chip", m).forEach((x) => x.classList.toggle("is-on", x === c));
          $(".cmp__grid", m).dataset.view = c.dataset.view;
        }));
      }
    },

    /* 2.2 Les trois âges des codes : graphique théorique */
    ages: {
      ui: (b) => `<div class="ages">
        <svg viewBox="0 0 600 240" class="ages__svg" role="group" aria-label="Évolution théorique des codes, sans données quantitatives">
          <defs><marker id="arr" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#003b70"/></marker></defs>
          <line x1="30" y1="200" x2="580" y2="200" stroke="#003b70" stroke-width="2" marker-end="url(#arr)"/>
          <text x="575" y="228" text-anchor="end" class="ages__axis">Évolution des codes</text>
          <path d="M30 60 C 150 70, 200 150, 290 185" class="ages__curve ages__curve--1"/>
          <path d="M110 190 C 190 40, 330 40, 430 170" class="ages__curve ages__curve--2"/>
          <path d="M330 195 C 420 170, 500 90, 570 50" class="ages__curve ages__curve--3"/>
          ${b.items.map((it, i) => `<g class="ages__zone" tabindex="0" role="button" data-i="${i}" aria-label="Codes ${it.label}"><rect x="${30 + i * 183}" y="10" width="180" height="186" rx="6"/><text x="${120 + i * 183}" y="30" text-anchor="middle">${it.label}</text></g>`).join("")}
        </svg>
        <div class="mod__panel ages__panel" aria-live="polite">${panelHint("Cliquez sur une catégorie de codes : résiduels, dominants ou émergents.")}</div></div>`,
      all: (b) => b.items.map((it) => `<h4>${it.titre}</h4>${paras(it.x)}${it.box ? `<aside class="box"><p>${it.box}</p></aside>` : ""}${it.quote ? `<blockquote class="pullquote"><p>${it.quote}</p></blockquote>` : ""}`).join(""),
      mount: (m, b) => select(m, ".ages__zone", ".ages__panel", (i) => {
        const it = b.items[i];
        return `<span class="mod__kicker">Codes ${it.label.toLowerCase()}</span><h4>${it.titre}</h4>${paras(it.x)}${it.box ? `<aside class="box"><p>${it.box}</p></aside>` : ""}${it.quote ? `<blockquote class="pullquote"><p>${it.quote}</p></blockquote>` : ""}`;
      })
    },

    /* Cartes (2.3 codes, 2.5 marques, 2.7 ethos, 4.2 recommandations) */
    cards: {
      ui: (b) => `<div class="mcards mcards--${b.style}">${b.items.map((it) => `<article class="mcard">
        ${it.visuel ? `<div class="mcard__visual"><strong>${it.visuel}</strong><span>${it.sous}</span></div>` : ""}
        <div class="mcard__body">${it.tag ? `<span class="mcard__tag">${it.tag}</span>` : ""}<h4>${it.titre}</h4>${paras(it.x)}</div></article>`).join("")}</div>`,
      all: (b) => b.items.map((it) => `<h4>${it.tag ? it.tag + " – " : ""}${it.titre}</h4>${paras(it.x)}`).join("")
    },

    /* 2.4 Analyse du logo (reconstitution schématique) */
    logo: {
      ui: (b) => `<div class="logo-an">
        <div class="logo-an__stage">
          <div class="logo-an__logo" data-zone="">
            <button class="logo-an__z logo-an__z--jaune" data-i="1" aria-label="Le jaune"></button>
            <div class="logo-an__word">
              ${"METRO".split("").map((l) => `<span>${l}</span>`).join("")}
              <button class="logo-an__z logo-an__z--typo" data-i="3" aria-label="La typographie"></button>
            </div>
            <button class="logo-an__z logo-an__z--bleu" data-i="0" aria-label="Le bleu"></button>
            <button class="logo-an__z logo-an__z--contraste" data-i="2" aria-label="Le contraste"></button>
          </div>
          <div class="logo-an__sizes" aria-hidden="true"><span class="logo__mark" style="font-size:1.4rem">METRO</span><span class="logo__mark" style="font-size:.95rem">METRO</span><span class="logo__mark" style="font-size:.6rem">METRO</span></div>
          <p class="logo-an__legal">Reconstitution schématique non officielle, réalisée pour l'analyse.</p>
        </div>
        <div class="logo-an__side">
          <div class="logo-an__list" role="group" aria-label="Éléments du logo">${b.zones.map((z, i) => `<button class="chip" data-i="${i}" aria-pressed="false">${z.nom}</button>`).join("")}</div>
          <div class="mod__panel logo-an__panel" aria-live="polite">${panelHint("Cliquez sur une zone du logo ou sur un élément de la liste.")}</div>
        </div></div>`,
      all: (b) => dl(b.zones.map((z) => [z.nom, z.x])),
      mount(m, b) {
        const logo = $(".logo-an__logo", m);
        select(m, ".logo-an__z, .logo-an__list .chip", ".logo-an__panel", (i) => {
          logo.dataset.zone = b.zones[i].id;
          $(".logo-an__stage", m).classList.toggle("show-sizes", b.zones[i].id === "lisibilite");
          return `<span class="mod__kicker">Analyse sémiologique</span><h4>${b.zones[i].nom}</h4><p>${b.zones[i].x}</p>`;
        });
      }
    },

    /* 2.6 Les voix de METRO */
    voix: {
      ui: (b) => `<div class="voix"><div class="voix__core"><strong>${b.centre}</strong><span>${b.sous}</span></div>
        <ul class="voix__list">${b.items.map((v) => `<li><span data-icon="user"></span>${v}</li>`).join("")}</ul></div>`,
      all: (b) => `<p><strong>${b.centre}</strong> (${b.sous}) – ${b.items.join(", ")}.</p>`
    },

    /* 2.9 Signatures */
    signatures: {
      ui: (b) => `<div class="signatures">${b.items.map((s) => `<div class="signature"><span class="signature__mark">METRO</span><p>${s}</p></div>`).join("")}</div>`,
      all: (b) => `<ul>${b.items.map((s) => `<li>${s}</li>`).join("")}</ul>`
    },

    /* 2.10 Lieux d'expression */
    lieux: {
      ui: (b) => `<div class="lieux">${b.items.map((l) => `<div class="lieu"><span class="lieu__icon" data-icon="${l.icone}"></span><span class="lieu__n">${l.n}</span><h4>${l.titre}</h4><p>${l.x}</p></div>`).join("")}</div>`,
      all: (b) => dl(b.items.map((l) => [`${l.n}. ${l.titre}`, l.x]))
    },

    /* 3.1 Valeurs culturelles */
    valeurs: {
      ui: (b) => `<div class="valeurs"><span>${b.intro}</span>${b.items.map((v) => `<span class="valeur">${v}</span>`).join("")}</div>`,
      all: (b) => `<p>${b.intro} : ${b.items.join(", ")}.</p>`
    },

    /* 3.3 à 3.6 Les quatre méthodes */
    methodes: {
      ui: (b) => `<nav class="methodes" aria-label="Les quatre méthodes de contenu de marque">
        ${D.methodes.map((mt, i) => `<a class="methode${mt.ref === b.actif ? " is-active" : ""}" href="#/produit/${mt.ref}"${mt.ref === b.actif ? ' aria-current="page"' : ""}>
          <span class="methode__n">${i + 1}</span><strong>${mt.nom}</strong><small>Réf. ${mt.ref}</small><span class="methode__ex">${mt.exemple}</span></a>`).join("")}
      </nav>`,
      all: () => table(["Méthode", "Définition", "Exemple du rapport"], D.methodes.map((mt) => [`${mt.nom} (${mt.ref})`, mt.x, mt.exemple]))
    },

    /* 3.7 Canaux de marque */
    canaux: {
      ui: (b) => `<div class="hub">
        <div class="hub__wheel">
          <div class="hub__core"><span data-icon="user"></span><strong>${b.centre}</strong></div>
          ${b.items.map((c, i) => `<button class="hub__node" style="--i:${i};--n:${b.items.length}" data-i="${i}" aria-pressed="false"><span data-icon="${c.icone}"></span><span>${c.label}</span></button>`).join("")}
        </div>
        <div class="mod__panel hub__panel" aria-live="polite">${panelHint("Cliquez sur un canal pour afficher son rôle.")}</div></div>`,
      all: (b) => dl(b.items.map((c) => [c.label, paras(c.x)])),
      mount: (m, b) => select(m, ".hub__node", ".hub__panel", (i) => `<span class="mod__kicker">Canal ${i + 1} sur ${b.items.length}</span><h4>${b.items[i].label}</h4>${paras(b.items[i].x)}`)
    },

    /* 3.8 POES */
    poes: {
      ui: (b) => `<div class="poes">
        <div class="poes__grid">${b.items.map((p, i) => `<button class="poes__q poes__q--${p.lettre}" data-i="${i}" aria-pressed="false"><span class="poes__l">${p.lettre}</span><span>${p.label}</span></button>`).join("")}</div>
        <div class="mod__panel poes__panel" aria-live="polite">${panelHint("Cliquez sur une catégorie de médias.")}</div></div>`,
      all: (b) => dl(b.items.map((p) => [`${p.lettre} · ${p.label}`, p.x])),
      mount: (m, b) => select(m, ".poes__q", ".poes__panel", (i) => `<span class="mod__kicker">${b.items[i].lettre} · Modèle POES</span><h4>${b.items[i].label}</h4><p>${b.items[i].x}</p>`)
    },

    /* 3.9 Série documentaire (interface de streaming) */
    serie: {
      ui: (b, ctx) => `<div class="serie">
        <div class="serie__hero">
          <span class="serie__badge">Proposition stratégique · non diffusée</span>
          <p class="serie__brand">METRO <span>présente</span></p>
          <h4>${b.titre}</h4>
          <p class="serie__meta"><span>${b.format}</span><span>5 étapes</span><span>5 à 10 min par épisode</span></p>
          <div class="serie__btns">
            <button class="btn btn--yellow" data-serie="play">${icon("play")}<span>Découvrir les étapes</span></button>
            <button class="btn btn--ghost" data-action="fav" data-ref="${ctx.ref}">${icon("plus")}<span>${has("fav", ctx.ref) ? "Dans ma liste" : "Ajouter à ma liste"}</span></button>
          </div>
        </div>
        <p class="serie__mention">${b.mention}</p>
        <h5 class="serie__row-title">Le parcours de l'entrepreneur</h5>
        <div class="serie__row" role="tablist">${b.etapes.map((e, i) => `<button class="serie__ep" role="tab" data-i="${i}" aria-selected="false"><span class="serie__thumb"><b>${i + 1}</b>${icon("play")}</span><span class="serie__ep-t">Étape ${i + 1}</span><span>${e}</span></button>`).join("")}</div>
        <div class="mod__panel serie__panel" aria-live="polite">${panelHint("Sélectionnez une étape du parcours.")}</div>
      </div>`,
      all: (b) => `<p><strong>${b.titre}</strong> – ${b.mention}</p><ol>${b.etapes.map((e) => `<li>${e}</li>`).join("")}</ol>`,
      mount(m, b) {
        select(m, ".serie__ep", ".serie__panel", (i) => `<span class="mod__kicker">Étape ${i + 1} sur ${b.etapes.length}</span><h4>${b.etapes[i]}</h4>
          <p>Chaque entrepreneur serait suivi à travers plusieurs étapes : la création de son projet, la recherche de financements, le choix des fournisseurs, la gestion des coûts et l'ouverture de son établissement.</p>
          <p>METRO interviendrait comme un partenaire capable d'apporter des conseils, des produits et des solutions.</p>`);
        $("[data-serie=play]", m).addEventListener("click", () => { const f = $(".serie__ep", m); f.click(); f.focus(); });
      }
    },

    /* 3.10 Tableau de bord */
    dashboard: {
      ui: (b) => `<div class="dash">
        <div class="dash__bar"><span data-icon="chart"></span><strong>Tableau de bord de la performance des contenus</strong><small>Catégories d'indicateurs proposées dans le rapport – aucun résultat chiffré</small></div>
        <div class="dash__grid">${b.rows.map(([c, ind, ic]) => `<div class="dash__tile"><span class="dash__icon" data-icon="${ic}"></span><span class="dash__cat">${c}</span><p>${ind}</p><span class="dash__val" aria-hidden="true">— —</span></div>`).join("")}</div></div>`,
      all: (b) => table(b.head, b.rows.map((r) => r.slice(0, 2)))
    },

    /* 4.1 SWOT */
    swot: {
      ui: (b) => {
        const Q = [["forces", "Forces", "Interne · positif"], ["faiblesses", "Faiblesses", "Interne · négatif"], ["opportunites", "Opportunités", "Externe · positif"], ["menaces", "Menaces", "Externe · négatif"]];
        return `<div class="swot">
          <div class="swot__filters" role="group" aria-label="Mettre en avant un quadrant">
            <button class="chip is-on" data-q="all">Tout afficher</button>${Q.map(([k, n]) => `<button class="chip" data-q="${k}">${n}</button>`).join("")}
          </div>
          <div class="swot__grid">${Q.map(([k, n, s]) => `<section class="swot__q swot__q--${k}" data-q="${k}" tabindex="0" aria-label="${n}">
            <h4><span class="swot__letter">${n[0]}</span>${n} <small>${s}</small></h4>
            <ul>${b[k].map((it) => `<li>${it}</li>`).join("")}</ul><span class="swot__count">${b[k].length} éléments</span></section>`).join("")}
          </div></div>`;
      },
      all: (b) => dl([["Forces", "forces"], ["Faiblesses", "faiblesses"], ["Opportunités", "opportunites"], ["Menaces", "menaces"]].map(([n, k]) => [n, `<ul>${b[k].map((i) => `<li>${i}</li>`).join("")}</ul>`])),
      mount(m) {
        const pick = (q) => {
          $$(".swot__filters .chip", m).forEach((x) => x.classList.toggle("is-on", x.dataset.q === q));
          $$(".swot__q", m).forEach((x) => { x.classList.toggle("is-dim", q !== "all" && x.dataset.q !== q); x.classList.toggle("is-focus", x.dataset.q === q); });
        };
        $$(".swot__filters .chip", m).forEach((c) => c.addEventListener("click", () => pick(c.dataset.q)));
        $$(".swot__q", m).forEach((x) => {
          x.addEventListener("click", () => pick(x.classList.contains("is-focus") ? "all" : x.dataset.q));
          x.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); x.click(); } });
        });
      }
    },

    /* 4.3 Projet Alderia Distribution */
    alderia: {
      ui: (b) => `<div class="alderia">
        <div class="alderia__card"><span class="alderia__kicker">Mon projet entrepreneurial</span><strong>${b.projet}</strong><p>${b.objet}</p></div>
        <div class="alderia__flow" aria-hidden="true"><span class="logo__mark">METRO</span>${icon("arrow")}<span class="alderia__pill">7 enseignements</span>${icon("arrow")}<span class="alderia__pill alderia__pill--dark">${b.projet}</span></div>
      </div>`,
      all: (b) => `<p><strong>${b.projet}</strong> : ${b.objet}.</p>`
    },
    transfert: {
      ui: (b) => `<div class="transfert">
        <div class="transfert__head"><span>${b.head[0]}</span><span></span><span>${b.head[1]}</span></div>
        ${b.rows.map((r, i) => `<div class="transfert__row" tabindex="0"><span class="transfert__a"><b>${i + 1}</b>${r[0]}</span><span class="transfert__arrow" aria-hidden="true">${icon("arrow")}</span><span class="transfert__b">${r[1]}</span></div>`).join("")}
      </div>`,
      all: (b) => table(b.head, b.rows)
    }
  };

  /* Sélection exclusive dans un module (boutons data-i + panneau) */
  function select(m, sel, panel, html) {
    const items = $$(sel, m);
    const act = (i) => {
      items.forEach((x) => {
        const on = +x.dataset.i === i;
        x.classList.toggle("is-active", on);
        if (x.hasAttribute("aria-pressed")) x.setAttribute("aria-pressed", on);
        if (x.hasAttribute("aria-selected")) x.setAttribute("aria-selected", on);
      });
      $(panel, m).innerHTML = html(i);
      fillIcons($(panel, m));
    };
    items.forEach((x) => {
      x.addEventListener("click", () => act(+x.dataset.i));
      if (x.tagName !== "BUTTON") x.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(+x.dataset.i); } });
    });
  }

  function mountAll(root) {
    $$(".mod", root).forEach((m) => {
      const [ref, i] = m.dataset.key.split("|");
      const f = getFiche(ref);
      const b = f && f.contenu[+i];
      const M = b && MODS[b.m];
      if (M && M.mount) M.mount(m, b);
    });
    $$("[data-carousel]", root).forEach((c) => {
      const slides = $$(".carousel__slide", c), dots = $$(".carousel__dot", c);
      let cur = 0;
      const show = (i) => {
        cur = (i + slides.length) % slides.length;
        slides.forEach((s, k) => { s.classList.toggle("is-active", k === cur); s.setAttribute("aria-hidden", k !== cur); });
        dots.forEach((d, k) => d.classList.toggle("is-active", k === cur));
      };
      $$("[data-car]", c).forEach((x) => x.addEventListener("click", () => show(cur + +x.dataset.car)));
      dots.forEach((d) => d.addEventListener("click", () => show(+d.dataset.dot)));
    });
  }

  /* ================= Visionneuse d'images ================= */
  function openLightbox(el) {
    const lb = $("#lightbox");
    $("#lightbox-img").src = el.getAttribute("src");
    $("#lightbox-img").alt = el.alt;
    $("#lightbox-cap").textContent = el.dataset.cap || el.alt || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb._back = el;
    $("#lightbox-close").focus();
  }
  function closeLightbox() {
    const lb = $("#lightbox");
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lb._back) lb._back.focus();
  }

  /* ================= Pages ================= */
  const pageHead = (title, sub = "", crumbs = []) => `
    <div class="page-head"><div class="container">
      <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a>${crumbs.map((c) => ` <span>›</span> ${c}`).join("")}</nav>
      <h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}
    </div></div>`;

  function progressBox() {
    const n = S.read.length, t = FICHES.length, p = pct();
    const last = S.last && getFiche(S.last);
    return `<div class="progress-box">
      <div class="progress-box__head"><strong>Votre progression : ${n}/${t} fiches lues</strong><span>${p} %</span></div>
      <div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="Progression de lecture"><span style="width:${p}%"></span></div>
      <div class="progress-box__rayons">${D.rayons.map((r) => {
        const fs = fichesOf(r.id), k = fs.filter((f) => has("read", f.ref)).length;
        return `<a href="#/rayon/${r.id}">Rayon ${r.id} <b>${k}/${fs.length}</b></a>`;
      }).join("")}</div>
      ${last ? `<a class="btn btn--yellow btn--sm" href="#/produit/${last.ref}">Reprendre : ${last.ref} ${esc(last.titre)}</a>` : `<a class="btn btn--yellow btn--sm" href="#/produit/1.1">Commencer par la fiche 1.1</a>`}
    </div>`;
  }

  function storeMap() {
    const zone = (r) => {
      const fs = fichesOf(r.id);
      const read = fs.filter((f) => has("read", f.ref)).length;
      const inCart = fs.filter((f) => has("cart", f.ref)).length;
      return `<a class="map__zone map__zone--${r.id}" href="#/rayon/${r.id}" aria-label="Rayon ${r.id} ${esc(r.nom)} : ${read} fiches lues sur ${fs.length}">
        <span class="map__shelves" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="map__icon" data-icon="${r.icone}"></span>
        <span class="map__num">Rayon ${r.id} · ${fs.length} réf.</span>
        <strong>${esc(r.nom)}</strong><em>${esc(r.theme)}</em>
        <span class="map__stats">${read}/${fs.length} lues${inCart ? ` · ${inCart} au panier` : ""}</span>
      </a>`;
    };
    return `<div class="map" role="navigation" aria-label="Plan interactif du magasin">
      <div class="map__wall" aria-hidden="true">Halle METRO · Les ingrédients d'une marque forte</div>
      ${D.rayons.map(zone).join("")}
      <a class="map__desk map__desk--entry" href="#/introduction"><span class="map__here">Vous êtes ici</span><span data-icon="door"></span><strong>Entrée et accueil</strong><em>Introduction et problématique</em></a>
      <a class="map__desk map__desk--service" href="#/sources"><span data-icon="help"></span><strong>Service client</strong><em>Bibliographie et sources</em></a>
      <a class="map__desk map__desk--checkout" href="#/caisse"><span data-icon="receipt"></span><strong>Caisses</strong><em>Ticket et conclusion</em></a>
    </div>`;
  }

  const sortSelect = (tri, query) => `<label class="sort">Trier par
    <select id="sort-select">
      <option value="ordre"${tri === "ordre" ? " selected" : ""}>${query ? "Pertinence" : "Référence (ordre du rapport)"}</option>
      ${query ? `<option value="ref"${tri === "ref" ? " selected" : ""}>Référence</option>` : ""}
      <option value="court"${tri === "court" ? " selected" : ""}>Temps de lecture croissant</option>
      <option value="long"${tri === "long" ? " selected" : ""}>Temps de lecture décroissant</option>
    </select></label>`;
  function sortList(list, tri) {
    const l = list.slice();
    if (tri === "ref") l.sort((a, b) => FICHES.indexOf(a) - FICHES.indexOf(b));
    if (tri === "court") l.sort((a, b) => readingTime(a) - readingTime(b) || FICHES.indexOf(a) - FICHES.indexOf(b));
    if (tri === "long") l.sort((a, b) => readingTime(b) - readingTime(a) || FICHES.indexOf(a) - FICHES.indexOf(b));
    return l;
  }

  const FILTERS = [["tous", "Toutes"], ["nonlues", "Non lues"], ["lues", "Lues"], ["consultees", "Consultées"], ["favoris", "Favoris"], ["panier", "Dans le panier"], ["interactif", "Interactives"]];
  function applyFilter(list, f) {
    switch (f) {
      case "lues": return list.filter((x) => has("read", x.ref));
      case "nonlues": return list.filter((x) => !has("read", x.ref));
      case "consultees": return list.filter((x) => has("visited", x.ref) || has("read", x.ref));
      case "favoris": return list.filter((x) => has("fav", x.ref));
      case "panier": return list.filter((x) => has("cart", x.ref));
      case "interactif": return list.filter(hasModule);
      default: return list;
    }
  }
  const filterBar = (cur, url) => `<div class="chips chips--status" role="group" aria-label="Filtrer par statut">
    ${FILTERS.map(([k, n]) => `<a class="chip${cur === k ? " is-on" : ""}" href="${url(k)}"${cur === k ? ' aria-current="true"' : ""}>${n}</a>`).join("")}</div>`;

  const introBlock = () => `
    <div class="intro">
      <p class="intro__kicker">${esc(D.meta.surtitre)}</p>
      <h2>${esc(D.introduction.titre)} <small>${esc(D.introduction.sousTitre)}</small></h2>
      <figure class="problematique"><span class="problematique__label">Problématique</span><blockquote><p>${D.introduction.problematique}</p></blockquote></figure>
      <div class="article">${renderBlocks(D.introduction.contenu)}</div>
      <div class="axes">${D.introduction.axes.map((a, i) => `<a class="axe" href="#/rayon/${i + 1}"><span class="axe__n">${a.n}</span><strong>${a.titre}</strong><span>${a.x}</span></a>`).join("")}</div>
      <p class="intro__sign">${esc(D.meta.signature)} · ${esc(D.meta.mentionRapport)}</p>
    </div>`;

  const PAGES = {
    home() {
      const vedettes = FICHES.filter((f) => f.miseEnAvant);
      return `
      <section class="hero" style="background-image:url('${esc(D.meta.heroImage)}')">
        <div class="hero__shade"></div>
        <div class="container hero__inner">
          <span class="hero__badge">${esc(D.meta.edition)}</span>
          <h1>Les ingrédients<br>d'une <mark>marque forte</mark></h1>
          <p class="hero__slogan">${esc(D.meta.slogan)}</p>
          <p class="hero__author">Rapport de ${esc(D.meta.auteur)} · ${esc(D.meta.formation)} · ${esc(D.meta.cours)}</p>
          <div class="hero__cta">
            <a class="btn btn--yellow btn--lg" href="#/plan">Entrer dans le magasin</a>
            <a class="btn btn--ghost btn--lg" href="#/sommaire">Sommaire classique</a>
            <a class="btn btn--ghost btn--lg js-pdf" href="${esc(D.meta.pdf)}" download>${icon("pdf")}Rapport PDF</a>
          </div>
          <ul class="hero__facts"><li><strong>4</strong> rayons</li><li><strong>${FICHES.length}</strong> références</li><li><strong>0,00 €</strong> le panier</li></ul>
        </div>
      </section>

      <div class="usp"><div class="container usp__inner">
        <span><span data-icon="store"></span>4 rayons stratégiques</span><span><span data-icon="clock"></span>Prix = temps de lecture</span>
        <span><span data-icon="heart"></span>Favoris et progression sauvegardés</span><span><span data-icon="receipt"></span>Ticket de caisse imprimable</span>
      </div></div>

      <section class="container section">
        <div class="welcome">
          <div class="welcome__card"><span class="welcome__kicker">Bienvenue, client professionnel</span><p>${esc(D.accueil)}</p>
            <div class="welcome__steps"><span>1. Entrée</span><span>2. Rayons</span><span>3. Fiches produits</span><span>4. Panier</span><span>5. Caisse</span></div></div>
          ${progressBox()}
        </div>
      </section>

      <section class="container section" id="introduction">${introBlock()}</section>

      <section class="section section--grey">
        <div class="container">
          <div class="section__head"><h2>Nos quatre rayons stratégiques</h2><a href="#/catalogue">Toutes les références ›</a></div>
          <div class="rayons">${D.rayons.map((r) => `<a class="rayon-card" href="#/rayon/${r.id}">
              <div class="rayon-card__media">${cardImg(r, "Rayon " + r.nom)}</div>
              <div class="rayon-card__body"><span class="rayon-card__num"><span data-icon="${r.icone}"></span>Rayon ${r.id} · Partie ${r.id}</span>
                <h3>${esc(r.nom)}</h3><p class="rayon-card__theme">${esc(r.theme)}</p><p>${esc(r.partie)} · ${fichesOf(r.id).length} références</p></div></a>`).join("")}
          </div>
        </div>
      </section>

      <section class="container section">
        <div class="promo-band"><span data-icon="star"></span><div><strong>Sélection de la semaine</strong><p>Les notions mises en avant par nos chefs de rayon.</p></div><a class="btn btn--blue btn--sm" href="#/catalogue?f=interactif">Voir les fiches interactives</a></div>
        ${grid(vedettes)}
      </section>

      <section class="section section--grey">
        <div class="container">
          <div class="section__head"><h2>Plan du magasin</h2><a href="#/plan">Ouvrir le plan ›</a></div>
          ${storeMap()}
        </div>
      </section>

      <section class="container section">
        <div class="cta-band">
          <div><h2>Vous préférez une lecture académique ?</h2><p>Retrouvez le rapport dans son ordre d'origine, avec sa numérotation complète, ou téléchargez le PDF original.</p></div>
          <div class="cta-band__btns"><a class="btn btn--yellow" href="#/sommaire">Ouvrir le sommaire</a><a class="btn btn--ghost js-pdf" href="${esc(D.meta.pdf)}" download>Télécharger le PDF</a><a class="btn btn--ghost" href="#/rapport">Imprimer le rapport</a></div>
        </div>
      </section>`;
    },

    rayon(id, q) {
      const r = getRayon(id);
      if (!r) return PAGES.notfound();
      const fs = fichesOf(r.id);
      const filtre = q.get("f") || "tous";
      const tri = q.get("tri") || "ordre";
      const list = sortList(applyFilter(fs, filtre), tri);
      const read = fs.filter((f) => has("read", f.ref)).length;
      const url = (o) => { const p = new URLSearchParams({ f: filtre, tri, ...o }); if (p.get("f") === "tous") p.delete("f"); if (p.get("tri") === "ordre") p.delete("tri"); return `#/rayon/${r.id}${p.toString() ? "?" + p : ""}`; };
      return `
      <section class="rayon-banner">
        <div class="container rayon-banner__inner">
          <div>
            <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a> <span>›</span> <a href="#/plan">Plan du magasin</a> <span>›</span> Rayon ${r.id}</nav>
            <span class="rayon-banner__num"><span data-icon="${r.icone}"></span>Rayon ${r.id} · Partie ${r.id} – ${esc(r.partie)}</span>
            <h1>${esc(r.nom)}</h1>
            <p class="rayon-banner__theme">${esc(r.theme)}</p>
            <div class="bar bar--light" role="progressbar" aria-valuenow="${read}" aria-valuemin="0" aria-valuemax="${fs.length}" aria-label="Fiches lues dans ce rayon"><span style="width:${(read / fs.length) * 100}%"></span></div>
            <small>${read}/${fs.length} fiches lues dans ce rayon</small>
          </div>
          <div class="rayon-banner__sign">${cardImg(r, "Rayon " + r.nom)}</div>
        </div>
      </section>
      <div class="container section">
        <div class="tabs">${D.rayons.map((x) => `<a href="#/rayon/${x.id}" class="${x.id === r.id ? "is-on" : ""}">Rayon ${x.id} – ${esc(x.nom)}</a>`).join("")}</div>
        ${r.intro.length ? `<div class="part-intro"><h2>Partie ${r.id} – ${esc(r.partie)}</h2>${paras(r.intro)}</div>` : `<div class="part-intro"><h2>Partie ${r.id} – ${esc(r.partie)}</h2><p>${esc(r.description)}</p></div>`}
        <div class="filters">${filterBar(filtre, (f) => url({ f }))}${sortSelect(tri)}</div>
        <p class="count">${list.length} référence${list.length > 1 ? "s" : ""}</p>
        ${grid(list)}
      </div>`;
    },

    catalogue(_, q) {
      const query = q.get("q") || "";
      const rayon = q.get("r") || "";
      const filtre = q.get("f") || "tous";
      const tri = q.get("tri") || "ordre";
      let list = search(query);
      if (rayon) list = list.filter((f) => f.rayon === +rayon);
      list = applyFilter(list, filtre);
      list = tri === "ordre" && !query ? sortList(list, "ref") : sortList(list, tri);
      const url = (o) => {
        const p = new URLSearchParams({ q: query, r: rayon, f: filtre, tri, ...o });
        [...p.keys()].forEach((k) => { if (!p.get(k) || p.get(k) === "tous" || (k === "tri" && p.get(k) === "ordre")) p.delete(k); });
        return `#/catalogue${p.toString() ? "?" + p : ""}`;
      };
      $("#search-input").value = query;
      return `${pageHead(query ? `Résultats pour « ${esc(query)} »` : "Toutes les références", `${list.length} fiche${list.length > 1 ? "s" : ""} trouvée${list.length > 1 ? "s" : ""}`, ["Catalogue"])}
      <div class="container section">
        <div class="chips" role="group" aria-label="Filtrer par rayon">
          <a class="chip${!rayon ? " is-on" : ""}" href="${url({ r: "" })}">Tous les rayons</a>
          ${D.rayons.map((r) => `<a class="chip${+rayon === r.id ? " is-on" : ""}" href="${url({ r: r.id })}">${r.id}. ${esc(r.nom)}</a>`).join("")}
        </div>
        <div class="filters">${filterBar(filtre, (f) => url({ f }))}${sortSelect(tri, query)}</div>
        ${grid(list)}
      </div>`;
    },

    produit(ref) {
      const f = getFiche(ref);
      if (!f) return PAGES.notfound();
      if (!has("visited", ref)) S.visited.push(ref);
      S.last = ref;
      save();
      const r = getRayon(f.rayon);
      const i = FICHES.indexOf(f);
      const prev = FICHES[i - 1], next = FICHES[i + 1];
      const read = has("read", ref);
      return `
      <div class="container section product-page">
        <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a> <span>›</span> <a href="#/rayon/${r.id}">Rayon ${r.id} – ${esc(r.nom)}</a> <span>›</span> Réf. ${f.ref}</nav>
        <div class="product">
          <div class="product__media">${productPhoto(f)}</div>
          <div class="product__info">
            <p class="product__ref"><span class="product__shelf">Rayon ${r.id} – ${esc(r.nom)}</span> Réf. ${f.ref}</p>
            <h1>${esc(f.titre)}</h1>
            <p class="product__desc">${f.description}</p>
            ${priceTag(f, true)}
            <div class="product__btns">${cartBtn(f, "btn--lg")}${favBtn(f, "fav--lg")}</div>
            <div class="product__btns2">
              <button class="btn btn--outline btn--read${read ? " is-read" : ""}" data-action="read" data-ref="${f.ref}" aria-pressed="${read}"><span data-icon="check"></span><span>${read ? "Fiche lue" : "Marquer comme lue"}</span></button>
              <a class="btn btn--outline" href="#/rayon/${r.id}"><span data-icon="left"></span><span>Retour au rayon</span></a>
            </div>
            <ul class="product__specs">
              <li><span>Référence du rapport</span>${f.ref}</li>
              <li><span>Partie</span>${r.id} – ${esc(r.partie)}</li>
              <li><span>Temps de lecture</span>${readingTime(f)} min</li>
              <li><span>Statut</span>${read ? "Lue" : has("visited", ref) ? "Consultée" : "Nouvelle"}</li>
            </ul>
          </div>
        </div>

        <article class="article product__content">
          <h2 class="product__h2"><span class="product__num">${f.ref}</span> ${esc(f.titreRapport || f.titre)}</h2>
          ${renderBlocks(f.contenu, { ref: f.ref })}
          ${(f.sources || []).length ? `<section class="product__sources"><h3>Sources</h3><ul>${f.sources.map((s) => `<li>${s}</li>`).join("")}</ul><a href="#/sources">Bibliographie complète ›</a></section>` : ""}
          <div class="product__end">
            <button class="btn ${read ? "btn--outline is-read" : "btn--blue"}" data-action="read" data-ref="${f.ref}" aria-pressed="${read}"><span data-icon="check"></span><span>${read ? "Fiche lue" : "J'ai lu cette fiche"}</span></button>
            ${cartBtn(f)}
            <a class="btn btn--outline" href="#/rayon/${r.id}">Retour au rayon ${r.id}</a>
          </div>
        </article>

        <nav class="pager" aria-label="Fiches précédente et suivante">
          ${prev ? `<a class="pager__prev" href="#/produit/${prev.ref}"><span data-icon="left"></span><span><small>Fiche précédente</small>${prev.ref} ${esc(prev.titre)}</span></a>` : `<a class="pager__prev" href="#/introduction"><span data-icon="left"></span><span><small>Retour à</small>l'introduction</span></a>`}
          ${next ? `<a class="pager__next" href="#/produit/${next.ref}"><span><small>Fiche suivante</small>${next.ref} ${esc(next.titre)}</span><span data-icon="right"></span></a>`
            : `<a class="pager__next" href="#/caisse"><span><small>Fin du parcours</small>Passer en caisse</span><span data-icon="right"></span></a>`}
        </nav>
      </div>`;
    },

    panier() {
      const list = byOrder(S.cart);
      const time = list.reduce((t, f) => t + readingTime(f), 0);
      return `${pageHead("Mon panier de connaissances", `${list.length} notion${list.length > 1 ? "s" : ""} sélectionnée${list.length > 1 ? "s" : ""}`, ["Panier"])}
      <div class="container section cart">
        <div class="cart__list">
          ${list.length ? `<div class="cart__th"><span>Article</span><span>Temps</span><span></span></div>` + list.map((f) => `<div class="cart__row">
              <a href="#/produit/${f.ref}" class="cart__thumb" tabindex="-1" aria-hidden="true">${cardImg(f, f.titre)}</a>
              <div class="cart__info"><span class="cart__ref">Réf. ${f.ref} · Rayon ${f.rayon}${has("read", f.ref) ? " · <b>lue</b>" : ""}</span>
                <a href="#/produit/${f.ref}">${esc(f.titre)}</a><small>${esc(getRayon(f.rayon).nom)}</small></div>
              <div class="cart__time">${readingTime(f)} min</div>
              <button class="icon-btn" data-action="cart" data-ref="${f.ref}" aria-label="Retirer ${esc(f.titre)} du panier" title="Retirer"><span data-icon="trash"></span></button>
            </div>`).join("")
            : `<div class="empty"><span data-icon="cart"></span><p>Votre panier est vide.</p><a class="btn btn--blue" href="#/rayon/1">Parcourir les rayons</a></div>`}
        </div>
        <aside class="cart__summary">
          <h2>Récapitulatif</h2>
          <dl><dt>Références</dt><dd>${list.length}</dd><dt>Temps de lecture</dt><dd>${fmtTime(time)}</dd><dt>Livraison du savoir</dt><dd>Offerte</dd></dl>
          <p class="cart__total"><span>Total</span><strong>0,00 €</strong></p>
          <a class="btn btn--yellow btn--block" href="#/caisse">Passer en caisse</a>
          ${list.length ? `<button class="btn btn--outline btn--block" data-action="empty-cart">Vider le panier</button>` : ""}
        </aside>
      </div>`;
    },

    favoris() {
      const list = byOrder(S.fav);
      return `${pageHead("Mes favoris", `${list.length} fiche${list.length > 1 ? "s" : ""} mise${list.length > 1 ? "s" : ""} de côté`, ["Favoris"])}
      <div class="container section">${list.length ? grid(list)
        : `<div class="empty"><span data-icon="heart"></span><p>Aucun favori pour l'instant. Cliquez sur le cœur d'une fiche pour l'ajouter.</p><a class="btn btn--blue" href="#/catalogue">Voir les références</a></div>`}</div>`;
    },

    plan() {
      return `${pageHead("Plan du magasin", "Choisissez un emplacement : l'accueil, un rayon, le service client ou les caisses.", ["Plan du magasin"])}
      <div class="container section">${storeMap()}<div class="section">${progressBox()}</div></div>`;
    },

    introduction() {
      return `${pageHead("Entrée et accueil", "Introduction et problématique du rapport.", ["Introduction"])}
      <div class="container section">${introBlock()}
      <nav class="pager"><a class="pager__prev" href="#/plan"><span data-icon="map"></span><span><small>Retour au</small>plan du magasin</span></a><a class="pager__next" href="#/rayon/1"><span><small>Premier rayon</small>Rayon 1 – Fruits et légumes</span><span data-icon="right"></span></a></nav></div>`;
    },

    conclusion() {
      return `${pageHead(esc(D.conclusion.titre), "", ["Conclusion"])}
      <div class="container section"><article class="article">${renderBlocks(D.conclusion.contenu)}</article>
      <p><a class="btn btn--yellow" href="#/caisse">Passer en caisse</a></p></div>`;
    },

    sommaire() {
      const item = (href, num, title, f) =>
        `<li><a href="${href}"><span class="toc__num">${num}</span><span class="toc__title">${title}</span>${f ? `<span class="toc__time">${readingTime(f)} min</span>` : ""}${f && has("read", f.ref) ? `<span class="toc__read" title="Lue"><span data-icon="check"></span></span>` : ""}</a></li>`;
      return `${pageHead("Sommaire", "Lecture académique classique, dans l'ordre et avec la numérotation du rapport.", ["Sommaire"])}
      <div class="container section toc-page">
        <ol class="toc">
          ${item("#/introduction", "", esc(D.introduction.titre))}
          ${D.rayons.map((r) => `<li class="toc__part"><a href="#/rayon/${r.id}"><span class="toc__num">Partie ${r.id}</span><span class="toc__title">${esc(r.partie)} <small>Rayon ${esc(r.nom)} – ${esc(r.theme)}</small></span></a>
            <ol>${fichesOf(r.id).map((f) => item(`#/produit/${f.ref}`, f.ref, esc(f.titreRapport || f.titre), f)).join("")}</ol></li>`).join("")}
          ${item("#/conclusion", "", esc(D.conclusion.titre))}
          ${item("#/sources", "", "Sources et bibliographie")}
        </ol>
        <aside>${progressBox()}
          <a class="btn btn--outline btn--block" href="#/rapport"><span data-icon="print"></span>Imprimer le rapport complet</a>
          <a class="btn btn--outline btn--block js-pdf" href="${esc(D.meta.pdf)}" download><span data-icon="pdf"></span>Télécharger le PDF original</a></aside>
      </div>`;
    },

    sources() {
      return `${pageHead("Service client – Sources et bibliographie", "Toutes les références citées dans le rapport, et les crédits des illustrations du site.", ["Sources"])}
      <div class="container section">
        <article class="article">
          <h2>Sources et bibliographie</h2>
          ${table(D.bibliographie.head, D.bibliographie.rows)}
          <h2>Sources par fiche</h2>
          <div class="src-grid">${FICHES.map((f) => `<div class="src-item"><a href="#/produit/${f.ref}"><b>${f.ref}</b> ${esc(f.titre)}</a><ul>${(f.sources || []).map((s) => `<li>${s}</li>`).join("")}</ul></div>`).join("")}</div>
          <h2>Crédits des illustrations</h2>
          <p>Les illustrations proviennent de deux origines : les visuels fournis par l'auteur du rapport, et des illustrations originales (SVG) créées pour ce site. La liste complète, fichier par fichier, se trouve dans <a href="sources.json" target="_blank" rel="noopener">sources.json</a>.</p>
          <div id="credits-list" class="credits"></div>
          <h2>Document original</h2>
          <p><a class="btn btn--blue js-pdf" href="${esc(D.meta.pdf)}" download><span data-icon="pdf"></span>Télécharger le rapport PDF (41 pages)</a></p>
        </article>
      </div>`;
    },

    caisse() {
      const sel = byOrder(S.cart);
      const seen = byOrder([...new Set([...S.visited, ...S.read])]);
      const readL = byOrder(S.read);
      const tSel = sel.reduce((t, f) => t + readingTime(f), 0);
      const now = new Date();
      const date = now.toLocaleDateString("fr-FR") + " " + now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
      const line = (f) => `<li><span>${f.ref} ${esc(f.titre)}</span><span>${readingTime(f)} min</span></li>`;
      const empty = (t) => `<li><span>${t}</span><span>–</span></li>`;
      return `${pageHead("Passage en caisse", "Le récapitulatif de votre parcours dans le magasin.", ["Caisses"])}
      <div class="container section checkout">
        <div class="checkout__stats">
          <div class="stat"><strong>${sel.length}</strong><span>notions sélectionnées</span></div>
          <div class="stat"><strong>${seen.length}</strong><span>notions consultées</span></div>
          <div class="stat"><strong>${readL.length}</strong><span>notions lues</span></div>
          <div class="stat"><strong>${FICHES.length}</strong><span>références au catalogue</span></div>
          <div class="stat"><strong>${fmtTime(tSel)}</strong><span>temps de lecture du panier</span></div>
          <div class="stat"><strong>${pct()} %</strong><span>de progression</span></div>
        </div>

        <div class="checkout__grid">
          <div class="ticket" id="ticket">
            <div class="ticket__head"><span class="logo__mark">METRO</span>
              <p>Les ingrédients d'une marque forte<br>${esc(D.meta.edition)}</p><p class="ticket__meta">Caisse 01 · ${date}</p></div>
            <p class="ticket__sec">Notions sélectionnées (panier)</p>
            <ul class="ticket__lines">${sel.length ? sel.map(line).join("") : empty("Aucune notion au panier")}</ul>
            <p class="ticket__sec">Notions consultées</p>
            <ul class="ticket__lines">${seen.length ? seen.map(line).join("") : empty("Aucune fiche consultée")}</ul>
            <p class="ticket__sec">Notions marquées comme lues</p>
            <ul class="ticket__lines">${readL.length ? readL.map((f) => `<li><span>${f.ref} ${esc(f.titre)}</span><span>✓</span></li>`).join("") : empty("Aucune fiche lue")}</ul>
            <ul class="ticket__lines ticket__sum">
              <li><span>Références au catalogue</span><span>${FICHES.length}</span></li>
              <li><span>Articles au panier</span><span>${sel.length}</span></li>
              <li><span>Temps de lecture du panier</span><span>${fmtTime(tSel)}</span></li>
              <li><span>Progression</span><span>${pct()} %</span></li>
            </ul>
            <p class="ticket__total"><span>TOTAL</span><span>0,00 €</span></p>
            <p class="ticket__pay">Payé en curiosité · TVA sur le savoir : 0 %</p>
            <div class="ticket__barcode" aria-hidden="true"></div>
            <p class="ticket__thanks">${esc(D.remerciement)}</p>
            <p class="ticket__foot">${esc(D.meta.auteur)} – ${esc(D.meta.formation)}<br>Projet pédagogique non affilié à METRO</p>
          </div>
          <div class="checkout__side">
            <button class="btn btn--yellow btn--block btn--lg" data-action="print-ticket"><span data-icon="print"></span>Imprimer le ticket</button>
            <a class="btn btn--outline btn--block" href="#/panier">Modifier mon panier</a>
            <a class="btn btn--outline btn--block" href="#/rapport">Imprimer le rapport complet</a>
            <a class="btn btn--outline btn--block js-pdf" href="${esc(D.meta.pdf)}" download>Télécharger le PDF original</a>
          </div>
        </div>

        <article class="article checkout__conclusion" id="conclusion">
          <h2>${esc(D.conclusion.titre)}</h2>
          ${renderBlocks(D.conclusion.contenu)}
        </article>
        <div class="thanks"><span data-icon="star"></span><p>${esc(D.remerciement)}</p></div>
      </div>`;
    },

    rapport() {
      return `<div class="container section report">
        <div class="report__bar no-print">
          <p>Version complète du rapport, avec le contenu de tous les modules interactifs, prête à imprimer ou à enregistrer en PDF.</p>
          <button class="btn btn--yellow" data-action="print"><span data-icon="print"></span>Imprimer le rapport</button>
        </div>
        <header class="report__cover">
          <p>${esc(D.meta.surtitre)}</p>
          <span class="logo__mark">METRO</span>
          <h1>${esc(D.meta.nom)}</h1>
          <p>${esc(D.meta.slogan)}</p>
          <p>${esc(D.meta.auteur)} – ${esc(D.meta.formation)} – ${esc(D.meta.cours)}<br>${esc(D.meta.edition)}</p>
        </header>
        <article class="article">
          <h2>${esc(D.introduction.titre)}</h2>
          <blockquote class="pullquote"><p>${D.introduction.problematique}</p></blockquote>
          ${renderBlocks(D.introduction.contenu)}
          <ol>${D.introduction.axes.map((a) => `<li><strong>${a.titre}</strong> – ${a.x}</li>`).join("")}</ol>
          ${D.rayons.map((r) => `<h2 class="report__part">Partie ${r.id} – ${esc(r.partie)}</h2>${paras(r.intro)}
            ${fichesOf(r.id).map((f) => `<section class="report__fiche"><h3>${f.ref} ${esc(f.titreRapport || f.titre)}</h3>
              ${renderBlocks(f.contenu, { static: true })}
              ${(f.sources || []).length ? `<p class="report__src"><strong>Sources :</strong> ${f.sources.join(" ; ")}</p>` : ""}</section>`).join("")}`).join("")}
          <h2 class="report__part">${esc(D.conclusion.titre)}</h2>${renderBlocks(D.conclusion.contenu)}
          <h2>Sources et bibliographie</h2>${table(D.bibliographie.head, D.bibliographie.rows)}
        </article>
        <p class="report__mention">${esc(D.meta.mention)}</p>
      </div>`;
    },

    notfound() {
      return `${pageHead("Rayon introuvable", "Cette page n'existe pas.")}<div class="container section"><a class="btn btn--blue" href="#/">Retour à l'accueil</a></div>`;
    }
  };

  /* Crédits (sources.json), affichés sur la page Sources quand le fichier est accessible */
  function loadCredits() {
    const box = $("#credits-list");
    if (!box || !window.fetch) return;
    fetch("sources.json").then((r) => r.json()).then((list) => {
      box.innerHTML = table(["Fichier", "Section", "Origine", "Licence"], list.images.map((c) => [`<code>${esc(c.fichier)}</code>`, esc(c.section), esc(c.source), esc(c.licence)]));
    }).catch(() => { box.innerHTML = `<p class="note"><span data-icon="info"></span><span>Le détail des crédits est disponible dans le fichier sources.json du site.</span></p>`; fillIcons(box); });
  }

  /* ================= Routeur ================= */
  let lastPath = null;
  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [path, qs] = hash.split("?");
    const q = new URLSearchParams(qs || "");
    const [name, param] = path.split("/").map(decodeURIComponent);
    let html;
    if (!name) html = PAGES.home();
    else if (name === "rayon") html = PAGES.rayon(param, q);
    else if (name === "produit") html = PAGES.produit(param);
    else if (PAGES[name] && name !== "notfound") html = PAGES[name](param, q);
    else html = PAGES.notfound();

    app.innerHTML = html;
    fillIcons(app);
    mountAll(app);
    setMenu(false);
    if (name !== "catalogue") $("#search-input").value = "";
    if (name === "sources") loadCredits();

    $$("#menu-list a").forEach((a) => {
      const h = a.getAttribute("href").slice(2);
      const on = h === path || (name === "produit" && h === `rayon/${(getFiche(param) || {}).rayon}`) || (name === "rayon" && h === path.split("?")[0]);
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const sort = $("#sort-select");
    if (sort) sort.addEventListener("change", () => {
      const p = new URLSearchParams(qs || "");
      p.set("tri", sort.value);
      location.hash = `#/${path}?${p}`;
    });

    const f = name === "produit" && getFiche(param);
    const titles = { panier: "Panier", favoris: "Favoris", sommaire: "Sommaire", sources: "Sources", caisse: "Caisse", plan: "Plan du magasin", rapport: "Rapport complet", introduction: "Introduction", conclusion: "Conclusion", catalogue: "Catalogue", rayon: `Rayon ${param}` };
    document.title = f ? `${f.ref} ${f.titre} – METRO` : (titles[name] ? `${titles[name]} – ` : "") + D.meta.nom;
    const samePage = lastPath === path;
    if (!route.keepScroll && !samePage) window.scrollTo(0, 0);
    route.keepScroll = false;
    lastPath = path;
    if (!samePage) app.focus({ preventScroll: true });
    onScroll();
  }
  function refresh() {
    const y = window.scrollY;
    const a = document.activeElement;
    const focusSel = a && a.dataset && a.dataset.action && a.dataset.ref ? `[data-action="${a.dataset.action}"][data-ref="${a.dataset.ref}"]` : null;
    route.keepScroll = true;
    route();
    window.scrollTo(0, y);
    if (focusSel) { const el = $(focusSel, app); if (el) el.focus({ preventScroll: true }); }
  }

  /* ================= Animations et notifications ================= */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 2600);
  }
  function flyToCart(from) {
    const target = $("#cart-link"), badge = $("#cart-count");
    if (!from || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "fly";
    dot.style.left = `${a.left + a.width / 2}px`;
    dot.style.top = `${a.top + a.height / 2}px`;
    document.body.appendChild(dot);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = dot.animate([
      { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
      { transform: `translate(calc(${dx * 0.5}px - 50%), calc(${dy * 0.5 - 80}px - 50%)) scale(1.2)`, opacity: 1, offset: 0.5 },
      { transform: `translate(calc(${dx}px - 50%), calc(${dy}px - 50%)) scale(.4)`, opacity: 0.6 }
    ], { duration: 650, easing: "cubic-bezier(.5,0,.5,1)" });
    anim.onfinish = () => { dot.remove(); badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); };
  }

  /* ================= Actions (délégation des clics) ================= */
  let resetArmed = false;
  document.addEventListener("click", (e) => {
    const z = e.target.closest(".zoomable");
    if (z && !e.target.closest("#lightbox")) { openLightbox(z); return; }
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const ref = el.dataset.ref;
    const f = ref && getFiche(ref);
    switch (el.dataset.action) {
      case "cart": {
        const on = toggle("cart", ref);
        if (on) flyToCart(el);
        toast(on ? `<b>${ref} ${esc(f.titre)}</b> ajouté au panier` : `<b>${ref}</b> retiré du panier`);
        refresh();
        break;
      }
      case "fav": {
        const on = toggle("fav", ref);
        toast(on ? `Ajouté aux favoris : <b>${esc(f.titre)}</b>` : "Retiré des favoris");
        refresh();
        break;
      }
      case "read": {
        const on = toggle("read", ref);
        if (on && !has("visited", ref)) { S.visited.push(ref); save(); }
        toast(on ? `Fiche ${ref} marquée comme lue · ${S.read.length}/${FICHES.length}` : `Fiche ${ref} marquée comme non lue`);
        refresh();
        break;
      }
      case "mod-all": {
        const box = el.previousElementSibling;
        const open = box.hidden;
        box.hidden = !open;
        el.setAttribute("aria-expanded", String(open));
        $("span:last-child", el).textContent = open ? "Masquer la version texte" : "Afficher tout le contenu en texte";
        break;
      }
      case "empty-cart": S.cart = []; save(); toast("Panier vidé"); refresh(); break;
      case "print": window.print(); break;
      case "print-ticket":
        document.body.classList.add("print-ticket");
        window.print();
        setTimeout(() => document.body.classList.remove("print-ticket"), 500);
        break;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeLightbox(); setMenu(false); }
    const z = e.target.closest && e.target.closest(".zoomable");
    if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(z); }
  });

  function initGlobal() {
    $("#burger").addEventListener("click", () => setMenu(!$("#menu").classList.contains("is-open")));
    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    $("#reading-toggle").addEventListener("click", () => {
      S.reading = !S.reading;
      save();
      toast(S.reading ? "Mode lecture activé : les distractions sont masquées" : "Mode lecture désactivé");
    });
    const reset = $("#reset-btn");
    reset.addEventListener("click", () => {
      if (!resetArmed) {
        resetArmed = true;
        reset.textContent = "Confirmer : tout effacer ?";
        setTimeout(() => { resetArmed = false; reset.textContent = "Réinitialiser ma visite"; }, 4000);
        return;
      }
      resetArmed = false;
      S = Object.assign({}, EMPTY, { cart: [], fav: [], read: [], visited: [] });
      save();
      reset.textContent = "Réinitialiser ma visite";
      toast("Visite réinitialisée : panier, favoris et progression effacés");
      refresh();
    });
    window.addEventListener("afterprint", () => document.body.classList.remove("print-ticket"));
    window.addEventListener("beforeprint", () => $$(".mod__all").forEach((x) => x.removeAttribute("hidden")));
    window.addEventListener("afterprint", () => $$(".mod__toggle[aria-expanded=false]").forEach((t) => t.previousElementSibling.setAttribute("hidden", "")));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", route);
  }
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    $("#readbar").style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    $("#header").classList.toggle("is-scrolled", h.scrollTop > 40);
  }

  buildChrome();
  initSearch();
  initGlobal();
  updateHeader();
  route();
})();
