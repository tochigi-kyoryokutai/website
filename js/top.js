(() => {
  const drawer = document.getElementById('directory');
  const trigger = document.getElementById('browse');
  const close = document.getElementById('hide');
  if (!drawer || !trigger || !close) return;

  trigger.addEventListener('click', () => {
    if (drawer.open) return;
    // 閉じるとき、ブラウザーが操作元にフォーカスを戻せるようにする。
    trigger.focus({preventScroll: true});
    drawer.showModal();
    drawer.scrollTop = 0;
    close.focus({preventScroll: true});
    trigger.setAttribute('aria-expanded', 'true');
  });
  close.addEventListener('click', () => drawer.close());

  // 文字の選択やスクロールを始めた場所がメニュー内なら閉じない。
  const onBackdrop = event => {
    if (event.target !== drawer) return false;
    const rect = drawer.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  };
  let pressedOutside = false;
  drawer.addEventListener('pointerdown', event => { pressedOutside = onBackdrop(event); });
  drawer.addEventListener('pointercancel', () => { pressedOutside = false; });
  drawer.addEventListener('click', event => {
    if (pressedOutside && event.detail > 0 && onBackdrop(event)) drawer.close();
    pressedOutside = false;
  });
  drawer.addEventListener('close', () => {
    pressedOutside = false;
    trigger.setAttribute('aria-expanded', 'false');
  });
  window.addEventListener('pageshow', () => { if (drawer.open) drawer.close(); });
})();
