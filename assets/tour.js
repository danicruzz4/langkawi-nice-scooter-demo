/* Tour detail pages: lightbox, section tabs, booking box and route map. */
(function () {
  "use strict";
  var D = JSON.parse(document.getElementById("tour-data").textContent);
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function rm(n) { return "RM " + Number(n).toLocaleString("en-US"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- lightbox ---------- */
  var gi = $$("#gal .gi"), lb = $("#lb"), li = 0;
  function openLb(i) { li = (i + gi.length) % gi.length; var im = gi[li].querySelector("img"); lb.querySelector("img").src = im.src; lb.querySelector("img").alt = im.alt; lb.querySelector("p").textContent = im.alt; lb.classList.add("open"); }
  function closeLb() { lb.classList.remove("open"); }
  gi.forEach(function (b, i) { b.addEventListener("click", function () { openLb(i); }); });
  lb.addEventListener("click", function (e) { if (e.target.closest(".x") || e.target === lb) closeLb(); else if (e.target.closest(".pv")) openLb(li - 1); else if (e.target.closest(".nx")) openLb(li + 1); });
  document.addEventListener("keydown", function (e) { if (!lb.classList.contains("open")) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") openLb(li + 1); if (e.key === "ArrowLeft") openLb(li - 1); });
  var tx = null; lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) openLb(li + (dx < 0 ? 1 : -1)); tx = null; });

  /* ---------- section tabs: highlight the one in view ---------- */
  var tabs = $$(".ttabs a");
  if ("IntersectionObserver" in window) {
    var tio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) tabs.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-40% 0px -55% 0px" });
    tabs.forEach(function (a) { var s = document.getElementById(a.getAttribute("href").slice(1)); if (s) tio.observe(s); });
  }

  /* ---------- booking box ---------- */
  var sel = $("#bk-opt"), date = $("#bk-date"), ad = $("#bk-ad"), ch = $("#bk-ch"), est = $("#bk-est"), other = $("#bk-other"), online = $("#bk-online"), note = $("#bk-note");
  function lk(ms) { return new Date(ms + 8 * 36e5).toISOString().slice(0, 10); }
  date.min = lk(Date.now()); date.max = lk(Date.now() + 364 * 864e5); date.value = lk(Date.now() + 4 * 864e5);
  function opt() { var k = sel.value; return D.opts.filter(function (o) { return o.k === k; })[0]; }
  function people() { return { a: Math.max(1, parseInt(ad.value, 10) || 1), c: Math.max(0, parseInt(ch.value, 10) || 0) }; }
  function paint() {
    var o = opt(), p = people(), n = p.a + p.c, t = "";
    $("#bk-price").textContent = o.ask ? "Ask for price" : rm(o.price);
    $("#bk-unit").textContent = o.ask ? "" : D.units[o.unit] || "";
    $(".bk-from").textContent = o.ask ? "" : "Price";
    $("#mbar-price").textContent = o.ask ? "Ask for price" : rm(o.price);
    $("#mbar-from").textContent = ""; $("#mbar-unit").textContent = o.ask ? "" : D.units[o.unit] || "";
    if (o.ask) t = "Price on request: ask on WhatsApp.";
    else if (o.unit === "atv") t = rm(o.price) + " per ATV. Number of ATVs confirmed on WhatsApp."; /* POR CONFIRMAR: passengers per ATV */
    else if (o.unit === "pptbc") t = n + " × " + rm(o.price) + " = " + rm(n * o.price) + " (price per person to be confirmed)"; /* POR CONFIRMAR: kayak price per person */
    else if (o.unit === "pp") t = o.child ? p.a + " × " + rm(o.price) + (p.c ? " + " + p.c + " × " + rm(o.child) : "") + " = " + rm(p.a * o.price + p.c * o.child) : n + " × " + rm(o.price) + " = " + rm(n * o.price);
    else if (o.max) { var u = Math.ceil(n / o.max); t = u + (u > 1 ? " boats" : " boat") + " (up to " + o.max + " people each) = " + rm(u * o.price); }
    else t = "1 jet ski = " + rm(o.price);
    est.textContent = t;
    other.innerHTML = o.page && o.page !== D.slug ? '<a href="../' + esc(o.page) + '/">See the ' + esc(o.label.split(" · ")[0]) + " page ›</a>" : "";
    if (o.online) {
      online.removeAttribute("aria-disabled"); online.removeAttribute("tabindex");
      online.href = "../../?opt=" + encodeURIComponent(o.k) + "&date=" + encodeURIComponent(date.value) + "&ad=" + p.a + "&ch=" + p.c + "#planner";
      note.textContent = "";
    } else {
      online.setAttribute("aria-disabled", "true"); online.setAttribute("tabindex", "-1"); online.href = "../../#planner";
      note.textContent = "Online booking isn't open for this option yet. Book it on WhatsApp.";
    }
  }
  function waText() {
    var o = opt(), p = people();
    return "Hi " + D.brand + "! I'd like to book: " + o.tour + " – " + o.label + ".\nDate: " + (date.value || "…") + "\nPeople: " + p.a + " adults" + (p.c ? ", " + p.c + " children" : "") + "\nIs it available?\n" + location.href.split("#")[0];
  }
  $("#bk-wa").addEventListener("click", function () {
    var u = "https://wa.me/" + D.wa + "?text=" + encodeURIComponent(waText()), w = window.open(u, "_blank");
    if (w) { try { w.opener = null; } catch (e) {} } else location.href = u;
  });
  [sel, date, ad, ch].forEach(function (el) { el.addEventListener("input", paint); el.addEventListener("change", paint); });
  paint();

  /* ---------- map (MapLibre, loaded when near) ---------- */
  // coordinates checked on Google Maps / grottomap (lon, lat); third value 1 = approximate area
  var GEO = {
    shop: [99.7311311, 6.2823786], cenang: [99.7228132, 6.2955916], dayang: [99.7848351, 6.2078493], singa: [99.7372027, 6.2086597],
    beras: [99.7163004, 6.2234579], tuba: [99.8403959, 6.2355645], kilim: [99.8582177, 6.4049596, 1], bat: [99.85888, 6.40206], kuah: [99.8517186, 6.3086128, 1],
    croc: [99.847175, 6.424152], andaman: [99.8445, 6.4385, 1], dangli: [99.812, 6.466, 1]
  };
  var NAME = { shop: D.brand, cenang: "Pantai Cenang", dayang: "Dayang Bunting", singa: "Singa Besar", beras: "Beras Basah", tuba: "Pulau Tuba", kilim: "Kilim jetty",
    bat: "Bat Cave", kuah: "Eagle Square (Kuah)", croc: "Crocodile Cave", andaman: "Andaman Sea view", dangli: "Dangli Island" };
  var ROUTES = {
    island: { c: "#ffb347", pts: ["cenang", "dayang", "singa", "beras", "cenang"] },
    mgBasic: { c: "#3ee0c5", pts: ["kilim", "bat", "croc", "andaman"] },
    mgStandard: { c: "#7cf0a8", pts: ["kilim", "bat", "croc", "andaman"] }, // POR CONFIRMAR: location of the Beras Basah stop on the mangrove tour (not drawn)
    mgPremium: { c: "#b48cff", pts: ["kilim", "croc", "andaman", "dangli"] },
    jetA: { c: "#ff6a3d", pts: ["dayang", "beras"] },
    jetB: { c: "#ff3d7f", pts: ["dayang", "beras", "tuba", "kuah"] }
  };
  var box = $("#tmap"); if (!box) return;
  var ids = (box.getAttribute("data-routes") || "").split(",").filter(function (x) { return ROUTES[x]; });
  function fallback() { box.innerHTML = '<p class="tmap-load">The map can\'t load on this device.' + (ids.length ? " Stops: " + esc(ROUTES[ids[0]].pts.map(function (k) { return NAME[k]; }).join(" → ")) : "") + "</p>"; }
  function build() {
    var ML = window.maplibregl, test = document.createElement("canvas");
    if (!ML || !(test.getContext("webgl2") || test.getContext("webgl"))) return fallback();
    var keys = ["shop"]; ids.forEach(function (r) { ROUTES[r].pts.forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    var map;
    try {
      map = new ML.Map({ container: box, center: GEO.shop.slice(0, 2), zoom: 11, pitch: 45, bearing: -18, attributionControl: { compact: true }, cooperativeGestures: true,
        style: { version: 8, sources: { sat: { type: "raster", tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"], tileSize: 256, maxzoom: 18, attribution: "Imagery © Esri, Maxar, Earthstar Geographics" } },
          layers: [{ id: "bg", type: "background", paint: { "background-color": "#0b2a33" } }, { id: "sat", type: "raster", source: "sat" }] } });
    } catch (e) { return fallback(); }
    box.querySelector(".tmap-load") && box.querySelector(".tmap-load").remove();
    map.addControl(new ML.NavigationControl({ visualizePitch: true }), "top-right");
    map.on("load", function () {
      map.addSource("r", { type: "geojson", data: { type: "FeatureCollection", features: ids.map(function (r) { return { type: "Feature", properties: { c: ROUTES[r].c }, geometry: { type: "LineString", coordinates: ROUTES[r].pts.map(function (k) { return GEO[k].slice(0, 2); }) } }; }) } });
      map.addLayer({ id: "rg", type: "line", source: "r", paint: { "line-color": ["get", "c"], "line-width": 9, "line-opacity": 0.25, "line-blur": 4 } });
      map.addLayer({ id: "rl", type: "line", source: "r", paint: { "line-color": ["get", "c"], "line-width": 3, "line-dasharray": [2, 1.4] } });
      keys.forEach(function (k) {
        var el = document.createElement("div"); el.className = "gpin" + (k === "shop" ? " shop" : "");
        el.innerHTML = "<span>" + esc(NAME[k]) + (GEO[k][2] ? " <small>(approximate)</small>" : "") + "</span>";
        new ML.Marker({ element: el, anchor: "bottom" }).setLngLat(GEO[k].slice(0, 2)).addTo(map);
      });
      if (ids.length) {
        var b = new ML.LngLatBounds(); keys.filter(function (k) { return k !== "shop"; }).forEach(function (k) { b.extend(GEO[k].slice(0, 2)); });
        var cam = map.cameraForBounds(b, { padding: window.innerWidth < 700 ? 50 : 90, bearing: -18 }) || { zoom: 12 };
        map.jumpTo({ center: b.getCenter(), zoom: Math.min(cam.zoom, 13.2) });
      } else map.jumpTo({ center: GEO.shop.slice(0, 2), zoom: 13 });
    });
  }
  function load() {
    var V = "https://unpkg.com/maplibre-gl@5.24.1/dist/maplibre-gl";
    var css = document.createElement("link"); css.rel = "stylesheet"; css.href = V + ".css"; css.integrity = "sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK"; css.crossOrigin = "anonymous"; document.head.appendChild(css);
    var s = document.createElement("script"); s.src = V + ".js"; s.integrity = "sha384-nXMl9YiLoSG5KBPTFgvxVuIqQQcqIvo0bFrvoEaGJC6r7IibIzF1S36Zbf/sKBtL"; s.crossOrigin = "anonymous";
    s.onload = build; s.onerror = fallback; document.head.appendChild(s);
  }
  if ("IntersectionObserver" in window) { var mio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { mio.disconnect(); load(); } }, { rootMargin: "400px" }); mio.observe(box); } else load();
})();
