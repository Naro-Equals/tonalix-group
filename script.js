"use strict";
const $ = (s, c) => (c || document).querySelector(s);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
// WhatsApp oficial de la web original de Tonalix
const WA_NUM = "528137022977";
const wa = msg => "https://wa.me/" + WA_NUM + "?text=" + encodeURIComponent("Hola Tonalix, " + msg);
const waBtn = (label, msg) => { const a = el("a", "btn wa", label); a.href = wa(msg); a.target = "_blank"; a.rel = "noopener noreferrer"; return a; };

const BRANCHES = [
  { n: "Capital", h: "capital claro", hue: 95, badge: "Inversiones",
    p: "Participación en utilidades, explicada antes de decidir. Toda inversión puede perder parte o todo el capital; no se garantizan rendimientos.",
    cta: "Pedir información", msg: "quiero información de Tonalix Capital" },
  { n: "Mobility", h: "maneja y genera", hue: 190, badge: "Renta de autos",
    p: "Renta de unidades Chevrolet Aveo para socios conductores de Uber. Tonalix nació operando Aveos desde 2024.",
    cta: "Quiero un Aveo", msg: "quiero rentar un Aveo para trabajar" },
  { n: "Wear", h: "viste a tu equipo", hue: 280, badge: "Ropa corporativa",
    p: "Ropa playera y uniformes, sencillos y de calidad, con tu logo en DTF.",
    cta: "Armar prenda", msg: "quiero cotizar prendas con mi logo en DTF" },
  { n: "Ops", h: "como nuevo", hue: 25, badge: "Limpieza técnica",
    p: "Tapicería, cocinas, electrodomésticos y protectores. Protocolo de 9 pasos y garantía de 7 días.",
    cta: "Cotizar limpieza", msg: "quiero cotizar una limpieza" },
  { n: "Neralu", h: "mundo neralu", hue: 320, badge: "Apps",
    p: "Apps hechas desde cero: Android TV con Neralu Remote, Android universal y utilidades a medida.",
    cta: "Cotizar una app", msg: "quiero cotizar una app o extensión" }
];
const SERVICES = [
  ["Salas", 350], ["Colchones", 300], ["Sillas (cada una)", 100],
  ["Interior de auto", 500], ["Cocina y campana", 600],
  ["Microondas y electrodomésticos", 400], ["Protector repelente", 450]
];
const STEPS = [
  ["Inspección de fibra", "Identificamos manchas y tipo de tela para elegir el tratamiento."],
  ["Prueba de solidez", "Probamos en una zona oculta para cuidar el color."],
  ["Aspirado profesional", "Quitamos ácaros, polvo y sedimentos profundos."],
  ["Pre-tratamiento", "Disolvemos manchas difíciles y eliminamos gérmenes."],
  ["Limpieza técnica", "Agitación manual o con microfibra, según la fibra."],
  ["Extracción", "Lavado profundo que succiona la suciedad sin dejar humedad."],
  ["Peinado", "Alineamos las fibras para un acabado parejo y un secado más rápido."],
  ["Desodorización", "Opcional, para olores de mascotas o humedad."],
  ["Protección final", "Opcional, repele líquidos y alarga la vida del mueble."]
];
const FAQ = [
  ["¿Cuánto dura la garantía?", "Si tienes observaciones en los primeros 7 días, regresamos sin cargo, según los términos de tu contrato de servicio."],
  ["¿Qué químicos usan?", "Químicos certificados y biodegradables, seguros para el ambiente, mascotas y niños. Sin cloruros agresivos ni solventes tóxicos."],
  ["¿Cuánto tarda en secar la tapicería?", "De 4 a 6 horas, según la tela, el ambiente y si pides desodorización y protección final."],
  ["¿Qué requisitos hay para participar en Capital?", "Ser mayor de 18 años, tener identificación vigente y llenar el formulario. Un asesor te contacta para explicar el esquema de participación."],
  ["¿Cubren fuera de CDMX?", "Cubrimos la CDMX y zonas metropolitanas del Estado de México a menos de 40 km. Más lejos aplica logística especial."],
  ["¿Cómo puedo pagar?", "Con tarjeta por link de pago seguro, transferencia SPEI o efectivo al terminar. Pagos en parcialidades en servicios de más de $2,000 MXN."],
  ["¿En cuánto tiempo llegan?", "En temporada normal, de 24 a 48 horas. Te confirmamos la fecha exacta por WhatsApp."],
  ["¿Qué incluye electrodomésticos?", "Diagnóstico, limpieza interna y mantenimiento preventivo de refrigeradores, lavadoras, secadoras, microondas y más. El diagnóstico inicial es gratis."],
  ["¿Hay contratos mensuales?", "Sí, con precio preferencial para empresas, restaurantes, hoteles y clientes frecuentes."],
  ["¿Dan factura?", "Sí, CFDI 4.0. Manda tus datos fiscales al cotizar."]
];

