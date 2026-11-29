(function () {
  var tipNotice = document.getElementById('tip-notice');
  var noticeTimer = null;

  if (!tipNotice) {
    return;
  }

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
})();
