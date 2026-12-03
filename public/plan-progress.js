/* Progressive checkboxes and the mobile plan bar. Classic script: plan pages do not load the app bundle. */
(function () {
  var root = document.querySelector('[data-plan-id]');
  if (!root) return;
  var id = root.getAttribute('data-plan-id') || '';
  var storeKey = 'oeh-plan-ticks:' + id;
  var saveDismissKey = 'oeh-plan-save-dismiss:' + id;
  var stickyDismissKey = 'oeh-plan-sticky-dismiss';
  var ticks = {};
  try {
    ticks = JSON.parse(localStorage.getItem(storeKey) || '{}') || {};
  } catch (e) {
    ticks = {};
  }

  function tickedCount() {
    var n = 0;
    for (var k in ticks) if (ticks[k]) n += 1;
    return n;
  }

  var save = root.querySelector('[data-plan-save]');
  function showSave() {
    if (!save) return;
    var dismissed = false;
    try { dismissed = localStorage.getItem(saveDismissKey) === '1'; } catch (e) { dismissed = false; }
    save.hidden = !(tickedCount() >= 3 && !dismissed);
  }

  function persist() {
    try { localStorage.setItem(storeKey, JSON.stringify(ticks)); } catch (e) {}
    showSave();
  }

  var boxes = root.querySelectorAll('[data-plan-tick]');
  for (var i = 0; i < boxes.length; i++) {
    (function (box) {
      var key = box.getAttribute('data-plan-tick');
      if (ticks[key]) box.checked = true;
      box.addEventListener('change', function () {
        if (box.checked) ticks[key] = true;
        else delete ticks[key];
        persist();
      });
    })(boxes[i]);
  }
  showSave();

  var saveDismiss = root.querySelector('[data-plan-save-dismiss]');
  if (saveDismiss) {
    saveDismiss.addEventListener('click', function () {
      try { localStorage.setItem(saveDismissKey, '1'); } catch (e) {}
      if (save) save.hidden = true;
    });
  }

  var bar = document.querySelector('[data-plan-sticky]');
  if (!bar) return;
  var dismissedSticky = false;
  try { dismissedSticky = localStorage.getItem(stickyDismissKey) === '1'; } catch (e) { dismissedSticky = false; }
  if (dismissedSticky) return;

  var stickyDismiss = bar.querySelector('[data-plan-sticky-dismiss]');
  if (stickyDismiss) {
    stickyDismiss.addEventListener('click', function () {
      try { localStorage.setItem(stickyDismissKey, '1'); } catch (e) {}
      bar.hidden = true;
    });
  }

  function bannerOpen() {
    var banner = document.getElementById('oeh-consent');
    if (!banner) return false;
    var rect = banner.getBoundingClientRect();
    return rect.height > 8 && rect.width > 8;
  }

  function place() {
    var gone = false;
    try { gone = localStorage.getItem(stickyDismissKey) === '1'; } catch (e) { gone = false; }
    bar.hidden = gone || bannerOpen();
  }

  place();
  window.addEventListener('resize', place);
  window.addEventListener('oeh:consent', function () { window.setTimeout(place, 60); });
  if (document.body) {
    new MutationObserver(place).observe(document.body, { childList: true, subtree: true });
  }
})();
