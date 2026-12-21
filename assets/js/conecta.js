/* ==========================================================================
   CONECTA · componentes didácticos animados
   Cada componente se activa por su clase CSS (ver S01 como ejemplo de uso)
   ========================================================================== */
(function () {
  "use strict";

  var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Ejecuta fn cuando el elemento entra en pantalla (una sola vez). */
  function alVerse(el, fn, umbral) {
    if (!("IntersectionObserver" in window)) { fn(); return; }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { io.disconnect(); fn(); }
      });
    }, { threshold: umbral || 0.35 });
    io.observe(el);
  }

  function reiniciarClase(el, clase) {
    el.classList.remove(clase);
    void el.getBoundingClientRect(); // fuerza reflujo para reiniciar animaciones CSS
    el.classList.add(clase);
  }

  /* ---------------- 1. Flujo IoT: clic en nodos y recorrido paso a paso ---------------- */
  function iniciarFlujo(fig) {
    var nodos = Array.prototype.slice.call(fig.querySelectorAll(".cx-nodo"));
    nodos.sort(function (a, b) { return (+a.dataset.orden || 0) - (+b.dataset.orden || 0); });
    var leyenda = fig.querySelector(".cx-leyenda");
    var inicial = leyenda ? leyenda.innerHTML : "";
    var i = -1, temporizador = null;

    function mostrar(k) {
      nodos.forEach(function (n) { n.classList.remove("cx-activo"); });
      if (k < 0 || k >= nodos.length) { if (leyenda) leyenda.innerHTML = inicial; return; }
      var n = nodos[k];
      n.classList.add("cx-activo");
      if (leyenda) leyenda.innerHTML = "<b>" + (k + 1) + ". " + n.dataset.tit + ":</b> " + n.dataset.info;
      if (leyenda) reiniciarClase(leyenda, "cx-flash");
      i = k;
    }
    function parar() { clearInterval(temporizador); temporizador = null; var b = fig.querySelector('[data-cx="auto"]'); if (b) b.textContent = "▶ Reproducir recorrido"; }

    nodos.forEach(function (n, k) { n.addEventListener("click", function () { parar(); mostrar(k); }); });
    var bSig = fig.querySelector('[data-cx="siguiente"]');
    if (bSig) bSig.addEventListener("click", function () { parar(); mostrar((i + 1) % nodos.length); });
    var bAuto = fig.querySelector('[data-cx="auto"]');
    if (bAuto) bAuto.addEventListener("click", function () {
      if (temporizador) { parar(); return; }
      bAuto.textContent = "⏸ Pausar";
      mostrar((i + 1) % nodos.length);
      temporizador = setInterval(function () {
        if (i + 1 >= nodos.length) { parar(); mostrar(-1); i = -1; return; }
        mostrar(i + 1);
      }, 1800);
    });
  }

  /* ---------------- 2. Curva de temperatura que se dibuja ---------------- */
  function iniciarHelada(fig) {
    var curvas = Array.prototype.slice.call(fig.querySelectorAll(".cx-curva"));
    var relojes = fig.querySelectorAll(".cx-reloj");
    function poner(txt) { relojes.forEach(function (r) { r.textContent = "🕒 " + txt; }); }
    var dur = +(fig.dataset.duracion || 7);
    var horas = (fig.dataset.horas || "").split(",");
    var largos = curvas.map(function (c) { return c.getTotalLength(); });
    var raf = null;

    function fijar(p) {
      curvas.forEach(function (c, k) {
        c.style.strokeDasharray = largos[k];
        c.style.strokeDashoffset = largos[k] * (1 - p);
      });
      fig.querySelectorAll(".cx-agua").forEach(function (g) {
        var desde = +(g.dataset.desde || 1), hasta = +(g.dataset.hasta || 0);
        g.style.transform = "scaleY(" + Math.max(0, desde + (hasta - desde) * p) + ")";
      });
    }
    function animar() {
      cancelAnimationFrame(raf);
      fijar(0);
      fig.querySelectorAll(".cx-marca").forEach(function (m) {
        m.style.setProperty("--cx-retraso", (dur * (+m.dataset.t || 0)) + "s");
      });
      reiniciarClase(fig, "cx-play");
      if (reducir) { fijar(1); if (horas.length > 1) poner(horas[horas.length - 1]); return; }
      var t0 = null;
      function cuadro(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / (dur * 1000), 1);
        fijar(p);
        if (horas.length > 1) poner(horas[Math.min(Math.floor(p * (horas.length - 1) + 0.0001), horas.length - 1)]);
        if (p < 1) raf = requestAnimationFrame(cuadro);
      }
      raf = requestAnimationFrame(cuadro);
    }
    fijar(0);
    alVerse(fig, animar, 0.5);
    var b = fig.querySelector('[data-cx="repetir"]');
    if (b) b.addEventListener("click", animar);
  }

  /* ---------------- 3. Animaciones CSS que arrancan al verse (Venn, etc.) ---------------- */
  function iniciarReproducible(fig) {
    alVerse(fig, function () { reiniciarClase(fig, "cx-play"); }, 0.5);
    var b = fig.querySelector('[data-cx="repetir"]');
    if (b) b.addEventListener("click", function () { reiniciarClase(fig, "cx-play"); });
  }

  /* ---------------- 4. Línea de tiempo ---------------- */
  function iniciarLinea(lt) {
    var hitos = lt.querySelectorAll(".cx-th");
    hitos.forEach(function (h, k) {
      h.addEventListener("click", function () { h.classList.toggle("cx-abierto"); });
      alVerse(h, function () { setTimeout(function () { h.classList.add("cx-visible"); }, reducir ? 0 : k * 120); }, 0.2);
    });
  }

  /* ---------------- 5. Tarjetas que giran (toque en móvil) ---------------- */
  function iniciarTarjetas(c) {
    c.querySelectorAll(".cx-tarjeta").forEach(function (t) {
      t.addEventListener("click", function () { t.classList.toggle("cx-girada"); });
    });
  }

  /* ---------------- 6. Autoevaluación rápida ---------------- */
  function iniciarQuiz(q) {
    var pregs = q.querySelectorAll(".cx-preg");
    var marcador = q.querySelector(".cx-marcador");
    var aciertos = 0, respondidas = 0;
    function actualizar() {
      if (marcador) marcador.textContent = "Aciertos: " + aciertos + " de " + pregs.length + (respondidas === pregs.length ? (aciertos === pregs.length ? " 🎉 ¡Excelente!" : " · vuelve a leer 2.2 y revisa las que fallaste") : "");
    }
    pregs.forEach(function (p) {
      var ops = (p.dataset.ops || "Sí|No").split("|");
      var caja = document.createElement("div");
      caja.className = "cx-ops";
      ops.forEach(function (o) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = o;
        b.addEventListener("click", function () {
          if (p.dataset.hecho) return;
          p.dataset.hecho = "1";
          respondidas++;
          var ok = o === p.dataset.resp;
          if (ok) aciertos++;
          p.classList.add(ok ? "cx-ok" : "cx-mal");
          var fb = p.querySelector(".cx-fb");
          if (fb) fb.innerHTML = (ok ? "✔ <b>Correcto.</b> " : "✘ <b>Respuesta: " + p.dataset.resp + ".</b> ") + fb.innerHTML;
          actualizar();
        });
        caja.appendChild(b);
      });
      var fb = p.querySelector(".cx-fb");
      p.insertBefore(caja, fb);
    });
    actualizar();
  }


  /* ---------------- 7. Selector: botones que muestran partes de una figura ---------------- */
  function iniciarSelector(fig) {
    var botones = fig.querySelectorAll("[data-sel]");
    function elegir(v) {
      botones.forEach(function (b) { b.classList.toggle("cx-elegido", b.dataset.sel === v); });
      fig.querySelectorAll("[data-ver]").forEach(function (el) {
        el.classList.toggle("cx-on", (" " + el.dataset.ver + " ").indexOf(" " + v + " ") >= 0);
      });
    }
    botones.forEach(function (b) { b.addEventListener("click", function () { elegir(b.dataset.sel); }); });
    if (botones.length) elegir(fig.dataset.inicial || botones[0].dataset.sel);
  }

  /* ---------------- 8. Deslizador de umbral: aciertos, falsas alarmas y eventos perdidos ---------------- */
  function iniciarDeslizador(fig) {
    var svg = fig.querySelector("svg"), rango = fig.querySelector("input[type=range]");
    var salida = fig.querySelector(".cx-valor");
    var pts = (fig.dataset.puntos || "").split(";").map(function (s) { var p = s.split(":"); return { x: +p[0], c: +p[1] }; });
    var min = +rango.min, max = +rango.max, X0 = 40, X1 = 600;
    function px(v) { return X0 + (v - min) / (max - min) * (X1 - X0); }
    var ns = "http://www.w3.org/2000/svg";
    function el(tag, at) { var e = document.createElementNS(ns, tag); for (var k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; }
    var zona = el("rect", { x: X0, y: 18, height: 112, width: 0, "class": "cx-zona" });
    el("line", { x1: X0, y1: 132, x2: X1, y2: 132, "class": "cx-eje" });
    for (var v = min; v <= max; v++) { el("line", { x1: px(v), y1: 132, x2: px(v), y2: 137, "class": "cx-eje" }); el("text", { x: px(v), y: 150, "text-anchor": "middle", "class": "cx-etq" }).textContent = v + " °C"; }
    el("text", { x: X0, y: 34, "class": "cx-etq" }).textContent = fig.dataset.etq1 || "Clase 1";
    el("text", { x: X0, y: 88, "class": "cx-etq" }).textContent = fig.dataset.etq0 || "Clase 0";
    var circulos = pts.map(function (p) { return el("circle", { cx: px(p.x), cy: p.c ? 56 : 110, r: 9 }); });
    var linea = el("line", { y1: 14, y2: 132, "class": "cx-corte" });
    function actualizar() {
      var u = +rango.value, n = { vp: 0, fp: 0, fn: 0, vn: 0 };
      zona.setAttribute("width", Math.max(0, px(u) - X0));
      linea.setAttribute("x1", px(u)); linea.setAttribute("x2", px(u));
      pts.forEach(function (p, k) {
        var avisa = p.x < u, t = p.c ? (avisa ? "vp" : "fn") : (avisa ? "fp" : "vn");
        n[t]++;
        circulos[k].setAttribute("class", "cx-pt cx-" + t);
      });
      if (salida) salida.textContent = u.toFixed(1).replace(".", ",") + " °C";
      fig.querySelectorAll("[data-cuenta]").forEach(function (c) { c.textContent = n[c.dataset.cuenta]; });
    }
    rango.addEventListener("input", actualizar);
    actualizar();
  }

  /* ---------------- 9. Flujo de datos: regla de un dato vs. regla con ventana ---------------- */
  function iniciarStream(fig) {
    var datos = (fig.dataset.datos || "").split(",").map(function (s) { var p = s.split("="); return { h: p[0], v: +p[1] }; });
    var lim = +(fig.dataset.limite || 1), vent = +(fig.dataset.ventana || 4), caida = +(fig.dataset.caida || 1);
    var rv = (fig.dataset.valido || "-40,60").split(",").map(Number);
    var rejilla = fig.querySelector(".cx-rejilla-d");
    rejilla.style.setProperty("--cx-cols", datos.length);
    var filas = ["Dato", "Un dato", "Ventana"].map(function (t, f) {
      var r = { cab: document.createElement("div"), celdas: [] };
      r.cab.className = "cx-cab"; r.cab.textContent = (fig.dataset["fila" + f] || t);
      rejilla.appendChild(r.cab);
      datos.forEach(function () { var c = document.createElement("div"); c.className = "cx-cel-d"; rejilla.appendChild(c); r.celdas.push(c); });
      return r;
    });
    var validos = [], resultados = datos.map(function (d) {
      var ok = d.v >= rv[0] && d.v <= rv[1], b;
      if (!ok) b = "🗑️";
      else { validos.push(d.v); var w = validos.slice(-vent); b = (w.length >= vent && w[0] - w[w.length - 1] >= caida) ? "🚨" : "·"; }
      return { a: d.v < lim ? "🚨" : "·", b: b, ok: ok, w: validos.slice(-vent).length };
    });
    datos.forEach(function (d, k) {
      filas[0].celdas[k].innerHTML = "<small>" + d.h + "</small><b>" + String(d.v).replace(".", ",") + "</b>";
      filas[1].celdas[k].textContent = resultados[k].a;
      filas[2].celdas[k].textContent = resultados[k].b;
      if (resultados[k].a === "🚨") filas[1].celdas[k].classList.add("cx-alarma");
      if (resultados[k].b === "🚨") filas[2].celdas[k].classList.add("cx-alarma");
    });
    var paso = -1, temp = null;
    function mostrar(k) {
      paso = k;
      datos.forEach(function (d, j) { filas.forEach(function (f) { f.celdas[j].classList.toggle("cx-ver", j <= k); }); filas[0].celdas[j].classList.remove("cx-en-ventana"); });
      if (k >= 0 && resultados[k].ok) {
        var cuenta = 0;
        for (var j = k; j >= 0 && cuenta < vent; j--) if (resultados[j].ok) { filas[0].celdas[j].classList.add("cx-en-ventana"); cuenta++; }
      }
      fig.classList.toggle("cx-fin", k >= datos.length - 1);
    }
    function parar() { clearInterval(temp); temp = null; }
    function reproducir() {
      parar(); mostrar(-1);
      if (reducir) { mostrar(datos.length - 1); return; }
      temp = setInterval(function () { if (paso >= datos.length - 1) { parar(); return; } mostrar(paso + 1); }, 700);
    }
    mostrar(-1);
    alVerse(fig, reproducir, 0.4);
    var b = fig.querySelector('[data-cx="repetir"]'); if (b) b.addEventListener("click", reproducir);
    var s = fig.querySelector('[data-cx="siguiente"]'); if (s) s.addEventListener("click", function () { parar(); mostrar(Math.min(paso + 1, datos.length - 1)); });
  }

  /* ---------------- 10. Convolución: un filtro 3x3 recorre la imagen ---------------- */
  function iniciarConv(fig) {
    var img = fig.dataset.img.split(",").map(function (r) { return r.split("").map(Number); });
    var ker = fig.dataset.filtro.split(";").map(function (r) { return r.split(",").map(Number); });
    var N = img.length, M = N - 2;
    function rejilla(sel, n) { var g = fig.querySelector(sel); g.style.setProperty("--cx-n", n); var c = []; for (var i = 0; i < n * n; i++) { var d = document.createElement("div"); g.appendChild(d); c.push(d); } return c; }
    var ci = rejilla(".cx-img", N), ck = rejilla(".cx-ker", 3), co = rejilla(".cx-mapa", M);
    img.forEach(function (r, i) { r.forEach(function (v, j) { ci[i * N + j].className = v ? "cx-claro" : ""; }); });
    ker.forEach(function (r, i) { r.forEach(function (v, j) { ck[i * 3 + j].textContent = v; ck[i * 3 + j].className = v > 0 ? "cx-pos" : (v < 0 ? "cx-neg" : ""); }); });
    var salida = [];
    for (var i = 0; i < M; i++) for (var j = 0; j < M; j++) {
      var s = 0; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) s += img[i + a][j + b] * ker[a][b];
      salida.push(s);
    }
    var info = fig.querySelector(".cx-leyenda"), paso = -1, temp = null;
    function mostrar(k) {
      paso = k;
      ci.forEach(function (c) { c.classList.remove("cx-foco"); });
      co.forEach(function (c, m) {
        c.textContent = m <= k ? salida[m] : "";
        c.className = m <= k ? (salida[m] > 0 ? "cx-pos" : (salida[m] < 0 ? "cx-neg" : "cx-cero-c")) : "";
        if (m === k) c.classList.add("cx-foco");
      });
      if (k < 0) return;
      var i = Math.floor(k / M), j = k % M;
      for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) ci[(i + a) * N + j + b].classList.add("cx-foco");
      if (info) info.innerHTML = "<b>Paso " + (k + 1) + " de " + salida.length + ":</b> multiplica cada píxel de la ventana por el número del filtro y suma: <b>" + salida[k] + "</b>." + (salida[k] ? " ¡Aquí hay un borde!" : " Zona pareja: sin borde.");
    }
    function parar() { clearInterval(temp); temp = null; var b = fig.querySelector('[data-cx="auto"]'); if (b) b.textContent = "▶ Recorrer la imagen"; }
    var bA = fig.querySelector('[data-cx="auto"]');
    if (bA) bA.addEventListener("click", function () {
      if (temp) { parar(); return; }
      if (paso >= salida.length - 1) mostrar(-1);
      bA.textContent = "⏸ Pausar";
      temp = setInterval(function () { if (paso >= salida.length - 1) { parar(); return; } mostrar(paso + 1); }, reducir ? 60 : 450);
    });
    var bS = fig.querySelector('[data-cx="siguiente"]');
    if (bS) bS.addEventListener("click", function () { parar(); mostrar(paso >= salida.length - 1 ? 0 : paso + 1); });
  }

  /* ---------------- 11. Galería: clic en una foto para ver la realidad ---------------- */
  function iniciarGaleria(g) {
    g.querySelectorAll(".cx-foto").forEach(function (f) {
      f.addEventListener("click", function () { f.classList.toggle("cx-revelada"); });
    });
  }

  var componentes = [
    [".cx-deslizador", iniciarDeslizador],
    [".cx-stream", iniciarStream],
    [".cx-conv", iniciarConv],
    [".cx-galeria", iniciarGaleria],
    [".cx-flujo", iniciarFlujo],
    [".cx-helada", iniciarHelada],
    [".cx-secuencia", iniciarHelada],
    [".cx-selector", iniciarSelector],
    [".cx-venn", iniciarReproducible],
    [".cx-escalonado", iniciarReproducible],
    [".cx-timeline", iniciarLinea],
    [".cx-tarjetas", iniciarTarjetas],
    [".cx-quiz", iniciarQuiz]
  ];

  /* Pausa las animaciones continuas (CSS y SVG) de las figuras que no se ven. */
  var vigia = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      var fig = e.target, fuera = !e.isIntersecting;
      fig.classList.toggle("cx-fuera", fuera);
      fig.querySelectorAll("svg").forEach(function (svg) {
        if (svg.pauseAnimations) { if (fuera) svg.pauseAnimations(); else svg.unpauseAnimations(); }
      });
    });
  }, { rootMargin: "100px" }) : null;

  function iniciar() {
    if (vigia) document.querySelectorAll(".cx-flujo, .cx-ondas").forEach(function (f) {
      var fig = f.closest(".cx-figura") || f;
      if (!fig.dataset.cxVigia) { fig.dataset.cxVigia = "1"; vigia.observe(fig); }
    });
    componentes.forEach(function (c) {
      document.querySelectorAll(c[0]).forEach(function (el) {
        if (el.dataset.cxListo) return;
        el.dataset.cxListo = "1";
        try { c[1](el); } catch (e) { console.error("CONECTA:", c[0], e); }
      });
    });
  }

  // Material for MkDocs con navigation.instant expone document$; si no, DOMContentLoaded.
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(iniciar);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
