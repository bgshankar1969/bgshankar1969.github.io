/* ==========================================================================
   Sri Eminent Tech Solutions — Gallery
   - Category filtering (buttons with aria-pressed)
   - Accessible lightbox with keyboard (Esc, Left/Right, Tab trap), swipe and
     backdrop close
   - Reads its data straight from the markup in gallery.html, so adding or
     removing images only requires editing the HTML (see comments there).
   ========================================================================== */

(function () {
  'use strict';

  var doc = document;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  function initGallery() {
    var grid = $('#galleryGrid');
    if (!grid) { return; }

    var items = $$('.gallery-item', grid);
    var filterBtns = $$('[data-filter]');
    var countEl = $('[data-gallery-count]');
    var total = items.length;
    var activeFilter = 'all';
    var visibleItems = items.slice();
    var lastTrigger = null;
    var currentIndex = 0;

    var validFilters = filterBtns.map(function (btn) { return btn.getAttribute('data-filter'); });
    if (validFilters.indexOf('all') === -1) { validFilters.unshift('all'); }

    // Keep the number badge on each filter button in sync with the images in
    // the grid, so adding or removing a gallery item never leaves a stale count.
    filterBtns.forEach(function (btn) {
      var filter = btn.getAttribute('data-filter');
      var badge = $('.filter-btn__count', btn);
      if (!badge) { return; }
      var n = filter === 'all' ? total : items.filter(function (el) {
        return el.getAttribute('data-category') === filter;
      }).length;
      badge.textContent = String(n);
    });

    /* ------------------------------------------------------------------
       Lightbox (created once, on demand)
    ------------------------------------------------------------------ */
    var lb = $('#lightbox');
    var lbImg, lbTitle, lbTag, lbCounter, lbClose, lbPrev, lbNext, lbDialog;

    function buildLightbox() {
      if (lb) { return; }
      lb = doc.createElement('div');
      lb.className = 'lightbox';
      lb.id = 'lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.setAttribute('aria-label', 'Gallery image viewer');
      lb.setAttribute('aria-hidden', 'true');
      lb.innerHTML =
        '<div class="lightbox__backdrop" data-lb-close></div>' +
        '<div class="lightbox__dialog" role="document">' +
          '<button class="lightbox__close" type="button" data-lb-close aria-label="Close image viewer"><i data-lucide="x" aria-hidden="true"></i></button>' +
          '<button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Previous image"><i data-lucide="chevron-left" aria-hidden="true"></i></button>' +
          '<figure class="lightbox__figure">' +
            '<div class="lightbox__imgwrap"><img class="lightbox__img" src="" alt=""></div>' +
            '<figcaption class="lightbox__caption">' +
              '<span class="lightbox__tag"></span>' +
              '<strong class="lightbox__title"></strong>' +
              '<span class="lightbox__note"><i data-lucide="info" aria-hidden="true"></i> Demonstration image for illustration only &mdash; not a completed Sri Eminent Tech Solutions project.</span>' +
            '</figcaption>' +
          '</figure>' +
          '<button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Next image"><i data-lucide="chevron-right" aria-hidden="true"></i></button>' +
          '<div class="lightbox__bar"><span class="lightbox__counter" aria-live="polite"></span></div>' +
        '</div>';
      doc.body.appendChild(lb);

      lbImg = $('.lightbox__img', lb);
      lbTitle = $('.lightbox__title', lb);
      lbTag = $('.lightbox__tag', lb);
      lbCounter = $('.lightbox__counter', lb);
      lbClose = $('.lightbox__close', lb);
      lbPrev = $('.lightbox__nav--prev', lb);
      lbNext = $('.lightbox__nav--next', lb);
      lbDialog = $('.lightbox__dialog', lb);

      if (window.SITE_UTILS && window.SITE_UTILS.refreshIcons) { window.SITE_UTILS.refreshIcons(); }

      lb.addEventListener('click', function (e) {
        if (e.target.closest('[data-lb-close]')) { closeLightbox(); return; }
        if (e.target.closest('[data-lb-prev]')) { showSlide(currentIndex - 1); return; }
        if (e.target.closest('[data-lb-next]')) { showSlide(currentIndex + 1); }
      });

      // Touch swipe (horizontal) on the image area.
      var touchStartX = 0;
      var touchStartY = 0;
      lb.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1) { return; }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (!e.changedTouches || e.changedTouches.length !== 1) { return; }
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          showSlide(currentIndex + (dx < 0 ? 1 : -1));
        }
      }, { passive: true });
    }

    function isLightboxOpen() {
      return !!lb && lb.classList.contains('is-open');
    }

    function preload(index) {
      if (!visibleItems.length) { return; }
      var item = visibleItems[(index + visibleItems.length) % visibleItems.length];
      var img = $('img', item);
      if (img) { var pre = new Image(); pre.src = img.currentSrc || img.src; }
    }

    function showSlide(index) {
      if (!visibleItems.length) { return; }
      currentIndex = (index + visibleItems.length) % visibleItems.length;
      var item = visibleItems[currentIndex];
      var img = $('img', item);
      var source = img.getAttribute('data-full') || img.getAttribute('src');
      var title = item.getAttribute('data-title') || (img ? img.getAttribute('alt') : '') || 'Gallery image';
      var label = item.getAttribute('data-label') || '';
      var alt = (img && img.getAttribute('alt')) || title;

      lbImg.setAttribute('src', source);
      lbImg.setAttribute('alt', alt);
      lbTitle.textContent = title;
      lbTag.textContent = label;
      lbTag.hidden = !label;
      lbCounter.textContent = (currentIndex + 1) + ' / ' + visibleItems.length;

      var multiple = visibleItems.length > 1;
      lbPrev.hidden = !multiple;
      lbNext.hidden = !multiple;

      preload(currentIndex + 1);
      preload(currentIndex - 1);
    }

    function openLightbox(item, trigger) {
      buildLightbox();
      var visible = items.filter(function (el) { return !el.hidden; });
      var index = visible.indexOf(item);
      if (index === -1) { return; }
      visibleItems = visible;
      lastTrigger = trigger || null;
      showSlide(index);

      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      doc.body.classList.add('has-modal');
      if (lbClose) { lbClose.focus(); }
    }

    function closeLightbox() {
      if (!isLightboxOpen()) { return; }
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      doc.body.classList.remove('has-modal');
      if (lastTrigger && typeof lastTrigger.focus === 'function') { lastTrigger.focus(); }
      lastTrigger = null;
    }

    document.addEventListener('keydown', function (e) {
      if (!isLightboxOpen()) { return; }
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showSlide(currentIndex + 1);
      } else if (e.key === 'Tab') {
        var focusable = $$('button:not([hidden]):not([disabled])', lb).filter(function (el) { return el.offsetParent !== null; });
        if (!focusable.length) { return; }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* ------------------------------------------------------------------
       Filtering
    ------------------------------------------------------------------ */
    function applyFilter(filter, updateHash) {
      if (validFilters.indexOf(filter) === -1) { filter = 'all'; }
      activeFilter = filter;

      var shown = 0;
      items.forEach(function (item) {
        var match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.hidden = !match;
        item.classList.toggle('is-hidden', !match);
        if (match) { shown += 1; }
      });

      filterBtns.forEach(function (btn) {
        var isActive = btn.getAttribute('data-filter') === activeFilter;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (countEl) {
        var label = '';
        var activeBtn = filterBtns.filter(function (b) { return b.getAttribute('data-filter') === activeFilter; })[0];
        if (activeBtn && activeFilter !== 'all') {
          var clone = activeBtn.cloneNode(true);
          var countBadge = $('.filter-btn__count', clone);
          if (countBadge) { countBadge.parentNode.removeChild(countBadge); }
          label = ' in ' + clone.textContent.trim();
        }
        countEl.textContent = 'Showing ' + shown + ' of ' + total + ' demo image' + (shown === 1 ? '' : 's') + label + '.';
      }

      if (updateHash) {
        try {
          var newHash = activeFilter === 'all' ? '' : '#' + activeFilter;
          history.replaceState(null, '', window.location.pathname + window.location.search + newHash);
        } catch (err) { /* file:// or sandboxed contexts — ignore */ }
      }

      if (isLightboxOpen()) { closeLightbox(); }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'), true);
      });
    });

    grid.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('.gallery-item__btn') : null;
      if (!trigger) { return; }
      var item = trigger.closest('.gallery-item');
      if (item) { openLightbox(item, trigger); }
    });

    // Deep-link support: gallery.html#automatic-gates
    var initial = (window.location.hash || '').replace(/^#/, '');
    applyFilter(validFilters.indexOf(initial) !== -1 ? initial : 'all', false);
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }

})(window);
