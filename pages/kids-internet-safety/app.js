(function () {
  'use strict';

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.deck-link'));
  var prevBtn = document.getElementById('deckPrev');
  var nextBtn = document.getElementById('deckNext');
  var currentEl = document.getElementById('deckCurrent');
  var readBar = document.getElementById('readBar');
  var active = 0;
  var animating = false;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!slides.length) return;

  function canScrollDown(el) {
    return el.scrollTop + el.clientHeight < el.scrollHeight - 2;
  }

  function canScrollUp(el) {
    return el.scrollTop > 2;
  }

  function setSlidePosition(index, initial) {
    active = index;
    slides.forEach(function (slide, i) {
      var isActive = i === index;
      slide.classList.toggle('is-active', isActive);
      slide.classList.toggle('is-before', i < index);
      if (isActive) {
        slide.removeAttribute('inert');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.setAttribute('inert', '');
        slide.setAttribute('aria-hidden', 'true');
      }
    });
    navLinks.forEach(function (btn, i) {
      var on = i === index;
      btn.classList.toggle('is-active', on);
      if (on) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === slides.length - 1;
    if (currentEl) currentEl.textContent = String(index + 1).padStart(2, '0');
    if (readBar) readBar.style.width = (((index + 1) / slides.length) * 100).toFixed(1) + '%';
    var slide = slides[index];
    if (slide) {
      slide.setAttribute('tabindex', '-1');
      if (!initial) slide.scrollTop = 0;
      try { window.history.replaceState(null, '', '#' + slide.id); } catch (err) {}
    }
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length || index === active || animating) return;
    animating = true;
    var oldSlide = slides[active];
    setSlidePosition(index, false);
    window.setTimeout(function () {
      animating = false;
      if (oldSlide && oldSlide !== slides[active]) oldSlide.scrollTop = 0;
    }, reduceMotion ? 40 : 700);
  }

  navLinks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      goToSlide(parseInt(btn.dataset.slide, 10));
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(active - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(active + 1); });

  /* wheel: scroll tall slides first, then move one section at a time */
  window.addEventListener('wheel', function (event) {
    if (event.ctrlKey || Math.abs(event.deltaY) < 3) return;
    if (animating) {
      event.preventDefault();
      return;
    }
    var slide = slides[active];
    if (!slide) return;
    if (event.deltaY > 0) {
      if (canScrollDown(slide)) return;
      event.preventDefault();
      if (active < slides.length - 1) goToSlide(active + 1);
    } else {
      if (canScrollUp(slide)) return;
      event.preventDefault();
      if (active > 0) goToSlide(active - 1);
    }
  }, { passive: false });

  /* keyboard */
  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    var target = event.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"], .feature-tabs')) return;
    if (event.key === 'ArrowDown' || event.key === 'PageDown') {
      event.preventDefault();
      goToSlide(active + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
      event.preventDefault();
      goToSlide(active - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slides.length - 1);
    }
  });

  /* touch: swipe between sections at the edge of a slide */
  var touchStartY = 0;
  var touchStartX = 0;
  var startedAtTop = false;
  var startedAtBottom = false;

  document.addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1) return;
    touchStartY = event.touches[0].clientY;
    touchStartX = event.touches[0].clientX;
    var slide = slides[active];
    if (!slide) return;
    startedAtTop = !canScrollUp(slide);
    startedAtBottom = !canScrollDown(slide);
  }, { passive: true });

  document.addEventListener('touchend', function (event) {
    if (!event.changedTouches.length) return;
    var dy = event.changedTouches[0].clientY - touchStartY;
    var dx = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
    var slide = slides[active];
    if (!slide) return;
    if (dy < 0 && startedAtBottom && !canScrollDown(slide)) goToSlide(active + 1);
    else if (dy > 0 && startedAtTop && !canScrollUp(slide)) goToSlide(active - 1);
  }, { passive: true });

  /* in-page links jump to their slide instead of scrolling the window */
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var id = link.getAttribute('href').slice(1);
    var target = document.getElementById(id);
    if (!target) return;
    var idx = slides.indexOf(target);
    if (idx === -1 && target.closest) idx = slides.indexOf(target.closest('.slide'));
    if (idx !== -1) {
      event.preventDefault();
      goToSlide(idx);
    }
  });

  /* feature explorer tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.feature-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.feature-panel'));

  function selectFeature(feature, moveFocus) {
    tabs.forEach(function (tab) {
      var on = tab.dataset.feature === feature;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && moveFocus) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.feature !== feature;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      selectFeature(tab.dataset.feature, false);
    });
    tab.addEventListener('keydown', function (event) {
      var index = tabs.indexOf(tab);
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        selectFeature(next.dataset.feature, true);
      }
    });
  });

  if (tabs.length) selectFeature(tabs[0].dataset.feature, false);

  /* start on the slide named in the URL hash, else the first */
  var startIndex = 0;
  if (window.location.hash) {
    var startEl = document.getElementById(window.location.hash.slice(1));
    var found = startEl ? slides.indexOf(startEl) : -1;
    if (found === -1 && startEl && startEl.closest) found = slides.indexOf(startEl.closest('.slide'));
    if (found !== -1) startIndex = found;
  }
  window.scrollTo(0, 0);
  setSlidePosition(startIndex, true);
})();
