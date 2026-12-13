// Publication filter: All / Led by our group / Collaborations, plus "Include work before MIT"
var pubFilter = 'all', premit = document.getElementById('show-premit');
function applyPubFilter() {
  var showOld = premit && premit.checked;
  document.querySelectorAll('.pub-year').forEach(function (sec) {
    var shown = 0;
    sec.querySelectorAll('.pub').forEach(function (li) {
      var ok = (pubFilter === 'all' || li.dataset.role === pubFilter) && (showOld || !li.hasAttribute('data-premit'));
      li.hidden = !ok; if (ok) shown++;
    });
    sec.hidden = shown === 0;
  });
}
document.querySelectorAll('.filters').forEach(function (bar) {
  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('button'); if (!btn) return;
    pubFilter = btn.dataset.filter;
    bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
    applyPubFilter();
  });
});
if (premit) { premit.addEventListener('change', applyPubFilter); applyPubFilter(); }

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
