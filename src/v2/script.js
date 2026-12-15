(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // WhatsApp
  var num = String(window.DEVEGO_WHATSAPP || "").replace(/[^0-9X]/gi, ""); // mantém o placeholder 55XXXXXXXXXXX até ser trocado
  var defaultMsg = window.DEVEGO_WHATSAPP_MSG || "Olá, Diego! Quero uma proposta.";
  document.querySelectorAll("a.js-wa").forEach(function(a){
    var msg = a.getAttribute("data-msg") || defaultMsg;
    a.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
    a.target = "_blank"; a.rel = "noopener";
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Tema claro/escuro
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  function applyTheme(t){
    if (t === "light") root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
    toggle.setAttribute("aria-pressed", t === "light" ? "true" : "false");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "light" ? "#F6F8FC" : "#0A1628");
  }
  var saved = null; try { saved = localStorage.getItem("deviego-theme"); } catch(e){}
  applyTheme(saved === "light" ? "light" : "dark");
  toggle.addEventListener("click", function(){
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("deviego-theme", next); } catch(e){}
  });

  // Menu mobile
  var burger = document.getElementById("burger"), menu = document.getElementById("mobileMenu");
  burger.addEventListener("click", function(){
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ menu.classList.remove("open"); }); });

  // Contador de clientes: 1.000 -> 3.000
  var counter = document.getElementById("clientCounter");
  function fmt(n){ return "+" + Math.round(n).toLocaleString("pt-BR"); }
  function runCounter(){
    if (!counter || reduce) { if (counter) counter.textContent = "+3.000"; return; }
    var from = +counter.dataset.from, to = +counter.dataset.to, dur = 2000, start = null;
    counter.textContent = fmt(from);
    function tick(ts){
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      counter.textContent = fmt(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(tick); else counter.textContent = "+3.000";
    }
    requestAnimationFrame(tick);
  }

  // Revelar ao rolar + gatilhos de animação
  var chart = document.getElementById("growthChart");
  var timeline = document.getElementById("timeline");
  if (reduce) {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
    if (chart) chart.classList.add("play");
    if (timeline) timeline.classList.add("play");
    runCounter();
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add("in");
        if (el === chart) chart.classList.add("play");
        if (el === timeline) timeline.classList.add("play");
        if (el === counter) runCounter();
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
    if (chart) io.observe(chart);
    if (timeline) io.observe(timeline);
    if (counter) io.observe(counter);
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
    if (chart) chart.classList.add("play");
    if (timeline) timeline.classList.add("play");
  }
})();
