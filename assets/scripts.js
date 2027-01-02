// Hide notices whose data-expires date (YYYY-MM-DD) has been reached.
document.querySelectorAll('[data-expires]').forEach(function (el) {
  var expires = new Date(el.getAttribute('data-expires') + 'T00:00:00');
  if (new Date() >= expires) {
    el.hidden = true;
  }
});

// Load a Google map or calendar only when the visitor asks for it.
document.querySelectorAll('[data-embed]').forEach(function (button) {
  var note = button.nextElementSibling;
  button.hidden = false;
  note.hidden = false;
  button.addEventListener('click', function () {
    var frame = document.createElement('iframe');
    frame.src = button.dataset.embed;
    frame.title = button.dataset.title;
    button.parentNode.replaceChildren(frame);
    frame.focus();
  });
});

// Hide the "This week" heading when all of its notices have expired.
document.querySelectorAll('[data-notices]').forEach(function (block) {
  block.hidden = !block.querySelector('[data-expires]:not([hidden])');
});

// Draw the Church year, with a mark for today.
(function () {
  var box = document.getElementById('church-year');
  if (!box) { return; }
  var length = churchYear.end - churchYear.start;
  var strip = box.querySelector('.year__strip');
  churchYear.seasons.forEach(function (season) {
    var part = document.createElement('span');
    var share = (season.end - season.start) / length;
    part.dataset.season = season.id;
    part.style.flex = share + ' 1 0';
    if (share > 0.1) {
      var label = document.createElement('b');
      label.textContent = season.name;
      part.appendChild(label);
    }
    strip.appendChild(part);
  });
  box.querySelector('.year__today').style.marginLeft = (churchYear.today - churchYear.start) / length * 100 + '%';

  // For example "Christmas season, until Sunday 10 January."
  var season = churchYear.seasons[churchYear.current];
  var lastDay = new Date(season.end.getTime() - 86400000);
  var names = { christmas: 'Christmas season', easter: 'Easter season', pentecost: 'Pentecost Sunday' };
  var strong = document.createElement('strong');
  strong.textContent = names[season.id] || season.name;
  var until = lastDay > season.start ? ', until ' + lastDay.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) : '';
  box.querySelector('p').append(strong, until + '.');
  box.hidden = false;
})();

// Open and close the message smoothly. Without this script it still opens and closes, just at once.
document.querySelectorAll('.message').forEach(function (message) {
  var panel = message.querySelector('.message__panel');
  var animation = null;
  if (!panel.animate) { return; }
  message.querySelector('summary').addEventListener('click', function (event) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    event.preventDefault();
    var opening = !message.open || message.classList.contains('is-closing');
    var from = message.open ? panel.offsetHeight : 0;
    if (animation) { animation.cancel(); }
    message.open = true;
    message.classList.toggle('is-closing', !opening);
    var full = panel.offsetHeight;
    panel.style.overflow = 'hidden';
    animation = panel.animate([
      { height: from + 'px', opacity: from / full },
      { height: (opening ? full : 0) + 'px', opacity: opening ? 1 : 0 }
    ], { duration: 400, easing: 'ease' });
    animation.onfinish = function () {
      if (!opening) { message.open = false; }
      message.classList.remove('is-closing');
      panel.style.overflow = '';
      animation = null;
    };
  });
});

// On an iPhone or iPad, "Get directions" opens Apple Maps. Elsewhere the link goes to Google Maps.
if (/iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) {
  document.querySelectorAll('[data-directions]').forEach(function (link) {
    link.href = 'https://maps.apple.com/?daddr=' + encodeURIComponent('Oberstraße 67, 20149 Hamburg');
  });
}
