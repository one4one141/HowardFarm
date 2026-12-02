(function () {
  /* Mobile menu */
  var toggle = document.getElementById('menuToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Enquiry form: builds an email to Marilyn in the visitor's own email app */
  var form = document.getElementById('enquiry');
  if (form) {
    var arrival = form.elements.arrival;
    var departure = form.elements.departure;
    var today = new Date();
    today = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    arrival.min = today;
    departure.min = today;
    arrival.addEventListener('change', function () {
      departure.min = arrival.value || today;
      if (departure.value && departure.value <= arrival.value) departure.value = '';
    });
    var nice = function (v) {
      return new Date(v + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var lines = [
        'Hello Marilyn,', '',
        'I would like to enquire about a stay at Howard Farm.', '',
        'Cottage: ' + f.cottage.value,
        'Arrival: ' + nice(f.arrival.value),
        'Departure: ' + nice(f.departure.value),
        'Guests: ' + f.guests.value
      ];
      if (f.message.value.trim()) lines.push('', f.message.value.trim());
      lines.push('', 'Thank you,', f.name.value.trim());
      var subject = 'Holiday enquiry: ' + f.cottage.value;
      window.location.href = 'mailto:howardfarm18@gmail.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      document.getElementById('enquiryNote').textContent =
        'If your email app did not open, email howardfarm18@gmail.com or call 07989 319184.';
    });
  }

  /* Photo viewer: any button.tile on the page opens in the lightbox */
  var lb = document.getElementById('lightbox');
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile'));
  if (!lb || !tiles.length) return;

  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var idx = 0;
  var lastFocus = null;

  function show(i) {
    idx = (i + tiles.length) % tiles.length;
    var img = tiles[idx].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  }
  function openLb(tile) {
    lastFocus = document.activeElement;
    show(tiles.indexOf(tile));
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }
  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  tiles.forEach(function (t) { t.addEventListener('click', function () { openLb(t); }); });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
