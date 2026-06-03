/* ============================================================
   NORSK BADEROM — MAIN JS
   Mobile nav · FAQ accordion · Gallery filter · Services carousel
   · Process animation · Scroll reveal
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ---- MOBILE NAV ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.setAttribute('aria-label', 'Åpne meny');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      var spans = toggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  // ---- FAQ ACCORDION ----
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', function () {
      var isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // ---- GALLERY FILTER ----
  var chips = document.querySelectorAll('.chip');
  var galleryItems = document.querySelectorAll('.gallery-item');
  if (chips.length && galleryItems.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        var filter = chip.dataset.filter;
        galleryItems.forEach(function (item) {
          if (filter === 'alle' || item.dataset.type === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // ---- SERVICES CAROUSEL ----
  var carousel = document.querySelector('.services-carousel');
  if (carousel) {
    var track = carousel.querySelector('.services-track');
    var cards = track.querySelectorAll('.service-card');
    var prevBtn = carousel.querySelector('[data-carousel-prev]');
    var nextBtn = carousel.querySelector('[data-carousel-next]');
    var dotsWrap = carousel.querySelector('.carousel-progress');
    var index = 0;

    function getPerView() {
      if (window.innerWidth <= 768) return 1;
      return 2;
    }

    function getPages() {
      var perView = getPerView();
      return Math.max(1, cards.length - perView + 1);
    }

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      var pages = getPages();
      for (var i = 0; i < pages; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === index ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Gå til kort ' + (i + 1));
        (function (i) {
          dot.addEventListener('click', function () { goTo(i); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    }

    function update() {
      var perView = getPerView();
      var card = cards[0];
      if (!card) return;
      var cardW = card.getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).gap) || 16;
      track.style.transform = 'translateX(' + (-1 * index * (cardW + gap)) + 'px)';
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index >= getPages() - 1;
      var dots = dotsWrap ? dotsWrap.querySelectorAll('.carousel-dot') : [];
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === index);
      });
    }

    function goTo(i) {
      var pages = getPages();
      index = Math.max(0, Math.min(i, pages - 1));
      update();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        index = Math.min(index, getPages() - 1);
        renderDots();
        update();
      }, 120);
    });

    renderDots();
    update();
  }

  // ---- PROCESS ANIMATION (line draws → steps pop) ----
  var processTrack = document.querySelector('.process-track');
  if (processTrack) {
    var triggerProcess = function () {
      if (processTrack.classList.contains('is-animating')) return;
      var r = processTrack.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh * 0.85 && r.bottom > 0) processTrack.classList.add('is-animating');
    };
    triggerProcess();
    if ('IntersectionObserver' in window) {
      var processObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            processTrack.classList.add('is-animating');
            processObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      processObs.observe(processTrack);
    }
    window.addEventListener('scroll', triggerProcess, { passive: true });
  }

  // ---- SCROLL REVEAL ----
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  function inViewport(el) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh * 0.95 && r.bottom > 0;
  }

  // Pass 1: anything already on-screen at load becomes visible immediately.
  revealEls.forEach(function (el) {
    if (inViewport(el)) el.classList.add('is-visible');
  });

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  revealEls.forEach(function (el) {
    if (!el.classList.contains('is-visible')) observer.observe(el);
  });

  // Pass 2 (safety): on scroll, also reveal anything in viewport. Belt-and-braces
  // for environments where IntersectionObserver fires inconsistently (some iframes).
  var scrollCheck = function () {
    revealEls.forEach(function (el) {
      if (!el.classList.contains('is-visible') && inViewport(el)) {
        el.classList.add('is-visible');
      }
    });
  };
  window.addEventListener('scroll', scrollCheck, { passive: true });
  window.addEventListener('resize', scrollCheck);

});
