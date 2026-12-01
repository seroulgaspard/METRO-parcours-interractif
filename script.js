/* =====================================================================
   script.js — Interactions du site « METRO – Les ingrédients d'une marque forte »
   JavaScript natif, sans dépendance ni compilation (compatible GitHub Pages).
   Le contenu vient de data.js (SITE_DATA). La navigation utilise des
   adresses en « # » (ex. #/produit/1.6) : aucun serveur n'est nécessaire.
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

  /* ================= Icônes (SVG intégrés) ================= */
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
    sparkle: P('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>')
  };
  const icon = (n) => ICONS[n] || "";
  function fillIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => {
      if (!el.firstChild) el.innerHTML = icon(el.dataset.icon);
    });
  }

  /* ================= Utilitaires ================= */
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = (s = "") => String(s).replace(/<[^>]*>/g, " ");
  const norm = (s = "") =>
    strip(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const getRayon = (id) => D.rayons.find((r) => r.id === Number(id));
  const getFiche = (ref) => FICHES.find((f) => f.ref === ref);
  const fichesOf = (rid) => FICHES.filter((f) => f.rayon === Number(rid));

  function blockText(b) {
    if (typeof b === "string") return b;
    if (!b) return "";
    return [b.texte, b.titre, b.legende, b.auteur, (b.items || []).join(" "),
      (b.entetes || []).join(" "), (b.lignes || []).flat().join(" ")].filter(Boolean).join(" ");
  }
  function ficheText(f) {
    return [f.titre, f.description, ...(f.contenu || []).map(blockText), ...(f.sources || [])].join(" ");
  }
  /* Temps de lecture : valeur saisie, sinon 200 mots par minute */
  function readingTime(f) {
    if (typeof f.lecture === "number" && f.lecture > 0) return f.lecture;
    const words = strip((f.contenu || []).map(blockText).join(" ")).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }
  const fmtTime = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}` : `${m} min`);

  /* Image avec remplacement automatique si le fichier est absent */
  window.metroImgFail = function (img) {
    const ph = document.createElement("div");
    ph.className = "ph " + (img.className || "");
    ph.innerHTML = `<span data-icon="image"></span><strong>Image à ajouter</strong><code>${esc(img.getAttribute("src"))}</code>`;
    img.replaceWith(ph);
    fillIcons(ph);
  };
  const img = (src, alt = "", cls = "") =>
    `<img src="${esc(src)}" alt="${esc(strip(alt))}" class="${cls}" loading="lazy" onerror="metroImgFail(this)">`;

  /* ================= Sauvegarde locale (localStorage) ================= */
  const KEY = "metro-ingredients-marque-v1";
  const EMPTY = { cart: [], fav: [], read: [], visited: [], last: null, reading: false };
  let S;
  try {
    S = Object.assign({}, EMPTY, JSON.parse(localStorage.getItem(KEY)) || {});
  } catch (e) {
    S = Object.assign({}, EMPTY);
  }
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
    // Bandeaux promotionnels tournants
    const promo = $("#promo");
    let i = 0;
    const showPromo = () => {
      promo.innerHTML = `<span>${esc(D.bandeaux[i % D.bandeaux.length])}</span>`;
      i++;
    };
    showPromo();
    if (D.bandeaux.length > 1) setInterval(showPromo, 5000);

    $("#burger").innerHTML = icon("menu");
    $("#search-btn").innerHTML = icon("search");

    $("#menu-list").innerHTML = [
      `<li><a href="#/">Accueil</a></li>`,
      ...D.rayons.map(
        (r) => `<li><a href="#/rayon/${r.id}"><span class="menu__num">${r.id}</span>${esc(r.nom)}</a></li>`
      ),
      `<li><a href="#/plan"><span data-icon="map"></span>Plan du magasin</a></li>`,
      `<li><a href="#/sommaire">Sommaire</a></li>`,
      `<li><a href="#/caisse" class="menu__checkout">Passage en caisse</a></li>`
    ].join("");

    $("#footer-slogan").textContent = D.meta.slogan;
    $("#footer-author").textContent = `${D.meta.edition} · ${D.meta.auteur} – ${D.meta.formation}`;
    $("#footer-mention").textContent = D.meta.mention;
    $("#footer-pdf").href = D.meta.pdf;
    $("#footer-rayons").innerHTML = D.rayons
      .map((r) => `<li><a href="#/rayon/${r.id}">Rayon ${r.id} – ${esc(r.nom)}</a></li>`)
      .join("");
    fillIcons();
  }

  /* Menu mobile */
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
      const title = norm(`${f.ref} ${f.titre}`);
      const all = norm(ficheText(f));
      let score = 0;
      for (const w of terms) {
        if (!all.includes(w)) return null;
        score += title.includes(w) ? 3 : 1;
      }
      return { f, score };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.f);
  }

  function initSearch() {
    const input = $("#search-input");
    const box = $("#search-suggest");
    const hide = () => (box.hidden = true);
    input.addEventListener("input", () => {
      const q = input.value.trim();
      if (!q) return hide();
      const res = search(q).slice(0, 6);
      box.innerHTML = res.length
        ? res
            .map(
              (f) => `<a role="option" href="#/produit/${f.ref}" class="suggest__item">
                <span class="suggest__ref">${f.ref}</span><span>${esc(f.titre)}</span>
                <small>${fmtTime(readingTime(f))}</small></a>`
            )
            .join("") + `<a class="suggest__all" href="#/catalogue?q=${encodeURIComponent(q)}">Voir tous les résultats</a>`
        : `<p class="suggest__empty">Aucune référence trouvée pour « ${esc(q)} ».</p>`;
      box.hidden = false;
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide();
      if (e.key === "ArrowDown") {
        const first = $("a", box);
        if (first && !box.hidden) { e.preventDefault(); first.focus(); }
      }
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

  /* ================= Composants ================= */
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
      aria-label="${on ? "Retirer des favoris" : "Ajouter aux favoris"} : ${esc(f.titre)}" title="Favori"><span data-icon="heart"></span></button>`;
  }
  function card(f) {
    const r = getRayon(f.rayon);
    const read = has("read", f.ref);
    return `<article class="card${read ? " is-read" : ""}" data-ref="${f.ref}">
      <div class="card__media">
        <a href="#/produit/${f.ref}" tabindex="-1" aria-hidden="true">${img(f.image, f.titre)}</a>
        <span class="card__ref">Réf. ${f.ref}</span>
        ${f.module ? `<span class="card__tag">Interactif</span>` : ""}
        ${read ? `<span class="card__read"><span data-icon="check"></span>Lu</span>` : ""}
        ${favBtn(f, "card__fav")}
      </div>
      <div class="card__body">
        <p class="card__rayon">Rayon ${r.id} · ${esc(r.nom)}</p>
        <h3 class="card__title"><a href="#/produit/${f.ref}">${esc(f.titre)}</a></h3>
        <p class="card__desc">${f.description}</p>
        ${priceTag(f)}
        <div class="card__actions">
          <a class="btn btn--outline" href="#/produit/${f.ref}">Découvrir le produit</a>
          ${cartBtn(f)}
        </div>
      </div>
    </article>`;
  }
  const grid = (list) =>
    list.length
      ? `<div class="grid">${list.map(card).join("")}</div>`
      : `<div class="empty"><span data-icon="search"></span><p>Aucune référence ne correspond.</p></div>`;

  function renderBlocks(blocks = []) {
    return blocks
      .map((b) => {
        if (typeof b === "string") return `<p>${b}</p>`;
        switch (b.type) {
          case "titre": return `<h3>${b.texte}</h3>`;
          case "liste": return `<ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
          case "citation": return `<blockquote>${b.texte}${b.auteur ? `<cite>${b.auteur}</cite>` : ""}</blockquote>`;
          case "image": return `<figure class="figure">${img(b.src, b.legende)}${b.legende ? `<figcaption>${b.legende}</figcaption>` : ""}</figure>`;
          case "tableau":
            return `<figure class="table-wrap">${b.titre ? `<figcaption>${b.titre}</figcaption>` : ""}
              <div class="table-scroll"><table>
              ${b.entetes ? `<thead><tr>${b.entetes.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>` : ""}
              <tbody>${b.lignes.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
              </table></div>${b.source ? `<p class="table-source">Source : ${b.source}</p>` : ""}</figure>`;
          default: return "";
        }
      })
      .join("");
  }

  function progressBox() {
    const n = S.read.length, t = FICHES.length, pct = Math.round((n / t) * 100);
    const last = S.last && getFiche(S.last);
    return `<div class="progress-box">
      <div class="progress-box__head">
        <strong>Votre progression : ${n}/${t} fiches lues</strong><span>${pct} %</span>
      </div>
      <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progression de lecture"><span style="width:${pct}%"></span></div>
      <div class="progress-box__rayons">
        ${D.rayons.map((r) => {
          const fs = fichesOf(r.id), k = fs.filter((f) => has("read", f.ref)).length;
          return `<a href="#/rayon/${r.id}">Rayon ${r.id} <b>${k}/${fs.length}</b></a>`;
        }).join("")}
      </div>
      ${last ? `<a class="btn btn--yellow btn--sm" href="#/produit/${last.ref}">Reprendre : ${last.ref} ${esc(last.titre)}</a>` : ""}
    </div>`;
  }

  /* Plan interactif du magasin */
  function storeMap() {
    const zone = (r) => {
      const fs = fichesOf(r.id);
      const read = fs.filter((f) => has("read", f.ref)).length;
      const inCart = fs.filter((f) => has("cart", f.ref)).length;
      return `<a class="map__zone map__zone--${r.id}" href="#/rayon/${r.id}" aria-label="Rayon ${r.id} ${esc(r.nom)} : ${read} fiches lues sur ${fs.length}">
        <span class="map__shelves" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="map__icon" data-icon="${r.icone}"></span>
        <span class="map__num">Rayon ${r.id}</span>
        <strong>${esc(r.nom)}</strong>
        <em>${esc(r.theme)}</em>
        <span class="map__stats">${fs.length} réf. · ${read} lues${inCart ? ` · ${inCart} au panier` : ""}</span>
      </a>`;
    };
    return `<div class="map">
      ${D.rayons.map(zone).join("")}
      <a class="map__desk" href="#/sommaire"><span data-icon="list"></span><strong>Accueil – Sommaire</strong><em>Lecture académique classique</em></a>
      <a class="map__desk map__desk--entry" href="#/" aria-label="Entrée – accueil"><span class="map__here">Vous êtes ici</span><strong>Entrée</strong><em>Introduction</em></a>
      <a class="map__desk map__desk--checkout" href="#/caisse"><span data-icon="receipt"></span><strong>Caisses</strong><em>Ticket et conclusion</em></a>
    </div>`;
  }

  /* ================= Modules interactifs ================= */
  const MODULES = {
    frise() {
      return `<div class="mod frise" data-mod="frise">
        <div class="frise__line" role="tablist" aria-label="Dates clés">
          ${D.frise.map((e, i) => `<button role="tab" class="frise__dot${i === 0 ? " is-active" : ""}" data-i="${i}" aria-selected="${i === 0}">
            <span>${e.date}</span></button>`).join("")}
        </div>
        <div class="frise__panel" aria-live="polite"></div>
        <div class="mod__nav">
          <button class="icon-btn" data-step="-1" aria-label="Événement précédent">${icon("left")}</button>
          <span class="frise__count"></span>
          <button class="icon-btn" data-step="1" aria-label="Événement suivant">${icon("right")}</button>
        </div>
      </div>`;
    },
    adn() {
      return `<div class="mod adn" data-mod="adn">
        <div class="adn__ring">
          <div class="adn__core"><strong>ADN</strong><span>METRO</span></div>
          ${D.adn.map((p, i) => `<button class="adn__pill" style="--i:${i}" data-i="${i}" aria-pressed="false">
            <span class="adn__n">${i + 1}</span><span>${p.nom}</span></button>`).join("")}
        </div>
        <div class="mod__panel adn__panel" aria-live="polite"><p class="mod__hint">Cliquez sur l'un des six piliers pour afficher son analyse.</p></div>
      </div>`;
    },
    kapferer() {
      const cx = 160, cy = 160, R = 140;
      const start = { physique: 210, personnalite: 270, culture: 330, mentalisation: 30, reflet: 90, relation: 150 };
      const pt = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
      const segs = D.kapferer.map((f, i) => {
        const a = start[f.id] ?? i * 60;
        const [x1, y1] = pt(a), [x2, y2] = pt(a + 60), [lx, ly] = pt(a + 30, R * 0.6);
        return `<g class="kap__seg" tabindex="0" role="button" data-i="${i}" aria-label="Facette ${f.nom}">
          <path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} Z"/>
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${f.nom}</text></g>`;
      }).join("");
      return `<div class="mod kap" data-mod="kapferer">
        <div class="kap__figure">
          <span class="kap__axis kap__axis--top">Émetteur (marque construite)</span>
          <span class="kap__axis kap__axis--left">Extériorisation</span>
          <svg viewBox="0 0 320 320" class="kap__svg" aria-label="Prisme d'identité de Kapferer">${segs}</svg>
          <span class="kap__axis kap__axis--right">Intériorisation</span>
          <span class="kap__axis kap__axis--bottom">Récepteur (marque perçue)</span>
        </div>
        <div class="mod__panel kap__panel" aria-live="polite"><p class="mod__hint">Cliquez sur l'une des six facettes du prisme.</p></div>
      </div>`;
    },
    positionnement() {
      const P = D.positionnement;
      return `<div class="mod pos" data-mod="positionnement">
        <div class="pos__map">
          <span class="pos__lbl pos__lbl--top">${P.axeY.haut}</span>
          <span class="pos__lbl pos__lbl--bottom">${P.axeY.bas}</span>
          <span class="pos__lbl pos__lbl--left">${P.axeX.gauche}</span>
          <span class="pos__lbl pos__lbl--right">${P.axeX.droite}</span>
          <div class="pos__area">
            ${P.points.map((p, i) => `<button class="pos__pt${p.principal ? " is-main" : ""}" data-i="${i}" aria-pressed="false"
              style="left:${50 + p.x / 2}%;top:${50 - p.y / 2}%"><span>${p.nom}</span></button>`).join("")}
          </div>
        </div>
        <div class="mod__panel pos__panel" aria-live="polite"><p class="mod__hint">Cliquez sur une enseigne pour lire l'analyse de son positionnement.</p></div>
      </div>`;
    },
    logo() {
      const L = D.logo;
      return `<div class="mod logo-an" data-mod="logo">
        <div class="logo-an__img">
          ${img(L.image, "Logo étudié", "logo-an__pic")}
          ${L.zones.map((z, i) => `<button class="logo-an__zone" data-i="${i}" aria-pressed="false"
            style="left:${z.x}%;top:${z.y}%;width:${z.l}%;height:${z.h}%"><span>${i + 1}</span><b class="sr-only">${z.nom}</b></button>`).join("")}
        </div>
        <div class="logo-an__side">
          <ol class="logo-an__list">${L.zones.map((z, i) => `<li><button data-i="${i}">${z.nom}</button></li>`).join("")}</ol>
          <div class="mod__panel logo-an__panel" aria-live="polite"><p class="mod__hint">Cliquez sur une zone du logo ou sur la liste.</p></div>
        </div>
      </div>`;
    },
    comparateur(f) {
      const ids = (f.module && f.module.concepts) || D.comparateur.concepts.map((c) => c.id);
      const list = D.comparateur.concepts.filter((c) => ids.includes(c.id));
      const opts = (sel) => list.map((c, i) => `<option value="${c.id}"${i === sel ? " selected" : ""}>${c.nom}</option>`).join("");
      return `<div class="mod comp" data-mod="comparateur" data-ids="${ids.join(",")}">
        <div class="comp__bar">
          <label>Concept A <select class="comp__a">${opts(0)}</select></label>
          <button class="icon-btn comp__swap" aria-label="Inverser les concepts" title="Inverser">⇄</button>
          <label>Concept B <select class="comp__b">${opts(Math.min(1, list.length - 1))}</select></label>
        </div>
        <div class="comp__table" aria-live="polite"></div>
      </div>`;
    },
    swot() {
      const Q = [["forces", "Forces", "Interne · positif"], ["faiblesses", "Faiblesses", "Interne · négatif"],
        ["opportunites", "Opportunités", "Externe · positif"], ["menaces", "Menaces", "Externe · négatif"]];
      return `<div class="mod swot" data-mod="swot">
        <div class="swot__filters" role="group" aria-label="Filtrer la SWOT">
          <button class="chip is-on" data-q="all">Tout</button>
          ${Q.map(([k, n]) => `<button class="chip" data-q="${k}">${n}</button>`).join("")}
        </div>
        <div class="swot__grid">
          ${Q.map(([k, n, s]) => `<section class="swot__q swot__q--${k}" data-q="${k}">
            <h4>${n} <small>${s}</small></h4>
            ${(D.swot[k] || []).map((it) => `<div class="swot__item">
              <button aria-expanded="false">${it.titre}<span aria-hidden="true">+</span></button>
              <div class="swot__detail" hidden>${it.texte}</div></div>`).join("")}
          </section>`).join("")}
        </div>
      </div>`;
    }
  };

  /* Version statique des modules (impression du rapport complet) */
  function moduleStatic(f) {
    const t = f.module && f.module.type;
    const dl = (rows) => `<dl class="static">${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
    if (t === "frise") return dl(D.frise.map((e) => [`${e.date} – ${e.titre}`, e.texte]));
    if (t === "adn") return dl(D.adn.map((p, i) => [`${i + 1}. ${p.nom}`, p.texte]));
    if (t === "kapferer") return dl(D.kapferer.map((k) => [k.nom, k.texte]));
    if (t === "positionnement") {
      const P = D.positionnement;
      return `<p><em>Axes : ${P.axeX.gauche} / ${P.axeX.droite} – ${P.axeY.bas} / ${P.axeY.haut}</em></p>` +
        dl(P.points.map((p) => [p.nom, p.texte]));
    }
    if (t === "logo") return dl(D.logo.zones.map((z, i) => [`${i + 1}. ${z.nom}`, z.texte]));
    if (t === "comparateur") {
      const ids = f.module.concepts || [];
      const list = D.comparateur.concepts.filter((c) => ids.includes(c.id));
      return renderBlocks([{ type: "tableau", entetes: ["Critère", ...list.map((c) => c.nom)],
        lignes: D.comparateur.criteres.map((cr, i) => [cr, ...list.map((c) => c.valeurs[i] || "")]) }]);
    }
    if (t === "swot") {
      return dl([["Forces", "forces"], ["Faiblesses", "faiblesses"], ["Opportunités", "opportunites"], ["Menaces", "menaces"]]
        .map(([n, k]) => [n, `<ul>${D.swot[k].map((i) => `<li><strong>${i.titre}</strong> : ${i.texte}</li>`).join("")}</ul>`]));
    }
    return "";
  }

  /* Activation des modules après affichage */
  function mountModules(root) {
    $$("[data-mod]", root).forEach((m) => {
      const type = m.dataset.mod;
      if (type === "frise") {
        let cur = 0;
        const dots = $$(".frise__dot", m);
        const show = (i) => {
          cur = (i + D.frise.length) % D.frise.length;
          const e = D.frise[cur];
          dots.forEach((d, k) => { d.classList.toggle("is-active", k === cur); d.setAttribute("aria-selected", k === cur); });
          $(".frise__panel", m).innerHTML = `<div class="frise__media">${img(e.image, e.titre)}</div>
            <div class="frise__text"><span class="frise__date">${e.date}</span><h4>${e.titre}</h4><p>${e.texte}</p></div>`;
          $(".frise__count", m).textContent = `${cur + 1} / ${D.frise.length}`;
          fillIcons(m);
        };
        dots.forEach((d) => d.addEventListener("click", () => show(+d.dataset.i)));
        $$("[data-step]", m).forEach((b) => b.addEventListener("click", () => show(cur + +b.dataset.step)));
        $(".frise__line", m).addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight") { show(cur + 1); dots[cur].focus(); }
          if (e.key === "ArrowLeft") { show(cur - 1); dots[cur].focus(); }
        });
        show(0);
      }
      const select = (sel, panel, getHtml) => {
        const items = $$(sel, m);
        const act = (i) => {
          items.forEach((b) => {
            const on = +b.dataset.i === i;
            b.classList.toggle("is-active", on);
            if (b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", on);
          });
          $(panel, m).innerHTML = getHtml(i);
        };
        items.forEach((b) => {
          b.addEventListener("click", () => act(+b.dataset.i));
          b.addEventListener("keydown", (e) => {
            if ((e.key === "Enter" || e.key === " ") && b.tagName !== "BUTTON") { e.preventDefault(); act(+b.dataset.i); }
          });
        });
      };
      if (type === "adn") select(".adn__pill", ".adn__panel", (i) => `<h4>Pilier ${i + 1} – ${D.adn[i].nom}</h4><p>${D.adn[i].texte}</p>`);
      if (type === "kapferer") select(".kap__seg", ".kap__panel", (i) => `<h4>${D.kapferer[i].nom}</h4><p>${D.kapferer[i].texte}</p>`);
      if (type === "positionnement") select(".pos__pt", ".pos__panel", (i) => `<h4>${D.positionnement.points[i].nom}</h4><p>${D.positionnement.points[i].texte}</p>`);
      if (type === "logo") select(".logo-an__zone, .logo-an__list button", ".logo-an__panel", (i) => `<h4>${i + 1}. ${D.logo.zones[i].nom}</h4><p>${D.logo.zones[i].texte}</p>`);
      if (type === "comparateur") {
        const a = $(".comp__a", m), b = $(".comp__b", m);
        const draw = () => {
          const A = D.comparateur.concepts.find((c) => c.id === a.value);
          const B = D.comparateur.concepts.find((c) => c.id === b.value);
          $(".comp__table", m).innerHTML = `<table><thead><tr><th scope="col">Critère</th><th scope="col">${A.nom}</th><th scope="col">${B.nom}</th></tr></thead>
            <tbody>${D.comparateur.criteres.map((cr, i) => `<tr><th scope="row">${cr}</th><td>${A.valeurs[i] || ""}</td><td>${B.valeurs[i] || ""}</td></tr>`).join("")}</tbody></table>`;
        };
        a.addEventListener("change", draw);
        b.addEventListener("change", draw);
        $(".comp__swap", m).addEventListener("click", () => { const t = a.value; a.value = b.value; b.value = t; draw(); });
        draw();
      }
      if (type === "swot") {
        $$(".swot__item button", m).forEach((btn) => btn.addEventListener("click", () => {
          const open = btn.getAttribute("aria-expanded") !== "true";
          btn.setAttribute("aria-expanded", open);
          btn.nextElementSibling.hidden = !open;
        }));
        $$(".chip", m).forEach((c) => c.addEventListener("click", () => {
          $$(".chip", m).forEach((x) => x.classList.toggle("is-on", x === c));
          $$(".swot__q", m).forEach((q) => q.classList.toggle("is-dim", c.dataset.q !== "all" && q.dataset.q !== c.dataset.q));
        }));
      }
    });
  }

  /* ================= Pages ================= */
  const pageHead = (title, sub = "", crumbs = []) => `
    <div class="page-head"><div class="container">
      <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a>${crumbs.map((c) => ` <span>›</span> ${c}`).join("")}</nav>
      <h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}
    </div></div>`;

  const PAGES = {
    home() {
      const vedettes = FICHES.filter((f) => f.miseEnAvant);
      return `
      <section class="hero" style="background-image:linear-gradient(90deg,rgba(0,59,112,.97) 0%,rgba(0,59,112,.85) 50%,rgba(0,59,112,.35) 100%),url('${esc(D.meta.heroImage)}')">
        <div class="container hero__inner">
          <span class="hero__badge">${esc(D.meta.edition)}</span>
          <h1>Les ingrédients<br>d'une <mark>marque forte</mark></h1>
          <p class="hero__slogan">${esc(D.meta.slogan)}</p>
          <p class="hero__author">Rapport de ${esc(D.meta.auteur)} · ${esc(D.meta.formation)} · ${esc(D.meta.cours)}</p>
          <div class="hero__cta">
            <a class="btn btn--yellow btn--lg" href="#/rayon/1">Entrer dans le magasin</a>
            <a class="btn btn--ghost btn--lg" href="#/sommaire">Sommaire classique</a>
          </div>
          <ul class="hero__facts">
            <li><strong>4</strong> rayons</li><li><strong>${FICHES.length}</strong> références</li><li><strong>0,00 €</strong> le panier</li>
          </ul>
        </div>
      </section>

      <section class="container section">
        <div class="welcome">
          <div class="welcome__card">
            <h2>Bienvenue, client professionnel</h2>
            <p>Ici, pas de produits alimentaires : vous remplissez votre panier de <strong>connaissances en stratégie de marque</strong>. Chaque fiche produit est une sous-partie du rapport ; son « prix » est son temps de lecture.</p>
          </div>
          ${progressBox()}
        </div>
      </section>

      <section class="container section" id="introduction">
        <div class="section__head"><h2>${esc(D.introduction.titre)}</h2></div>
        <div class="article">${renderBlocks(D.introduction.contenu)}</div>
      </section>

      <section class="section section--grey">
        <div class="container">
          <div class="section__head"><h2>Nos quatre rayons stratégiques</h2><a href="#/catalogue">Toutes les références ›</a></div>
          <div class="rayons">
            ${D.rayons.map((r) => `<a class="rayon-card" href="#/rayon/${r.id}">
              <div class="rayon-card__media">${img(r.image, r.nom)}</div>
              <div class="rayon-card__body">
                <span class="rayon-card__num"><span data-icon="${r.icone}"></span>Rayon ${r.id}</span>
                <h3>${esc(r.nom)}</h3><p class="rayon-card__theme">${esc(r.theme)}</p>
                <p>${esc(r.partie)} · ${fichesOf(r.id).length} références</p>
              </div></a>`).join("")}
          </div>
        </div>
      </section>

      <section class="container section">
        <div class="promo-band"><span data-icon="star"></span><div><strong>Sélection de la semaine</strong><p>Les notions mises en avant par nos chefs de rayon.</p></div></div>
        ${grid(vedettes)}
      </section>

      <section class="section section--grey">
        <div class="container">
          <div class="section__head"><h2>Plan du magasin</h2><a href="#/plan">Agrandir le plan ›</a></div>
          ${storeMap()}
        </div>
      </section>

      <section class="container section">
        <div class="cta-band">
          <div><h2>Vous préférez une lecture académique ?</h2><p>Retrouvez le rapport dans son ordre d'origine, avec sa numérotation complète.</p></div>
          <div class="cta-band__btns"><a class="btn btn--blue" href="#/sommaire">Ouvrir le sommaire</a><a class="btn btn--outline" href="#/rapport">Imprimer le rapport</a></div>
        </div>
      </section>`;
    },

    rayon(id, q) {
      const r = getRayon(id);
      if (!r) return PAGES.notfound();
      const fs = fichesOf(r.id);
      const filtre = q.get("f") || "tous";
      const list = applyFilter(fs, filtre);
      const read = fs.filter((f) => has("read", f.ref)).length;
      return `
      <section class="rayon-banner rayon-banner--${r.id}">
        <div class="container rayon-banner__inner">
          <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a> <span>›</span> Rayon ${r.id}</nav>
          <span class="rayon-banner__num"><span data-icon="${r.icone}"></span>Rayon ${r.id} · ${esc(r.partie)}</span>
          <h1>${esc(r.nom)}</h1>
          <p class="rayon-banner__theme">${esc(r.theme)}</p>
          <p>${r.description}</p>
          <div class="bar bar--light"><span style="width:${(read / fs.length) * 100}%"></span></div>
          <small>${read}/${fs.length} fiches lues dans ce rayon</small>
        </div>
      </section>
      <div class="container section">
        <div class="tabs">${D.rayons.map((x) => `<a href="#/rayon/${x.id}" class="${x.id === r.id ? "is-on" : ""}">Rayon ${x.id} – ${esc(x.nom)}</a>`).join("")}</div>
        ${filterBar(filtre, (f) => `#/rayon/${r.id}?f=${f}`)}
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
      if (tri === "court") list.sort((a, b) => readingTime(a) - readingTime(b));
      if (tri === "long") list.sort((a, b) => readingTime(b) - readingTime(a));
      if (tri === "ordre" && !query) list.sort((a, b) => FICHES.indexOf(a) - FICHES.indexOf(b));
      const url = (o) => {
        const p = new URLSearchParams({ q: query, r: rayon, f: filtre, tri, ...o });
        [...p.keys()].forEach((k) => { if (!p.get(k) || p.get(k) === "tous" || (k === "tri" && p.get(k) === "ordre")) p.delete(k); });
        return `#/catalogue${p.toString() ? "?" + p : ""}`;
      };
      $("#search-input").value = query;
      return `${pageHead(query ? `Résultats pour « ${esc(query)} »` : "Toutes les références", `${list.length} fiche${list.length > 1 ? "s" : ""} trouvée${list.length > 1 ? "s" : ""}`, ["Catalogue"])}
      <div class="container section">
        <div class="filters">
          <div class="chips" role="group" aria-label="Filtrer par rayon">
            <a class="chip${!rayon ? " is-on" : ""}" href="${url({ r: "" })}">Tous les rayons</a>
            ${D.rayons.map((r) => `<a class="chip${+rayon === r.id ? " is-on" : ""}" href="${url({ r: r.id })}">${r.id}. ${esc(r.nom)}</a>`).join("")}
          </div>
          <label class="sort">Trier :
            <select id="sort-select">
              <option value="ordre"${tri === "ordre" ? " selected" : ""}>${query ? "Pertinence" : "Ordre du rapport"}</option>
              <option value="court"${tri === "court" ? " selected" : ""}>Lecture la plus courte</option>
              <option value="long"${tri === "long" ? " selected" : ""}>Lecture la plus longue</option>
            </select>
          </label>
        </div>
        ${filterBar(filtre, (f) => url({ f }))}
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
          <div class="product__media">${img(f.image, f.titre)}${f.module ? `<span class="card__tag">Module interactif</span>` : ""}</div>
          <div class="product__info">
            <p class="product__ref">Réf. ${f.ref} · Rayon ${r.id} – ${esc(r.nom)}</p>
            <h1>${esc(f.titre)}</h1>
            <p class="product__desc">${f.description}</p>
            ${priceTag(f, true)}
            <div class="product__btns">
              ${cartBtn(f, "btn--lg")}
              ${favBtn(f, "fav--lg")}
            </div>
            <button class="btn btn--outline btn--read${read ? " is-read" : ""}" data-action="read" data-ref="${f.ref}" aria-pressed="${read}">
              <span data-icon="check"></span><span>${read ? "Fiche lue" : "Marquer comme lue"}</span></button>
            <ul class="product__specs">
              <li><span>Référence</span>${f.ref}</li>
              <li><span>Rayon</span>${esc(r.theme)}</li>
              <li><span>Temps de lecture</span>${readingTime(f)} min</li>
              <li><span>Sources</span>${(f.sources || []).length}</li>
            </ul>
          </div>
        </div>

        <article class="article product__content">
          <h2><span class="product__num">${f.ref}.</span> ${esc(f.titre)}</h2>
          ${renderBlocks(f.contenu)}
          ${f.module ? `<section class="product__module"><h3 class="mod__title"><span data-icon="sparkle"></span>Module interactif</h3>${MODULES[f.module.type](f)}</section>` : ""}
          ${(f.sources || []).length ? `<section class="product__sources"><h3>Sources</h3><ul>${f.sources.map((s) => `<li>${s}</li>`).join("")}</ul></section>` : ""}
          <div class="product__end">
            <button class="btn ${read ? "btn--outline" : "btn--blue"}" data-action="read" data-ref="${f.ref}" aria-pressed="${read}">
              <span data-icon="check"></span><span>${read ? "Fiche lue" : "J'ai lu cette fiche"}</span></button>
          </div>
        </article>

        <nav class="pager" aria-label="Fiches précédente et suivante">
          ${prev ? `<a class="pager__prev" href="#/produit/${prev.ref}"><span data-icon="left"></span><span><small>Fiche précédente</small>${prev.ref} ${esc(prev.titre)}</span></a>` : `<span></span>`}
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
          ${list.length ? list.map((f) => `<div class="cart__row">
              <a href="#/produit/${f.ref}" class="cart__thumb" tabindex="-1" aria-hidden="true">${img(f.image, f.titre)}</a>
              <div class="cart__info"><span class="cart__ref">Réf. ${f.ref}${has("read", f.ref) ? " · <b>lue</b>" : ""}</span>
                <a href="#/produit/${f.ref}">${esc(f.titre)}</a><small>Rayon ${f.rayon} – ${esc(getRayon(f.rayon).nom)}</small></div>
              <div class="cart__time">${readingTime(f)} min</div>
              <button class="icon-btn" data-action="cart" data-ref="${f.ref}" aria-label="Retirer ${esc(f.titre)} du panier"><span data-icon="trash"></span></button>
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
      return `${pageHead("Plan du magasin", "Cliquez sur un rayon pour vous y rendre.", ["Plan du magasin"])}
      <div class="container section">${storeMap()}<div class="section">${progressBox()}</div></div>`;
    },

    sommaire() {
      const item = (href, num, title, read) =>
        `<li><a href="${href}"><span class="toc__num">${num}</span><span class="toc__title">${title}</span>${read ? `<span class="toc__read" title="Lue"><span data-icon="check"></span></span>` : ""}</a></li>`;
      return `${pageHead("Sommaire", "Lecture académique classique, dans l'ordre du rapport.", ["Sommaire"])}
      <div class="container section toc-page">
        <ol class="toc">
          ${item("#/introduction", "", esc(D.introduction.titre))}
          ${D.rayons.map((r) => `<li class="toc__part"><a href="#/rayon/${r.id}"><span class="toc__num">${r.id}.</span><span class="toc__title">${esc(r.partie)} <small>Rayon ${esc(r.nom)} – ${esc(r.theme)}</small></span></a>
            <ol>${fichesOf(r.id).map((f) => item(`#/produit/${f.ref}`, f.ref + ".", esc(f.titre), has("read", f.ref))).join("")}</ol></li>`).join("")}
          ${item("#/conclusion", "", esc(D.conclusion.titre))}
          ${item("#/sources", "", "Bibliographie et sources")}
        </ol>
        <aside>${progressBox()}<a class="btn btn--outline btn--block" href="#/rapport"><span data-icon="print"></span>Imprimer le rapport complet</a>
          <a class="btn btn--outline btn--block" href="${esc(D.meta.pdf)}" target="_blank" rel="noopener">Ouvrir le rapport PDF</a></aside>
      </div>`;
    },

    introduction() {
      return `${pageHead(esc(D.introduction.titre), "", ["Introduction"])}
      <div class="container section"><article class="article">${renderBlocks(D.introduction.contenu)}</article>
      <nav class="pager"><span></span><a class="pager__next" href="#/produit/${FICHES[0].ref}"><span><small>Fiche suivante</small>${FICHES[0].ref} ${esc(FICHES[0].titre)}</span><span data-icon="right"></span></a></nav></div>`;
    },

    conclusion() {
      return `${pageHead(esc(D.conclusion.titre), "", ["Conclusion"])}
      <div class="container section"><article class="article">${renderBlocks(D.conclusion.contenu)}</article>
      <p><a class="btn btn--yellow" href="#/caisse">Passer en caisse</a></p></div>`;
    },

    sources() {
      const withSrc = FICHES.filter((f) => (f.sources || []).length);
      return `${pageHead("Bibliographie et sources", "Toutes les références citées dans le rapport.", ["Sources"])}
      <div class="container section">
        <article class="article">
          <h2>Bibliographie</h2>
          <ul class="biblio">${D.bibliographie.map((b) => `<li>${b}</li>`).join("")}</ul>
          <h2>Sources par fiche</h2>
          ${withSrc.map((f) => `<h3><a href="#/produit/${f.ref}">${f.ref}. ${esc(f.titre)}</a></h3><ul class="biblio">${f.sources.map((s) => `<li>${s}</li>`).join("")}</ul>`).join("")}
        </article>
      </div>`;
    },

    caisse() {
      const sel = byOrder(S.cart);
      const seen = byOrder([...new Set([...S.visited, ...S.read])]);
      const all = byOrder([...new Set([...S.cart, ...S.visited, ...S.read])]);
      const tSel = sel.reduce((t, f) => t + readingTime(f), 0);
      const tSeen = seen.reduce((t, f) => t + readingTime(f), 0);
      const now = new Date();
      const date = now.toLocaleDateString("fr-FR") + " " + now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
      const line = (f) => `<li><span>${f.ref} ${esc(f.titre)}</span><span>${readingTime(f)} min</span></li>`;
      return `${pageHead("Passage en caisse", "Merci de votre visite : voici le récapitulatif de votre parcours.", ["Caisse"])}
      <div class="container section checkout">
        <div class="checkout__stats">
          <div class="stat"><strong>${sel.length}</strong><span>notions sélectionnées</span></div>
          <div class="stat"><strong>${seen.length}</strong><span>notions consultées</span></div>
          <div class="stat"><strong>${all.length}</strong><span>références au total</span></div>
          <div class="stat"><strong>${fmtTime(all.reduce((t, f) => t + readingTime(f), 0))}</strong><span>temps de lecture cumulé</span></div>
        </div>

        <div class="checkout__grid">
          <div class="ticket" id="ticket">
            <div class="ticket__head"><span class="logo__mark">METRO</span>
              <p>Les ingrédients d'une marque forte<br>${esc(D.meta.edition)}</p><p class="ticket__meta">Caisse 01 · ${date}</p></div>
            <p class="ticket__sec">Notions sélectionnées (panier)</p>
            <ul class="ticket__lines">${sel.length ? sel.map(line).join("") : `<li><span>Aucune notion au panier</span><span>–</span></li>`}</ul>
            <p class="ticket__sec">Notions consultées</p>
            <ul class="ticket__lines">${seen.length ? seen.map(line).join("") : `<li><span>Aucune fiche consultée</span><span>–</span></li>`}</ul>
            <ul class="ticket__lines ticket__sum">
              <li><span>Nombre de références</span><span>${all.length}</span></li>
              <li><span>Temps panier</span><span>${fmtTime(tSel)}</span></li>
              <li><span>Temps fiches consultées</span><span>${fmtTime(tSeen)}</span></li>
              <li><span>Fiches lues</span><span>${S.read.length}/${FICHES.length}</span></li>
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
          <p>Version complète du rapport, prête à imprimer ou à enregistrer en PDF.</p>
          <button class="btn btn--yellow" data-action="print"><span data-icon="print"></span>Imprimer le rapport</button>
        </div>
        <header class="report__cover">
          <span class="logo__mark">METRO</span>
          <h1>${esc(D.meta.nom)}</h1>
          <p>${esc(D.meta.slogan)}</p>
          <p>${esc(D.meta.auteur)} – ${esc(D.meta.formation)} – ${esc(D.meta.cours)}<br>${esc(D.meta.edition)}</p>
        </header>
        <article class="article">
          <h2>${esc(D.introduction.titre)}</h2>${renderBlocks(D.introduction.contenu)}
          ${D.rayons.map((r) => `<h2 class="report__part">${r.id}. ${esc(r.partie)}</h2>
            ${fichesOf(r.id).map((f) => `<section class="report__fiche"><h3>${f.ref}. ${esc(f.titre)}</h3>
              ${renderBlocks(f.contenu)}${moduleStatic(f)}
              ${(f.sources || []).length ? `<p class="report__src"><strong>Sources :</strong> ${f.sources.join(" ; ")}</p>` : ""}</section>`).join("")}`).join("")}
          <h2>${esc(D.conclusion.titre)}</h2>${renderBlocks(D.conclusion.contenu)}
          <h2>Bibliographie</h2><ul class="biblio">${D.bibliographie.map((b) => `<li>${b}</li>`).join("")}</ul>
        </article>
        <p class="report__mention">${esc(D.meta.mention)}</p>
      </div>`;
    },

    notfound() {
      return `${pageHead("Rayon introuvable", "Cette page n'existe pas.")}<div class="container section"><a class="btn btn--blue" href="#/">Retour à l'accueil</a></div>`;
    }
  };

  /* Filtres par statut */
  const FILTERS = [["tous", "Toutes"], ["nonlues", "Non lues"], ["lues", "Lues"], ["favoris", "Favoris"], ["panier", "Dans le panier"], ["interactif", "Interactives"]];
  function applyFilter(list, f) {
    switch (f) {
      case "lues": return list.filter((x) => has("read", x.ref));
      case "nonlues": return list.filter((x) => !has("read", x.ref));
      case "favoris": return list.filter((x) => has("fav", x.ref));
      case "panier": return list.filter((x) => has("cart", x.ref));
      case "interactif": return list.filter((x) => x.module);
      default: return list;
    }
  }
  const filterBar = (cur, url) => `<div class="chips chips--status" role="group" aria-label="Filtrer par statut">
    ${FILTERS.map(([k, n]) => `<a class="chip${cur === k ? " is-on" : ""}" href="${url(k)}">${n}</a>`).join("")}</div>`;

  /* ================= Routeur ================= */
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
    mountModules(app);
    setMenu(false);
    if (name !== "catalogue") $("#search-input").value = "";

    // Lien actif dans le menu
    $$("#menu-list a").forEach((a) => {
      const h = a.getAttribute("href").slice(2);
      a.classList.toggle("is-active", h === path || (name === "produit" && h === `rayon/${(getFiche(param) || {}).rayon}`));
    });
    const sort = $("#sort-select");
    if (sort) sort.addEventListener("change", () => {
      const p = new URLSearchParams(qs || "");
      p.set("tri", sort.value);
      location.hash = `#/catalogue?${p}`;
    });

    const f = name === "produit" && getFiche(param);
    document.title = f ? `${f.ref} ${f.titre} – METRO` : D.meta.nom;
    if (!route.keepScroll) window.scrollTo(0, 0);
    route.keepScroll = false;
    app.focus({ preventScroll: true });
    onScroll();
  }

  /* Rafraîchit la page sans perdre la position (après ajout panier, favori…) */
  function refresh() {
    const y = window.scrollY;
    const focusSel = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.action
      ? `[data-action="${document.activeElement.dataset.action}"][data-ref="${document.activeElement.dataset.ref}"]` : null;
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
    const target = $("#cart-link");
    const badge = $("#cart-count");
    if (!from || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "fly";
    dot.style.left = `${a.left + a.width / 2}px`;
    dot.style.top = `${a.top + a.height / 2}px`;
    document.body.appendChild(dot);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = dot.animate(
      [{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(${dx * 0.5}px - 50%), calc(${dy * 0.5 - 80}px - 50%)) scale(1.2)`, opacity: 1, offset: 0.5 },
        { transform: `translate(calc(${dx}px - 50%), calc(${dy}px - 50%)) scale(.4)`, opacity: 0.6 }],
      { duration: 700, easing: "cubic-bezier(.5,0,.5,1)" });
    anim.onfinish = () => {
      dot.remove();
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
    };
  }

  /* ================= Actions (délégation de clics) ================= */
  let resetArmed = false;
  document.addEventListener("click", (e) => {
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
        if (on && !has("visited", ref)) S.visited.push(ref), save();
        toast(on ? `Fiche ${ref} marquée comme lue · ${S.read.length}/${FICHES.length}` : `Fiche ${ref} marquée comme non lue`);
        refresh();
        break;
      }
      case "empty-cart":
        S.cart = [];
        save();
        toast("Panier vidé");
        refresh();
        break;
      case "print":
        window.print();
        break;
      case "print-ticket":
        document.body.classList.add("print-ticket");
        window.print();
        setTimeout(() => document.body.classList.remove("print-ticket"), 500);
        break;
    }
  });

  function initGlobal() {
    $("#burger").addEventListener("click", () => setMenu(!$("#menu").classList.contains("is-open")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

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
      S = Object.assign({}, EMPTY);
      save();
      reset.textContent = "Réinitialiser ma visite";
      toast("Visite réinitialisée : panier, favoris et progression effacés");
      refresh();
    });

    window.addEventListener("afterprint", () => document.body.classList.remove("print-ticket"));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", route);
  }

  /* Barre de progression de lecture de la page */
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    $("#readbar").style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    $("#header").classList.toggle("is-scrolled", h.scrollTop > 40);
  }

  /* ================= Lancement ================= */
  buildChrome();
  initSearch();
  initGlobal();
  updateHeader();
  route();
})();
