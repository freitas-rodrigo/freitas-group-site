// Publication filter: All / Led by our group / Collaborations (MIT era) / Before MIT
document.querySelectorAll('.filters').forEach(function (bar) {
  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('button'); if (!btn) return;
    var f = btn.dataset.filter;
    bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
    document.querySelectorAll('.pub-year').forEach(function (sec) {
      var shown = 0;
      sec.querySelectorAll('.pub').forEach(function (li) {
        var old = li.hasAttribute('data-premit');
        var ok = f === 'all' || (f === 'premit' ? old : (!old && li.dataset.role === f));
        li.hidden = !ok; if (ok) shown++;
      });
      sec.hidden = shown === 0;
    });
  });
});

// Mobile menu
var toggle = document.querySelector('.nav-toggle');
if (toggle) toggle.addEventListener('click', function () {
  var nav = document.getElementById('site-nav'); var open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Gallery lightbox
var gallery = document.querySelector('.gallery');
if (gallery) {
  var box = document.createElement('div'); box.className = 'lightbox'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Enlarged image');
  document.body.appendChild(box);
  gallery.addEventListener('click', function (e) {
    var m = e.target.closest('img, video'); if (!m) return;
    box.innerHTML = ''; var c = m.cloneNode(true); c.removeAttribute('loading'); if (c.tagName === 'VIDEO') { c.controls = true; c.play && c.play(); }
    box.appendChild(c); box.hidden = false;
  });
  box.addEventListener('click', function () { box.hidden = true; box.innerHTML = ''; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.hidden = true; box.innerHTML = ''; } });
}

// Gallery layout: keep the reading order left to right, placing each item in the shortest column
var masonry = document.querySelector('.masonry');
if (masonry) {
  var items = Array.prototype.slice.call(masonry.querySelectorAll(':scope > figure'));
  var layout = function () {
    var w = masonry.clientWidth, big = w >= 1600; // big monitors: more columns, wide items two per row
    var isWide = function (f) { return f.classList.contains('wide') && !(big && f.classList.contains('medium')); };
    var narrow = items.filter(function (f) { return !isWide(f); }).length;
    var n = Math.min(w >= 2200 ? 5 : big ? 4 : w >= 900 ? 3 : w >= 600 ? 2 : 1, Math.max(narrow, 1));
    masonry.classList.toggle('pair', big && items.length - narrow > 1);
    var key = n + '-' + big; if (masonry.dataset.n === key) return; masonry.dataset.n = key;
    masonry.innerHTML = ''; masonry.classList.add('js-cols');
    var cols = [], hs = [];
    items.forEach(function (f) { if (isWide(f)) masonry.appendChild(f); });
    for (var i = 0; i < n; i++) { var c = document.createElement('div'); c.className = 'col'; masonry.appendChild(c); cols.push(c); hs.push(0); }
    items.forEach(function (f) {
      if (isWide(f)) return;
      var m = f.querySelector('img, video'), r = m ? (m.getAttribute('height') / m.getAttribute('width')) || 1 : 1;
      var k = hs.indexOf(Math.min.apply(null, hs)); cols[k].appendChild(f); hs[k] += r + 0.25;
    });
    // Moving a video in the page pauses it and cancels autoplay, so restart the moved ones
    masonry.querySelectorAll('video').forEach(function (v) { if (v.paused) { var p = v.play(); if (p) p.catch(function () {}); } });
  };
  layout(); window.addEventListener('resize', layout);
}
