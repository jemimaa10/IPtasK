const TEXT_FIELD = 'textarea, input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=button]):not([type=submit]), [contenteditable=""], [contenteditable="true"]';
const phone = window.matchMedia('(max-width: 860px) and (pointer: coarse)');

let fullHeight = 0;

function viewportHeight() {
  return window.visualViewport?.height ?? window.innerHeight;
}

function update() {
  const h = Math.max(window.innerHeight, viewportHeight());
  if (h > fullHeight) fullHeight = h;
  const field = document.activeElement?.matches?.(TEXT_FIELD);
  const shrunk = fullHeight - viewportHeight() > 120 || fullHeight - window.innerHeight > 120;
  document.documentElement.classList.toggle('kb-open', Boolean(phone.matches && field && shrunk));
}

export function watchKeyboard() {
  window.visualViewport?.addEventListener('resize', update);
  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', () => {
    fullHeight = 0;
    setTimeout(update, 300);
  });
  document.addEventListener('focusin', () => setTimeout(update, 50));
  document.addEventListener('focusout', () => setTimeout(update, 50));
  update();
}