// Marquee
const track = $("#marqueeTrack");
for (let r = 0; r < 2; r++) {
  ["CAPITAL ✦", "MOBILITY ✦", "WEAR ✦", "OPS ✦", "MUNDO NERALU ✦", "TODO EN MOVIMIENTO ✦"].forEach(t => track.appendChild(el("span", "", t)));
}

// Carousel de ramas
const carousel = $("#carousel");
BRANCHES.forEach((b, i) => {
  const card = el("article", "card reveal");
  const vis = el("div", "card-visual", "0" + (i + 1));
  vis.style.setProperty("--ch", b.hue);
  const body = el("div", "card-body");
  body.appendChild(el("span", "badge", b.badge));
  body.appendChild(el("h3", "", "Tonalix " + b.n));
  body.appendChild(el("p", "", b.h + " — " + b.p));
  body.appendChild(waBtn(b.cta, b.msg));
  card.append(vis, body);
  carousel.appendChild(card);
});
const step = () => Math.min(398, carousel.clientWidth * 0.85);
$("#prevBtn").addEventListener("click", () => carousel.scrollBy({ left: -step(), behavior: "smooth" }));
$("#nextBtn").addEventListener("click", () => carousel.scrollBy({ left: step(), behavior: "smooth" }));
carousel.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") carousel.scrollBy({ left: step(), behavior: "smooth" });
  if (e.key === "ArrowLeft") carousel.scrollBy({ left: -step(), behavior: "smooth" });
});

// Cotizador Ops
const grid = $("#services"), note = $("#totalNote"), chosen = new Set(), opsWa = $("#opsWa");
SERVICES.forEach(([name, price], i) => {
  const t = el("button", "tile reveal");
  t.type = "button"; t.setAttribute("aria-pressed", "false");
  t.append(el("b", "", name), el("span", "", "desde $" + price.toLocaleString("es-MX") + " MXN"));
  t.addEventListener("click", () => {
    chosen.has(i) ? chosen.delete(i) : chosen.add(i);
    t.setAttribute("aria-pressed", String(chosen.has(i)));
    if (!chosen.size) { note.textContent = "Toca servicios para armar tu cotización estimada."; opsWa.href = wa("quiero cotizar una limpieza"); return; }
    let total = 0; const names = [];
    chosen.forEach(j => { total += SERVICES[j][1]; names.push(SERVICES[j][0]); });
    note.textContent = "Estimado desde $" + total.toLocaleString("es-MX") + " MXN · con 12% en tu primer servicio: $" + Math.round(total * 0.88).toLocaleString("es-MX") + " MXN. Precio final según tamaño y estado.";
    opsWa.href = wa("quiero cotizar: " + names.join(", ") + ". Estimado desde $" + total.toLocaleString("es-MX") + " MXN");
  });
  grid.appendChild(t);
});

// Protocolo
const steps = $("#steps");
STEPS.forEach(([a, b], i) => {
  const li = el("li", "reveal");
  const div = el("div");
  div.append(el("b", "", a), el("p", "", b));
  li.append(el("span", "num", "0" + (i + 1)), div);
  steps.appendChild(li);
});

// FAQ
const faq = $("#faqList");
FAQ.forEach(([q, a]) => {
  const d = el("details", "reveal");
  d.append(el("summary", "", q), el("p", "", a));
  faq.appendChild(d);
});

// Portal
const portal = $("#portal"), menuBtn = $("#menuBtn");
const setPortal = (open, refocus = true) => {
  portal.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Cerrar portal ✕" : "Explorar ✦";
  if (open) { const first = portal.querySelector("a"); if (first) first.focus(); }
  else if (refocus) menuBtn.focus();
};
menuBtn.addEventListener("click", () => setPortal(portal.hidden));
portal.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setPortal(false, false)));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !portal.hidden) setPortal(false); });

