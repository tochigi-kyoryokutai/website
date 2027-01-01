// 既存の記事はHTMLに残し、種類が増えたときだけ絞り込みを表示する。
(() => {
  const categoryOf = url => url.searchParams.get('category') || 'all';
  const groupOf = key => ['open', 'closed'].includes(key) ? 'jobs' : key;
  const finder = document.querySelector('.finder');
  if (!finder) {
    // 同じサイトの記事一覧から来たときだけ、選択中の分類へ戻せるようにする。
    const link = document.querySelector('.article-back a[href="articles.html"]');
    if (!link || !document.referrer) return;
    const from = new URL(document.referrer);
    if (from.origin !== location.origin || !/^\/articles(?:\.html)?$/.test(from.pathname)) return;
    link.closest('.article-back').hidden = false;
    const key = categoryOf(from);
    if (['reports', 'features', 'news', 'open', 'closed'].includes(key)) {
      link.href = 'articles.html?category=' + key;
    }
    return;
  }

  const list = document.querySelector('.article-list');
  const entries = Array.from(list.children);
  const groups = new Set(entries.map(item => item.dataset.kind));
  const hasClosed = entries.some(item => item.dataset.kind === 'jobs' && item.dataset.state === 'closed');
  if (groups.size < 2 && !hasClosed) return;

  const kinds = Array.from(finder.querySelectorAll('.kinds a'));
  const availability = finder.querySelector('.availability');
  const choices = Array.from(availability.querySelectorAll('a'));
  const keyOf = link => categoryOf(new URL(link.href));
  const mark = (link, active) => {
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  };
  for (const link of kinds) {
    const group = groupOf(keyOf(link));
    link.hidden = group !== 'all' && !groups.has(group);
  }

  function render() {
    const requested = categoryOf(new URL(location.href));
    const known = kinds.some(link => !link.hidden && keyOf(link) === requested);
    const key = known || (requested === 'closed' && hasClosed) ? requested : 'all';
    const group = groupOf(key);
    const jobs = group === 'jobs';
    const selected = kinds.find(link => groupOf(keyOf(link)) === group);

    kinds.forEach(link => mark(link, link === selected));
    choices.forEach(link => mark(link, keyOf(link) === key));
    availability.hidden = !jobs || !hasClosed;

    let count = 0;
    for (const item of entries) {
      const matches = group === 'all' ||
        (item.dataset.kind === group && (!jobs || item.dataset.state === key));
      item.hidden = !matches;
      if (matches) count++;
    }
    const active = jobs ? choices.find(link => keyOf(link) === key) : selected;
    const status = finder.querySelector('.matches');
    const message = active.textContent.trim() + '　' + count + '件';
    if (status.textContent !== message) status.textContent = message;
    list.hidden = count === 0;
    document.querySelector('.empty-copy').hidden = count !== 0;
    document.querySelector('.past-work').hidden = !['all', 'reports'].includes(key);
    document.querySelector('.page-intro').hidden = true;
    finder.hidden = false;
  }

  finder.addEventListener('click', event => {
    const link = event.target.closest('.kinds a, .availability a');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const url = new URL(location.href);
    if (url.protocol === 'file:') return;
    event.preventDefault();
    url.hash = '';
    const key = keyOf(link);
    if (key === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', key);
    if (url.href !== location.href) history.pushState(null, '', url);
    render();
  });
  window.addEventListener('popstate', render);
  window.addEventListener('pageshow', event => {
    if (event.persisted) render();
  });
  render();
})();
