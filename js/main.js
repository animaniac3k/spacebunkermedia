(function () {
  // 1. Screenshot fallback SVG if local image fails to load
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

  // 2. Native <dialog> privacy modal controls
  var privacyModal = document.getElementById('privacy-modal');
  var openPrivacyBtn = document.getElementById('open-privacy');
  var closePrivacyBtn = document.getElementById('close-privacy');

  if (privacyModal) {
    if (openPrivacyBtn) {
      openPrivacyBtn.addEventListener('click', function () {
        if (typeof privacyModal.showModal === 'function') {
          privacyModal.showModal();
        } else {
          privacyModal.setAttribute('open', '');
        }
      });
    }

    if (closePrivacyBtn) {
      closePrivacyBtn.addEventListener('click', function () {
        if (typeof privacyModal.close === 'function') {
          privacyModal.close();
        } else {
          privacyModal.removeAttribute('open');
        }
      });
    }

    privacyModal.addEventListener('click', function (event) {
      if (event.target === privacyModal && typeof privacyModal.close === 'function') {
        privacyModal.close();
      }
    });
  }

  // 3. Placeholder notice when tip buttons still use #tip-* anchors
  var tipNotice = document.getElementById('tip-notice');
  var noticeTimer = null;

  if (tipNotice) {
    document.querySelectorAll('.tip-btn').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        var href = btn.getAttribute('href') || '';
        if (href.indexOf('#tip-') === 0) {
          event.preventDefault();
          tipNotice.textContent = (btn.getAttribute('data-tip') || 'Support link') + ' — ready for your https://pay.revolut.com/... URL.';
          tipNotice.classList.add('is-visible');
          clearTimeout(noticeTimer);
          noticeTimer = setTimeout(function () {
            tipNotice.classList.remove('is-visible');
          }, 3400);
        }
      });
    });
  }
})();
