(function () {
  document.querySelectorAll('.screenshot-link img').forEach(function (img) {
    var fallback = img.nextElementSibling;
    if (!fallback || !fallback.classList.contains('screenshot-fallback')) {
      return;
    }

    function showFallback() {
      img.style.display = 'none';
      fallback.style.display = 'flex';
    }

    img.addEventListener('error', showFallback);

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });
})();
