// motion.js: adds the class "is-visible" to .reveal elements when they
// scroll into view, which lets the CSS transition slide them in.
(function () {
  'use strict';

  const items = document.querySelectorAll('.reveal');
  if (items.length === 0) return;            // nothing to animate on this page

  // Very old browsers lack IntersectionObserver. Show everything instead of
  // leaving content invisible: content must never depend on an animation.
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  // IntersectionObserver reports when an element enters the viewport. It is
  // more efficient than listening to "scroll" events, which fire constantly.
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);      // animate once, then stop watching
    });
  }, { threshold: 0.15 });                   // trigger when 15% is visible

  items.forEach(function (el) { observer.observe(el); });
})();
