(function(){
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', function(){
    statusEl.textContent = 'Sending…';
  });
})();
