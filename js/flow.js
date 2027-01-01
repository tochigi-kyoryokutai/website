// アンカーの移動はブラウザーに任せ、画面の上部にある章を目次で示す。
(() => {
  const links = Array.from(document.querySelectorAll('.f-nav a[href^="#"]'));
  const chapters = links.map(link => document.getElementById(link.hash.slice(1)));
  let current = -1;
  let pending = false;
  function update() {
    pending = false;
    const line = Math.min(innerHeight * .32, 240);
    let visible = -1;
    chapters.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) visible = i;
    });
    if (visible === current) return;
    links[current]?.removeAttribute('aria-current');
    links[visible]?.setAttribute('aria-current', 'location');
    current = visible;
  }
  function queue() {
    if (!pending) requestAnimationFrame(update);
    pending = true;
  }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue);
  addEventListener('pageshow', queue);
  document.fonts.ready.then(queue);
  update();
})();