// Tema claro/oscuro + tonos vivos
const themeBtn = $("#themeBtn");
try { if (localStorage.tonalixTema === "light") { document.documentElement.dataset.theme = "light"; themeBtn.setAttribute("aria-pressed", "true"); } } catch (e) {}
themeBtn.addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  themeBtn.setAttribute("aria-pressed", String(light));
  try { localStorage.tonalixTema = light ? "light" : "dark"; } catch (e) {}
});
const chips = [...document.querySelectorAll(".chip[data-hue]")];
const setHue = hue => {
  document.documentElement.style.setProperty("--hue", hue);
  chips.forEach(c => {
    const on = Number(c.dataset.hue) === hue;
    c.setAttribute("aria-pressed", String(on));
    c.textContent = c.textContent.replace(/ ✓$/, "") + (on ? " ✓" : "");
  });
};
chips.forEach(c => c.addEventListener("click", () => setHue(Number(c.dataset.hue))));
$("#surprise").addEventListener("click", () => setHue(Math.floor(Math.random() * 360)));

// Capital: el formulario solo arma el mensaje de WhatsApp
(function () {
  const name = $("#capName"), amount = $("#capAmount"), link = $("#capWa");
  if (!link) return;
  const update = () => {
    let msg = "quiero información de Tonalix Capital";
    const n = name.value.trim().slice(0, 60), a = amount.value.trim().slice(0, 20);
    if (n) msg += ". Soy " + n;
    if (a) msg += ". Monto que me interesa: " + a;
    link.href = wa(msg);
  };
  [name, amount].forEach(i => i.addEventListener("input", update));
})();

// Mobility: documentos que ya tienes
(function () {
  const link = $("#mobWa"), docs = [...document.querySelectorAll(".doc")];
  if (!link) return;
  docs.forEach(b => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    b.textContent = b.dataset.doc + (on ? " ✓" : "");
    const have = docs.filter(d => d.getAttribute("aria-pressed") === "true").map(d => d.dataset.doc);
    link.href = wa("quiero rentar un Aveo para trabajar" + (have.length ? ". Ya tengo: " + have.join(", ") : ""));
  }));
})();

// Wear: configurador color/talla + logo local
(function () {
  const link = $("#wearWa"), path = $("#teePath"), text = $("#teeText"), img = $("#teeImg"), file = $("#logoFile");
  if (!link) return;
  const COLORS = { "Negra": "#283330", "Blanca": "#fafafa", "Verde": "#2d3736", "Neón": "#89f336" };
  let color = "Negra", size = "M";
  const update = () => {
    path.setAttribute("fill", COLORS[color]);
    text.setAttribute("fill", color === "Negra" || color === "Verde" ? "#fafafa" : "#283330");
    link.href = wa("quiero prendas color " + color + ", talla " + size + ", con mi logo en DTF");
  };
  const wire = (sel, key, set) => document.querySelectorAll(sel).forEach(b => b.addEventListener("click", () => {
    set(b.dataset[key]);
    document.querySelectorAll(sel).forEach(x => {
      const on = x === b;
      x.setAttribute("aria-pressed", String(on));
      x.textContent = x.dataset[key] + (on ? " ✓" : "");
    });
    update();
  }));
  wire(".wear-color", "color", v => { color = v; });
  wire(".wear-size", "size", v => { size = v; });
  file.addEventListener("change", () => {
    const f = file.files && file.files[0];
    if (!f || !f.type.startsWith("image/") || f.size > 4000000) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => { img.setAttribute("href", String(reader.result)); text.setAttribute("opacity", "0"); });
    reader.readAsDataURL(f);
  });
  update();
})();

// Reveal al scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(n => io.observe(n));

