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
