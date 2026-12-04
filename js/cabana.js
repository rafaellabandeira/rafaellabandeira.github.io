// Cabañas Río Mundo · menú móvil y carrusel de fotos de las páginas de cada cabaña.
// (Sustituye a main.js en estas páginas: aquí no hay motor de reservas.)
(function () {
  var hamburger = document.getElementById("hamburger");
  var navMenu = document.getElementById("navMenu");
  if (hamburger) {
    hamburger.addEventListener("click", function () {
      if (navMenu) navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
    });
  }

  document.querySelectorAll(".carousel-container").forEach(function (cont) {
    var slides = cont.querySelectorAll(".carousel-slide");
    if (!slides.length) return;
    var prev = cont.querySelector(".carousel-button.prev");
    var next = cont.querySelector(".carousel-button.next");
    var actual = 0;

    // Las fotos se cargan solas según se van viendo (la primera, al abrir la página)
    slides.forEach(function (s, i) {
      var img = s.querySelector("img");
      if (img && i > 0) { img.setAttribute("loading", "lazy"); img.setAttribute("decoding", "async"); }
    });

    if (getComputedStyle(cont).position === "static") cont.style.position = "relative";
    var cuenta = document.createElement("div");
    cuenta.setAttribute("aria-live", "polite");
    cuenta.style.cssText = "position:absolute;bottom:10px;right:12px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:3px 10px;border-radius:12px;z-index:3;pointer-events:none";
    cont.appendChild(cuenta);

    function mostrar(n) {
      actual = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.style.display = i === actual ? "block" : "none";
        s.classList.toggle("active", i === actual);
      });
      cuenta.textContent = (actual + 1) + " / " + slides.length;
      // Precarga la siguiente para que el cambio sea inmediato
      var sig = slides[(actual + 1) % slides.length].querySelector("img");
      if (sig) sig.setAttribute("loading", "eager");
    }

    if (prev) { prev.setAttribute("aria-label", "Foto anterior"); prev.addEventListener("click", function () { mostrar(actual - 1); }); }
    if (next) { next.setAttribute("aria-label", "Foto siguiente"); next.addEventListener("click", function () { mostrar(actual + 1); }); }

    // Deslizar con el dedo en el móvil
    var x0 = null;
    cont.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    cont.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) mostrar(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });

    mostrar(0);
  });
})();

