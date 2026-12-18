(function () {
  var PAGE_SIZE = 9;
  var board = document.getElementById('board');
  var pager = document.getElementById('pager');
  if (!board || !pager || !window.CASES) return;

  var params = new URLSearchParams(location.search);
  var raw = Number(params.get('page') || '1');
  var page = Number.isInteger(raw) && raw >= 1 ? raw : 1;
  var pageCount = Math.max(1, Math.ceil(window.CASES.length / PAGE_SIZE));
  var inRange = page <= pageCount;
  var start = (page - 1) * PAGE_SIZE;
  var slice = inRange ? window.CASES.slice(start, start + PAGE_SIZE) : [];

  if (!slice.length) {
    var empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = '这一页没有格子。';
    board.appendChild(empty);
  }

  slice.forEach(function (item, index) {
    var li = document.createElement('li');
    var link = document.createElement('a');
    link.className = 'tile tone-' + item.tone;
    link.href = item.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    var number = document.createElement('span');
    number.className = 'tile-index';
    number.textContent = String(start + index + 1);

    var title = document.createElement('span');
    title.className = 'tile-title';
    title.textContent = item.title;

    var summary = document.createElement('span');
    summary.className = 'tile-summary';
    summary.textContent = item.summary;

    link.appendChild(number);
    link.appendChild(title);
    link.appendChild(summary);
    li.appendChild(link);
    board.appendChild(li);
  });

  function pageLink(label, target, enabled) {
    if (!enabled) {
      var span = document.createElement('span');
      span.className = 'pager-link is-disabled';
      span.textContent = label;
      span.setAttribute('aria-disabled', 'true');
      return span;
    }
    var a = document.createElement('a');
    a.className = 'pager-link';
    a.href = target === 1 ? 'index.html' : 'index.html?page=' + target;
    a.textContent = label;
    return a;
  }

  pager.appendChild(pageLink('上一页', page - 1, page > 1));
  var status = document.createElement('p');
  status.className = 'pager-status';
  status.textContent = '第 ' + page + ' 页，共 ' + pageCount + ' 页';
  pager.appendChild(status);
  pager.appendChild(pageLink('下一页', page + 1, page < pageCount));
})();
