/* =========================================================
   Anyshya H. — Portfolio scripts (no libraries)
   ========================================================= */

/* ---------- Config ----------
   PLACEHOLDER: paste the nonprofit app tracker's GitHub URL here when it's
   public, e.g. 'https://github.com/GitNaNa05/app-tracker'. While empty, the
   card shows a disabled "Coming soon" button. */
const APP_TRACKER_REPO = '';

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link, on Escape, or when clicking outside.
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) setMenu(false);
  });

  /* ---------- Smooth scroll to anchors ----------
     CSS handles smooth scrolling (and turns it off for reduced motion).
     Here we just move keyboard focus to the target for accessibility. */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- Highlight current section in the nav ---------- */
  const navLinks = [...document.querySelectorAll('.nav__link')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window) {
    // A thin band across the middle of the viewport decides which section is current.
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => sectionObserver.observe(s));

    // Clear the highlight when back at the hero.
    const hero = document.getElementById('top');
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setActive('');
    }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
  }

  /* ---------- Fade-and-rise on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Photo placeholders ----------
     Each figure shows "Photo placeholder: <file>" until its image loads.
     Once a real file exists at that path, it simply appears. */
  document.querySelectorAll('.photo img').forEach((img) => {
    const show = () => img.closest('.photo').classList.add('has-image');
    if (img.complete && img.naturalWidth > 0) show();
    else img.addEventListener('load', show, { once: true });
  });

  /* ---------- App tracker GitHub link ---------- */
  const repoSlot = document.querySelector('[data-repo-slot]');
  if (repoSlot && APP_TRACKER_REPO) {
    const a = document.createElement('a');
    a.className = 'btn btn--small';
    a.href = APP_TRACKER_REPO;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = 'View on GitHub<span class="visually-hidden"> (opens in a new tab)</span>';
    repoSlot.replaceChildren(a);
  }
});
