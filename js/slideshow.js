document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.slideshow').forEach((show) => {
    const slides = Array.from(show.querySelectorAll('img'));
    if (slides.length < 2) return;

    let current = 0;
    let timer = null;

    const makeButton = (className, label, text) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = className;
      b.setAttribute('aria-label', label);
      b.textContent = text;
      return b;
    };

    const prev = makeButton('slideshow__arrow slideshow__arrow--prev', 'Previous photo', '‹');
    const next = makeButton('slideshow__arrow slideshow__arrow--next', 'Next photo', '›');
    const dots = document.createElement('div');
    dots.className = 'slideshow__dots';
    const dotButtons = slides.map((_, i) => {
      const d = makeButton('slideshow__dot', `Show photo ${i + 1} of ${slides.length}`, '');
      d.addEventListener('click', () => goTo(i));
      dots.appendChild(d);
      return d;
    });

    function goTo(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach((img, n) => img.classList.toggle('is-active', n === current));
      dotButtons.forEach((d, n) => d.setAttribute('aria-current', n === current ? 'true' : 'false'));
    }
    function stop() { clearInterval(timer); }
    function start() {
      stop();
      if (!reduceMotion) timer = setInterval(() => goTo(current + 1), 5000);
    }

    prev.addEventListener('click', () => goTo(current - 1));
    next.addEventListener('click', () => goTo(current + 1));
    show.addEventListener('mouseenter', stop);
    show.addEventListener('mouseleave', start);
    show.addEventListener('focusin', stop);
    show.addEventListener('focusout', start);

    show.append(prev, next, dots);
    goTo(0);
    start();
  });
});
