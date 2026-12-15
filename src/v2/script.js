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

  var header = document.querySelector(".header");
  function onScroll(){
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Tema claro/escuro
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  function applyTheme(t){
    if (t === "dark") root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    toggle.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#16233D" : "#F5F7FB");
    root.dispatchEvent(new Event("deviego-theme"));
  }
  var saved = null; try { saved = localStorage.getItem("deviego-theme"); } catch(e){}
  applyTheme(saved === "dark" ? "dark" : "light");
  toggle.addEventListener("click", function(){
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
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
    function shown(el){
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    }
    function activate(el){
      el.classList.add("in");
      if (el === chart) chart.classList.add("play");
      if (el === timeline) timeline.classList.add("play");
      if (el === counter) runCounter();
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        activate(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function(el){
      if (shown(el)) activate(el); else io.observe(el);
    });
    if (chart) { if (shown(chart)) activate(chart); else io.observe(chart); }
    if (timeline) { if (shown(timeline)) activate(timeline); else io.observe(timeline); }
    if (counter && !counter.classList.contains("in")) { if (shown(counter)) activate(counter); else io.observe(counter); }
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
    if (chart) chart.classList.add("play");
    if (timeline) timeline.classList.add("play");
  }
  initOffer();
  initHow();
  initFooter();
  watchLine(document.getElementById("journey"));
  watchLine(document.getElementById("steps"));

  function watchLine(el){
    if (!el) return;
    var mark = function(){ el.classList.add("is-in"); };
    if (reduce) { mark(); return; }
    if (!("IntersectionObserver" in window)) { mark(); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        mark();
        io.disconnect();
      });
    }, { threshold: 0.2 });
    io.observe(el);
  }

  function initOffer(){
    var board = document.getElementById("offerBoard");
    var sheet = document.getElementById("offerSheet");
    var focus = document.getElementById("offerFocus");
    var band = document.getElementById("offerBand");
    if (!board || !sheet || !focus) return;
    var locked = +(board.getAttribute("data-active") || 0);
    var shown = locked;
    function lastCol(){
      var n = board.querySelectorAll("thead [data-col]").length;
      return Math.max(0, n - 1);
    }
    var hoverTimer = 0;
    var leaveTimer = 0;
    var x = 0, w = 80, vx = 0, vw = 0, tx = 0, tw = 80, running = false;

    function cols(){ return board.querySelectorAll("[data-col]"); }
    function paint(i){
      board.setAttribute("data-active", String(i));
      cols().forEach(function(el){
        el.classList.toggle("is-on", el.getAttribute("data-col") === String(i));
      });
      board.querySelectorAll(".offer-pills button").forEach(function(btn){
        var on = btn.getAttribute("data-pick") === String(i);
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });
    }
    function metrics(i){
      var cell = board.querySelector('thead [data-col="' + i + '"]');
      if (!cell) return null;
      var a = cell.getBoundingClientRect();
      var b = sheet.getBoundingClientRect();
      var bleed = 6;
      if (a.width < 2) return null;
      return { x: a.left - b.left - bleed, w: a.width + bleed * 2 };
    }
    function apply(){
      focus.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
      focus.style.width = Math.max(0, w).toFixed(2) + "px";
    }
    function step(){
      var pull = 0.16, drag = 0.74;
      vx = (vx + (tx - x) * pull) * drag;
      vw = (vw + (tw - w) * pull) * drag;
      x += vx;
      w += vw;
      apply();
      if (Math.abs(tx - x) > 0.35 || Math.abs(tw - w) > 0.35 || Math.abs(vx) > 0.35 || Math.abs(vw) > 0.35) {
        requestAnimationFrame(step);
      } else {
        x = tx; w = tw; vx = 0; vw = 0;
        apply();
        running = false;
      }
    }
    function go(i, jump){
      shown = i;
      paint(i);
      var m = metrics(i);
      if (!m) { board.classList.add("is-ready"); return; }
      tx = m.x; tw = m.w;
      if (jump || reduce) {
        x = tx; w = tw; vx = 0; vw = 0;
        apply();
        running = false;
      } else if (!running) {
        running = true;
        requestAnimationFrame(step);
      }
      board.classList.add("is-ready");
    }
    function aim(i, commit){
      if (commit) locked = i;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function(){ go(i, false); }, reduce ? 0 : 80);
    }
    sheet.addEventListener("pointerover", function(e){
      var col = e.target.closest("[data-col]");
      var row = e.target.closest("tbody tr");
      sheet.querySelectorAll("tbody tr.is-row").forEach(function(r){ r.classList.remove("is-row"); });
      if (row) row.classList.add("is-row");
      if (!col || window.innerWidth <= 860) return;
      var id = +col.getAttribute("data-col");
      if (id === shown) return;
      clearTimeout(leaveTimer);
      aim(id, false);
    });
    sheet.addEventListener("pointerleave", function(){
      sheet.querySelectorAll("tr.is-row").forEach(function(r){ r.classList.remove("is-row"); });
      clearTimeout(hoverTimer);
      leaveTimer = setTimeout(function(){ go(locked, false); }, reduce ? 0 : 140);
    });
    sheet.addEventListener("click", function(e){
      var col = e.target.closest("[data-col]");
      if (!col) return;
      clearTimeout(hoverTimer);
      locked = +col.getAttribute("data-col");
      go(locked, false);
    });
    board.querySelectorAll(".offer-pills button").forEach(function(btn){
      btn.addEventListener("click", function(){
        locked = +btn.getAttribute("data-pick");
        go(locked, reduce);
      });
    });
    board.addEventListener("keydown", function(e){
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var next = locked + (e.key === "ArrowRight" ? 1 : -1);
      if (next < 0 || next > lastCol()) return;
      e.preventDefault();
      locked = next;
      go(locked, reduce);
    });
    var drag = null;
    var tray = board.querySelector(".offer-tray");
    if (tray) {
      tray.addEventListener("pointerdown", function(e){
        if (window.innerWidth > 860) return;
        drag = { x: e.clientX, y: e.clientY };
      });
      window.addEventListener("pointerup", function(e){
        if (!drag) return;
        var dx = e.clientX - drag.x;
        var dy = e.clientY - drag.y;
        drag = null;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
        var next = locked + (dx < 0 ? 1 : -1);
        if (next < 0 || next > lastCol()) return;
        locked = next;
        go(locked, reduce);
      });
    }
    window.addEventListener("resize", function(){ go(locked, true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ go(locked, true); });
    go(locked, true);

    if (band && !reduce) {
      band.classList.add("js");
      var seen = function(){
        var r = band.getBoundingClientRect();
        return r.top < window.innerHeight * 0.92 && r.bottom > 0;
      };
      var mark = function(){ band.classList.add("is-in"); };
      if (seen()) mark();
      else if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            if (!en.isIntersecting) return;
            mark();
            io.disconnect();
          });
        }, { threshold: 0.12 });
        io.observe(band);
      } else mark();
    }
  }

  function initHow(){
    var timeline = document.getElementById("timeline");
    var demo = document.getElementById("howDemo");
    if (!timeline || !demo) return;
    var steps = timeline.querySelectorAll(".tstep");
    var title = demo.querySelector("[data-how='title']");
    var text = demo.querySelector("[data-how='text']");
    var label = demo.querySelector("[data-how='n']");
    var dots = demo.querySelectorAll(".how-dots i");
    function show(i){
      steps.forEach(function(s, n){
        var on = n === i;
        s.classList.toggle("is-on", on);
        s.setAttribute("aria-selected", on ? "true" : "false");
      });
      var s = steps[i];
      if (!s) return;
      if (label) label.textContent = s.querySelector(".n").textContent;
      if (title) title.textContent = s.querySelector("h3").textContent;
      if (text) text.textContent = s.querySelector("p").textContent;
      dots.forEach(function(d, n){ d.classList.toggle("on", n === i); });
    }
    steps.forEach(function(s, i){
      s.setAttribute("tabindex", "0");
      s.setAttribute("role", "tab");
      s.addEventListener("click", function(){ show(i); });
      s.addEventListener("focus", function(){ show(i); });
      s.addEventListener("pointerenter", function(){
        if (window.matchMedia("(hover: hover)").matches) show(i);
      });
      s.addEventListener("keydown", function(e){
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        var next = i + (e.key === "ArrowDown" ? 1 : -1);
        if (next < 0 || next >= steps.length) return;
        steps[next].focus();
      });
    });
    show(0);
  }

  function initFooter(){
    var foot = document.getElementById("siteFoot");
    var canvas = document.getElementById("footMist");
    var word = document.getElementById("footWord");
    if (word) {
      var fit = function(){
        word.style.fontSize = "100px";
        word.style.alignSelf = "flex-start";
        word.style.width = "max-content";
        var natural = word.getBoundingClientRect().width || 1;
        word.style.alignSelf = "";
        word.style.width = "";
        var avail = (foot ? foot.clientWidth : window.innerWidth) * 0.98;
        var size = Math.max(56, Math.floor(100 * avail / natural));
        word.style.fontSize = size + "px";
      };
      fit();
      window.addEventListener("resize", fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

      var letters = word.querySelectorAll(".mk");
      var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
      if (fine && !reduce && letters.length) {
        var lifts = [];
        var targets = [];
        var i;
        for (i = 0; i < letters.length; i++) { lifts.push(0); targets.push(0); }
        var lifting = false;
        function glide(){
          var done = true;
          for (var n = 0; n < letters.length; n++) {
            var delta = targets[n] - lifts[n];
            lifts[n] += delta * 0.18;
            if (Math.abs(delta) > 0.01) done = false;
            if (lifts[n] < 0.012 && targets[n] === 0) {
              letters[n].style.transform = "";
              letters[n].style.opacity = "";
            } else {
              letters[n].style.transform = "translateY(" + (-lifts[n] * 12).toFixed(2) + "px)";
              letters[n].style.opacity = String(0.45 + lifts[n] * 0.55);
            }
          }
          if (!done) requestAnimationFrame(glide);
          else lifting = false;
        }
        function kick(){ if (!lifting) { lifting = true; requestAnimationFrame(glide); } }
        word.addEventListener("pointermove", function(e){
          letters.forEach(function(el, idx){
            var r = el.getBoundingClientRect();
            var dist = Math.abs(e.clientX - (r.left + r.width / 2));
            var reach = Math.max(48, r.width * 2.4);
            var t = Math.max(0, 1 - dist / reach);
            targets[idx] = t * t * (3 - 2 * t);
          });
          kick();
        });
        word.addEventListener("pointerleave", function(){
          targets.forEach(function(_, idx){ targets[idx] = 0; });
          kick();
        });
      }
    }

    if (!canvas || !foot || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var mistOn = true;
    var started = 0;
    function size(){
      var r = foot.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      canvas.style.width = r.width + "px";
      canvas.style.height = r.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(still, t){
      var w = foot.clientWidth, h = foot.clientHeight;
      ctx.clearRect(0, 0, w, h);
      var band, x, y, amp, g;
      for (band = 0; band < 4; band++) {
        amp = still ? 0 : (w < 800 ? 4 : 8) + band * (w < 800 ? 2 : 5);
        y = h * (0.38 + band * 0.12);
        g = ctx.createLinearGradient(0, y - 50, 0, h);
        var dark = document.documentElement.getAttribute("data-theme") === "dark";
        var rgb = dark ? "143, 184, 255" : "36, 86, 196";
        var light = w < 800 ? 0.45 : 1;
        var base = dark ? 0.07 : 0.045;
        g.addColorStop(0, "rgba(" + rgb + ", 0)");
        g.addColorStop(0.5, "rgba(" + rgb + ", " + ((base + band * 0.02) * light) + ")");
        g.addColorStop(1, "rgba(" + rgb + ", " + ((base * 2 + band * 0.03) * light) + ")");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (x = 0; x <= w; x += 18) {
          var wave = still ? 0 : Math.sin(x * 0.007 + t * (0.22 + band * 0.05) + band) * amp + Math.sin(x * 0.018 - t * 0.15) * amp * 0.3;
          ctx.lineTo(x, y + wave);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      }
    }
    function frame(ts){
      if (!mistOn) return;
      if (!started) started = ts;
      draw(false, (ts - started) / 1000);
      requestAnimationFrame(frame);
    }
    size();
    if (reduce) draw(true, 0);
    else requestAnimationFrame(frame);
    window.addEventListener("resize", function(){
      size();
      if (reduce) draw(true, 0);
    });
    document.documentElement.addEventListener("deviego-theme", function(){
      if (reduce || !mistOn) draw(true, 0);
    });
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          var was = mistOn;
          mistOn = en.isIntersecting;
          if (mistOn && !was) requestAnimationFrame(frame);
        });
      }, { threshold: 0 });
      io.observe(foot);
    }
  }
})();