// «Lo que dicen»: rotación editorial de frases de cada rama
(function () {
  const stage = $("#voicesStage");
  if (!stage) return;
  const voices = [...stage.querySelectorAll(".voice")];
  const indexBtns = [...document.querySelectorAll("[data-voice]")];
  const count = $("#voicesCount"), bar = $("#voicesProgress");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DUR = 5200;
  let cur = 0, timer = null, visible = false, paused = false;
  function show(i) {
    cur = (i + voices.length) % voices.length;
    voices.forEach((v, j) => {
      v.classList.toggle("is-active", j === cur);
      if (j === cur) v.removeAttribute("aria-hidden"); else v.setAttribute("aria-hidden", "true");
    });
    indexBtns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === cur)));
    stage.style.setProperty("--vh", voices[cur].dataset.hue || 95);
    count.textContent = "0" + (cur + 1) + " / 0" + voices.length;
    bar.style.transition = "none"; bar.style.transform = "scaleX(0)";
    if (!reduce && visible && !paused) {
      void bar.offsetWidth;
      bar.style.transition = "transform " + DUR + "ms linear";
      bar.style.transform = "scaleX(1)";
    }
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function play() {
    stop();
    if (reduce || !visible || paused || document.hidden) return;
    timer = setInterval(() => show(cur + 1), DUR);
    show(cur);
  }
  $("#voicePrev").addEventListener("click", () => { show(cur - 1); play(); });
  $("#voiceNext").addEventListener("click", () => { show(cur + 1); play(); });
  indexBtns.forEach(b => b.addEventListener("click", () => { show(Number(b.dataset.voice)); play(); }));
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { show(cur + 1); play(); }
    if (e.key === "ArrowLeft") { show(cur - 1); play(); }
  });
  ["pointerenter", "focusin"].forEach(ev => stage.addEventListener(ev, () => { paused = true; stop(); show(cur); }));
  stage.addEventListener("pointerleave", () => { paused = false; play(); });
  stage.addEventListener("focusout", e => { if (!stage.contains(e.relatedTarget)) { paused = false; play(); } });
  document.addEventListener("visibilitychange", play);
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; play(); }), { threshold: 0.25 }).observe(stage);
  show(0);
})();

// ===== Inspiraciones nuevas: palabras, contador, magnéticos, progreso, apilado =====
(function () {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  // 1. Titulares palabra por palabra
  if (!reduce && "IntersectionObserver" in window) {
    const wio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("words-in"); wio.unobserve(e.target); }
    }), { threshold: 0.35 });
    document.querySelectorAll("h2.big").forEach(h => {
      let idx = 0;
      [...h.childNodes].forEach(node => {
        if (node.nodeType !== 3 || !node.textContent.trim()) return;
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
          const w = el("span", "word", part); w.style.setProperty("--wi", idx++);
          frag.appendChild(w);
        });
        h.replaceChild(frag, node);
      });
      if (idx > 1) { h.classList.add("words"); wio.observe(h); }
    });
  }
  // 2. Contador de secciones de cristal
  const secs = [...document.querySelectorAll("main section, body > section")];
  if (secs.length > 1) {
    const pill = el("div", "sec-counter"); pill.setAttribute("aria-hidden", "true");
    const num = el("b", "", "01"), tot = el("span", "", "/ " + String(secs.length).padStart(2, "0"));
    pill.append(num, tot); document.body.appendChild(pill);
    const sio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        num.textContent = String(secs.indexOf(e.target) + 1).padStart(2, "0");
        pill.classList.remove("tick"); void pill.offsetWidth; pill.classList.add("tick");
      }
    }), { rootMargin: "-45% 0px -45% 0px" });
    secs.forEach(s => sio.observe(s));
  }
  // 3. Botones magnéticos (WhatsApp incluido, sin tocar enlaces)
  if (fine && !reduce) document.querySelectorAll(".btn, .wa-float").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18) + "px " + ((e.clientY - r.top - r.height / 2) * 0.28) + "px";
    });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  });
  // 4. Barra de progreso de lectura + marquesina reactiva
  const bar = el("div", "read-progress"); bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  const mq = $(".marquee"); let lastY = scrollY, base = null, ticking = false;
  addEventListener("scroll", () => {
    if (mq && !reduce) {
      const v = Math.min(Math.abs(scrollY - lastY), 90);
      mq.style.setProperty("--mq-boost", String(1 + v / 14));
      clearTimeout(base); base = setTimeout(() => mq.style.setProperty("--mq-boost", "1"), 240);
    }
    lastY = scrollY;
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ")";
    });
  }, { passive: true });
})();
