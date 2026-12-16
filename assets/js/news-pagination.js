// Homepage news: shows the newest items first, a page at a time.
// Without JavaScript every item stays visible.
document.addEventListener('DOMContentLoaded', function () {
  var list = document.getElementById('news-list');
  var nav = document.getElementById('news-pagination');
  if (!list || !nav) return;

  var items = Array.prototype.slice.call(list.children);
  var pageSize = parseInt(list.dataset.pageSize, 10) || 5;
  var pageCount = Math.ceil(items.length / pageSize);
  if (pageCount <= 1) return;

  var current = 1;

  function button(label, page, options) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'news-page-btn' + (options.extraClass ? ' ' + options.extraClass : '');
    btn.textContent = label;
    if (options.ariaLabel) btn.setAttribute('aria-label', options.ariaLabel);
    if (options.current) btn.setAttribute('aria-current', 'page');
    btn.disabled = !!options.disabled;
    btn.addEventListener('click', function () { show(page, true); });
    return btn;
  }

  function render() {
    nav.innerHTML = '';
    nav.appendChild(button('‹ Newer', current - 1, {
      extraClass: 'news-page-step', ariaLabel: 'Newer news', disabled: current === 1
    }));
    for (var p = 1; p <= pageCount; p++) {
      nav.appendChild(button(String(p), p, {
        ariaLabel: 'Page ' + p, current: p === current
      }));
    }
    nav.appendChild(button('Older ›', current + 1, {
      extraClass: 'news-page-step', ariaLabel: 'Older news', disabled: current === pageCount
    }));
  }

  function show(page, moveFocus) {
    current = Math.min(Math.max(page, 1), pageCount);
    var start = (current - 1) * pageSize;
    items.forEach(function (item, i) {
      item.hidden = i < start || i >= start + pageSize;
    });
    render();
    if (moveFocus) {
      var active = nav.querySelector('[aria-current="page"]');
      if (active) active.focus();
    }
  }

  nav.hidden = false;
  show(1, false);
});
