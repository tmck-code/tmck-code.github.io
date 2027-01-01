(function () {
  'use strict';

  /* ---------- reading progress ---------- */
  var readBar = document.getElementById('readBar');
  function updateReadProgress() {
    if (!readBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    readBar.style.width = (pct * 100).toFixed(2) + '%';
  }
  var readTicking = false;
  window.addEventListener('scroll', function () {
    if (readTicking) return;
    readTicking = true;
    window.requestAnimationFrame(function () {
      updateReadProgress();
      readTicking = false;
    });
  }, { passive: true });
  window.addEventListener('resize', updateReadProgress);
  updateReadProgress();

  /* ---------- 41 in 100 dot grid ---------- */
  var waffle = document.getElementById('waffleBypass');
  if (waffle) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 100; i++) {
      var dot = document.createElement('i');
      dot.className = 'w-dot' + (i < 41 ? ' on' : '');
      frag.appendChild(dot);
    }
    waffle.appendChild(frag);
  }

  /* ---------- five guards: tabs + home network map ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.layer-panel'));
  var diorama = document.getElementById('diorama');
  var caption = document.getElementById('dioramaCaption');

  function selectGuard(layer, focusTab) {
    tabs.forEach(function (tab) {
      var on = tab.dataset.layer === layer;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== 'panel-' + layer;
    });
    if (diorama) diorama.dataset.active = layer;
    var activeTab = tabs.filter(function (t) { return t.dataset.layer === layer; })[0];
    if (caption && activeTab) caption.textContent = activeTab.dataset.caption || '';
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      selectGuard(tab.dataset.layer, false);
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
        selectGuard(next.dataset.layer, true);
      }
    });
  });

  if (tabs.length) selectGuard(tabs[0].dataset.layer, false);

  /* ---------- setup checklist ---------- */
  var STORAGE_KEY = 'kids-internet-safety-setup-v1';
  var setupList = document.getElementById('setupSteps');
  var checkboxes = setupList ? Array.prototype.slice.call(setupList.querySelectorAll('input[type="checkbox"]')) : [];
  var progressText = document.getElementById('progressText');
  var progressPct = document.getElementById('progressPct');
  var progressFill = document.getElementById('progressFill');
  var progressBar = document.getElementById('progressBar');
  var progressMsg = document.getElementById('progressMsg');
  var resetBtn = document.getElementById('resetSetup');
  var DEFAULT_MSG = "Tick a step when it's working. Your progress is saved in this browser only.";

  function readSaved() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch (err) {
      return [];
    }
  }

  function writeSaved() {
    var done = checkboxes.filter(function (box) { return box.checked; }).map(function (box) { return box.dataset.step; });
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch (err) {
      /* Storage can be unavailable (private mode, file://). Ticking still works for this visit. */
    }
  }

  function updateProgress() {
    var total = checkboxes.length;
    var done = 0;
    checkboxes.forEach(function (box) {
      var step = box.closest('.setup-step');
      if (step) step.classList.toggle('done', box.checked);
      if (box.checked) done++;
    });
    var pct = total ? Math.round((done / total) * 100) : 0;
    if (progressText) progressText.textContent = done + ' of ' + total + ' done';
    if (progressPct) progressPct.textContent = pct + '%';
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressBar) {
      progressBar.setAttribute('aria-valuenow', String(done));
      progressBar.setAttribute('aria-valuemax', String(total));
      progressBar.setAttribute('aria-valuetext', done + ' of ' + total + ' steps done');
    }
    if (progressMsg) {
      if (done === 0) progressMsg.textContent = DEFAULT_MSG;
      else if (done === total) progressMsg.textContent = "All seven done. The iPads are on Home-Kids, the filters are on, and you can stop thinking about the router.";
      else if (done < 3) progressMsg.textContent = "Keep going. Steps 1–3 are the ones that do the most work.";
      else if (done < total) progressMsg.textContent = "Good progress. " + (total - done) + " step" + (total - done === 1 ? '' : 's') + " to go.";
    }
    if (resetBtn) resetBtn.hidden = done === 0;
  }

  if (checkboxes.length) {
    var saved = readSaved();
    checkboxes.forEach(function (box) {
      box.checked = saved.indexOf(String(box.dataset.step)) !== -1;
      box.addEventListener('change', function () {
        writeSaved();
        updateProgress();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        checkboxes.forEach(function (box) { box.checked = false; });
        try { window.localStorage.removeItem(STORAGE_KEY); } catch (err) {}
        updateProgress();
      });
    }
    updateProgress();
  }
})();
