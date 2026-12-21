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

  var componentes = [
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
