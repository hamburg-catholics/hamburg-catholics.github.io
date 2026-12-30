$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

// Hide notices whose data-expires date (YYYY-MM-DD) has been reached.
document.querySelectorAll('[data-expires]').forEach(function (el) {
  var expires = new Date(el.getAttribute('data-expires') + 'T00:00:00');
  if (new Date() >= expires) {
    el.style.display = 'none';
  }
});
