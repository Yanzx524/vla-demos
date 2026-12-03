(function () {
  "use strict";

  var demos = window.DEMOS || [];
  var grid = document.getElementById("demo-grid");
  var countEl = document.getElementById("demo-count");
  if (countEl) countEl.textContent = String(demos.length);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function posterFor(src) {
    return String(src).replace(/\.(mp4|webm|mov|m4v)$/i, ".jpg");
  }

  function tryPlay(v) {
    var p = v.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () { /* 浏览器拦截，忽略 */ });
    }
  }

  /* ---------------- lightbox ---------------- */
  var lb = document.getElementById("lightbox");
  var lbInner = document.getElementById("lb-inner");
  var lbClose = document.getElementById("lb-close");

  function openLightbox(d) {
    lbInner.innerHTML = "";

    var v = document.createElement("video");
    v.src = d.src;
    v.controls = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-label", d.title);
    lbInner.appendChild(v);

    var cap = document.createElement("p");
    cap.className = "lb-caption";
    cap.textContent = [d.title, d.instruction].filter(Boolean).join(" · ");
    lbInner.appendChild(cap);

    lb.hidden = false;
    document.body.style.overflow = "hidden";
    tryPlay(v);
  }

  function closeLightbox() {
    lb.hidden = true;
    lbInner.innerHTML = "";
    document.body.style.overflow = "";
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lb && !lb.hidden) closeLightbox();
  });

  /* ---------------- card ---------------- */
  function makeCard(d, i) {
    var n = pad(i + 1);
    var card = document.createElement("article");
    card.className = "card";

    var media = document.createElement("div");
    media.className = "media";

    if (d.src) {
      var v = document.createElement("video");
      v.muted = true;
      v.playsInline = true;
      v.preload = "none";
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-label", d.title);
      v.poster = posterFor(d.src);
      v.src = d.src;
      media.appendChild(v);

      var playBtn = document.createElement("button");
      playBtn.className = "play";
      playBtn.type = "button";
      playBtn.innerHTML = '<span aria-hidden="true">\u25B6</span>';
      playBtn.setAttribute("aria-label", "播放 " + d.title);
      media.appendChild(playBtn);

      var expandBtn = document.createElement("button");
      expandBtn.className = "expand";
      expandBtn.type = "button";
      expandBtn.textContent = "\u2922";
      expandBtn.setAttribute("aria-label", "放大播放");
      media.appendChild(expandBtn);

      var sync = function () {
        media.classList.toggle("is-playing", !v.paused && !v.ended);
      };
      v.addEventListener("play", sync);
      v.addEventListener("pause", sync);
      v.addEventListener("ended", sync);

      var toggle = function (e) {
        e.stopPropagation();
        if (v.paused) tryPlay(v); else v.pause();
      };
      media.addEventListener("click", toggle);
      playBtn.addEventListener("click", toggle);
      expandBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openLightbox(d);
      });
    } else {
      var ph = document.createElement("div");
      ph.className = "placeholder";
      ph.innerHTML =
        '<span class="ph-idx">' + n + "</span>" +
        '<span class="ph-file">assets/videos/demo-' + n + ".mp4</span>";
      media.appendChild(ph);
    }

    var body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML =
      '<div class="card-title-row">' +
        '<span class="idx">' + n + "</span>" +
        '<h3 class="card-title">' + esc(d.title) + "</h3>" +
        (d.tag ? '<span class="tag">' + esc(d.tag) + "</span>" : "") +
      "</div>" +
      (d.instruction
        ? '<p class="instr"><span class="label">指令</span><q>' + esc(d.instruction) + "</q></p>"
        : "") +
      (d.desc ? '<p class="desc">' + esc(d.desc) + "</p>" : "") +
      (d.metric ? '<p class="metric">' + esc(d.metric) + "</p>" : "");

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  /* ---------------- render ---------------- */
  if (!grid) return;

  if (!demos.length) {
    var empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "还没有添加视频。编辑 assets/demos.js 填入 src 即可。";
    grid.appendChild(empty);
    return;
  }

  var frag = document.createDocumentFragment();
  demos.forEach(function (d, i) { frag.appendChild(makeCard(d, i)); });
  grid.appendChild(frag);

  /* 占位链接（data-todo）不要跳转 */
  Array.prototype.forEach.call(document.querySelectorAll("a[data-todo]"), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });
})();
