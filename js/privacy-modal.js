(function () {
  var privacyModal = document.getElementById('privacy-modal');
  var openPrivacyBtn = document.getElementById('open-privacy');
  var closePrivacyBtn = document.getElementById('close-privacy');

  if (!privacyModal) {
    return;
  }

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
})();
