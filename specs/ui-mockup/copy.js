(function () {
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var block = button.closest('.block');
      var source = block.querySelector('pre');
      var status = block.querySelector('[data-status]');
      var text = source.textContent;
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        status.textContent = '无法写入剪贴板。原文仍在这一块里。';
        return;
      }
      navigator.clipboard.writeText(text).then(function () {
        status.textContent = '已复制';
      }).catch(function () {
        status.textContent = '无法写入剪贴板。原文仍在这一块里。';
      });
    });
  });
})();
