// Landing page interactions: mobile menu, portfolio filter, FAQ accordion,
// contact form, and a scroll-reveal fallback for browsers without
// CSS scroll-driven animations (Safari, Firefox).
document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  var menuPath = menuBtn && menuBtn.querySelector('path');
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menuPath) menuPath.setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // Portfolio filter
  var tabs = document.querySelectorAll('#work-tabs [data-filter]');
  var cards = document.querySelectorAll('.wk[data-tag]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.getAttribute('data-filter');
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
      cards.forEach(function (c) { c.classList.toggle('is-hidden', f !== 'All' && c.getAttribute('data-tag') !== f); });
    });
  });

  // FAQ accordion (first item open, one at a time)
  var faqs = document.querySelectorAll('.faq');
  faqs.forEach(function (item, i) {
    var btn = item.querySelector('button');
    if (i === 0) item.classList.add('open');
    btn.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      faqs.forEach(function (o) { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  // Contact form: same behaviour as the design (shows a thank-you message).
  // Connect it to your email service or backend here.
  var form = document.getElementById('contact-form');
  var thanks = document.getElementById('form-thanks');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.hidden = true;
    if (thanks) thanks.hidden = false;
  });

  // Scroll-reveal fallback
  var supportsTimeline = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!supportsTimeline && !reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('io');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }
});
