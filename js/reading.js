/* 目次のリンクはJavaScriptを使わない場合も通常のページ内リンクとして動作する。 */
(() => {
  const toc = document.querySelector('.reading-toc');
  if (!toc) return;
  const summary = toc.querySelector('summary');
  const chapters = [];
  for (const link of toc.querySelectorAll('a[href^="#"]')) {
    let id;
    try { id = decodeURIComponent(link.hash.slice(1)); } catch { continue; }
    const h = document.getElementById(id);
    if (h) chapters.push({link, h});
  }
  if (!chapters.length || !summary) return;
  const narrow = matchMedia('(max-width: 66em)');
  let current;
  let frame;
  const mark = chapter => {
    if (chapter === current) return;
    current?.link.removeAttribute('aria-current');
    chapter?.link.setAttribute('aria-current', 'location');
    current = chapter;
    if (!narrow.matches) showCurrent();
  };
  const update = () => {
    frame = null;
    const end = document.documentElement.scrollHeight - innerHeight;
    const atEnd = end > 0 && scrollY >= end - 2;
    // 最終画面に複数の章が入るときも、直接選んだ見出しを優先する。
    if (atEnd && current && document.activeElement === current.h &&
        current.h.getBoundingClientRect().top >= 0 &&
        current.h.getBoundingClientRect().top < innerHeight) return;
    let active;
    for (const chapter of chapters) {
      const margin = parseFloat(getComputedStyle(chapter.h).scrollMarginTop) || 0;
      if (atEnd || chapter.h.getBoundingClientRect().top <= (margin > 0 ? margin + 2 : Math.min(120, innerHeight * .2))) {
        active = chapter;
      }
    }
    mark(active);
  };
  const queue = () => { if (frame == null) frame = requestAnimationFrame(update); };
  const showCurrent = () => {
    if (!toc.open || !current || toc.contains(document.activeElement) && document.activeElement !== summary) return;
    const box = current.link.getBoundingClientRect();
    const bounds = toc.getBoundingClientRect();
    if (box.bottom > bounds.bottom) toc.scrollTop += box.bottom - bounds.bottom + 4;
    else if (box.top < bounds.top) toc.scrollTop -= bounds.top - box.top + 4;
  };
  const layout = () => {
    if (narrow.matches && toc.contains(document.activeElement)) summary.focus({preventScroll:true});
    toc.open = !narrow.matches;
    queue();
  };
  document.addEventListener('keydown', event => {
    if (!narrow.matches || !toc.open || event.defaultPrevented || document.querySelector('dialog[open]')) return;
    if (event.key !== 'Escape') return;
    event.preventDefault();
    toc.open = false;
    summary.focus();
  });
  // ポインター押下中は配置を保ち、リンクのクリック後に閉じる。
  toc.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || !narrow.matches || !toc.open) return;
    requestAnimationFrame(() => {
      if (narrow.matches && !toc.contains(document.activeElement)) toc.open = false;
    });
  });
  document.addEventListener('click', event => {
    if (narrow.matches && !toc.contains(event.target)) toc.open = false;
  });
  for (const chapter of chapters) {
    chapter.link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (narrow.matches) toc.open = false;
      mark(chapter);
      chapter.h.focus({preventScroll:true});
    });
  }
  toc.addEventListener('toggle', () => {
    if (toc.open) showCurrent();
    queue();
  });
  narrow.addEventListener('change', layout);
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  layout();
})();
