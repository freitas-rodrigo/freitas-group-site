// Publication filter: All / Led by our group / Collaborations
document.querySelectorAll('.filters').forEach(function (bar) {
  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('button'); if (!btn) return;
    var f = btn.dataset.filter;
    bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
    document.querySelectorAll('.pub-year').forEach(function (sec) {
      var shown = 0;
      sec.querySelectorAll('.pub').forEach(function (li) {
        var ok = f === 'all' || li.dataset.role === f; li.hidden = !ok; if (ok) shown++;
      });
      sec.hidden = shown === 0;
    });
  });
});
