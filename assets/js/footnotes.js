// Footnote previews: hovering (or tapping) a reference number shows the note
// in a small pop-up next to it, so the reader need not jump to the end.
(function () {
  var refs = document.querySelectorAll('.body sup a.footnote[href^="#fn:"]');
  if (!refs.length) return;

  var tip = document.createElement('aside');
  tip.className = 'fn-tip';
  tip.setAttribute('role', 'tooltip');
  tip.id = 'fn-tip';
  document.body.appendChild(tip);
  var scrim = document.createElement('div');
  scrim.className = 'fn-scrim';
  document.body.appendChild(scrim);

  var current = null, hideTimer = null;

  function noteFor(ref) {
    var id = decodeURIComponent(ref.getAttribute('href').slice(1));
    return document.getElementById(id);
  }

  function show(ref) {
    var note = noteFor(ref);
    if (!note) return;
    clearTimeout(hideTimer);
    if (current && current !== ref) current.classList.remove('is-open');
    current = ref;
    ref.classList.add('is-open');
    tip.innerHTML = '<button class="close" type="button" aria-label="Close">&times;</button><span class="n">Note ' + ref.textContent.trim() + '</span>' + note.innerHTML;
    tip.querySelector('.close').addEventListener('click', function () { hide(0); });
    tip.classList.add('is-visible');
    if (drawer()) { scrim.classList.add('is-visible'); } else { place(ref); }
  }

  function place(ref) {
    var r = ref.getBoundingClientRect();
    var margin = 12, gap = 8;
    tip.style.left = '0px'; tip.style.top = '0px';
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = r.left + r.width / 2 - w / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - w - margin));
    var top = r.top - h - gap;
    if (top < margin) top = r.bottom + gap;            // not enough room above: open below
    tip.style.left = Math.round(left + window.scrollX) + 'px';
    tip.style.top = Math.round(top + window.scrollY) + 'px';
  }

  function hide(delay) {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      tip.classList.remove('is-visible');
      scrim.classList.remove('is-visible');
      if (current) current.classList.remove('is-open');
      current = null;
    }, delay || 0);
  }

  var touch = window.matchMedia('(hover: none)').matches;
  // Below 640px (or on any touch screen) the preview opens as a bottom drawer.
  function drawer() { return touch || window.matchMedia('(max-width: 640px)').matches; }

  Array.prototype.forEach.call(refs, function (ref) {
    ref.setAttribute('aria-describedby', 'fn-tip');
    ref.addEventListener('mouseenter', function () { if (!touch) show(ref); });
    ref.addEventListener('mouseleave', function () { if (!touch) hide(180); });
    ref.addEventListener('focus', function () { if (!drawer()) show(ref); });
    ref.addEventListener('blur', function () { if (!drawer()) hide(120); });
    ref.addEventListener('click', function (e) {
      // In drawer mode a tap opens the drawer instead of jumping to the notes.
      if (drawer()) { e.preventDefault(); if (current === ref && tip.classList.contains('is-visible')) hide(0); else show(ref); }
    });
  });

  // Keep the pop-up open while the pointer is over it (links inside stay usable).
  tip.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
  tip.addEventListener('mouseleave', function () { hide(120); });

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(0); });
  document.addEventListener('click', function (e) {
    if (current && !tip.contains(e.target) && !e.target.closest('sup a.footnote')) hide(0);
  });
  scrim.addEventListener('click', function () { hide(0); });
  window.addEventListener('resize', function () { if (current && !drawer()) place(current); });
})();
