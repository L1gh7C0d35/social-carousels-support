(() => {
  const viewport = document.getElementById('slide-window');
  const controls = document.querySelector('.demo-controls');
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  const position = document.getElementById('sample-position');
  const mobile = matchMedia('(max-width:760px)');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const update = () => {
    const limit = viewport.scrollWidth - viewport.clientWidth;
    const narrow = mobile.matches && limit > 1;
    controls.hidden = !narrow;
    const atSecond = narrow && viewport.scrollLeft >= limit / 2;
    previous.disabled = !atSecond;
    next.disabled = atSecond;
    const label = atSecond ? 'Slide 2 of 2' : 'Slide 1 of 2';
    if (position.textContent !== label) position.textContent = label;
  };
  const jump = (end) => viewport.scrollTo({
    left: end ? viewport.scrollWidth - viewport.clientWidth : 0,
    behavior: reduce.matches ? 'instant' : 'smooth'
  });
  previous.addEventListener('click', () => jump(false));
  next.addEventListener('click', () => jump(true));
  viewport.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
})();
