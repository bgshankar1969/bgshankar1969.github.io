/* ==========================================================================
   Sri Eminent Tech Solutions — Main JavaScript
   Handles: icons, sticky header, mobile navigation, products dropdown,
            scroll reveal, WhatsApp integration, map links, social links,
            homepage showcase video, deep-link alignment, back-to-top button
            and current year.
   No dependencies other than the locally hosted Lucide icon bundle.
   ========================================================================== */

(function () {
  'use strict';

  var SITE = window.SITE || {};
  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  /* ----------------------------------------------------------------------
     Small helpers
  ---------------------------------------------------------------------- */
  function resolve(path) {
    if (typeof SITE.resolve === 'function') { return SITE.resolve(path); }
    return path;
  }

  function safe(fn, label) {
    try {
      fn();
    } catch (err) {
      // Keep one failing feature from breaking the rest of the page.
      if (window.console && console.warn) { console.warn('[SriEminent] ' + label + ':', err); }
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ----------------------------------------------------------------------
     Copyright year
  ---------------------------------------------------------------------- */
  function initYear() {
    var year = String(new Date().getFullYear());
    $$('[data-year]').forEach(function (el) { el.textContent = year; });
  }

  /* ----------------------------------------------------------------------
     Sticky header state + back-to-top visibility
  ---------------------------------------------------------------------- */
  function initScrollState() {
    var header = $('#siteHeader');
    var toTop = $('[data-back-to-top]');
    var ticking = false;

    function update() {
      var y = window.pageYOffset || root.scrollTop || 0;
      if (header) { header.classList.toggle('is-scrolled', y > 8); }
      if (toTop) { toTop.classList.toggle('is-visible', y > 480); }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    if (toTop) {
      toTop.addEventListener('click', function () {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
  }

  /* ----------------------------------------------------------------------
     Mobile navigation drawer
  ---------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = $('.nav-toggle');
    var nav = $('#primaryNav');
    if (!toggle || !nav) { return; }

    var backdrop = doc.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(backdrop);

    var closeBtn = $('.nav__close', nav);
    var lastFocus = null;
    var focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function isOpen() { return doc.body.classList.contains('nav-open'); }

    function openNav() {
      lastFocus = doc.activeElement;
      doc.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      nav.setAttribute('aria-hidden', 'false');
      if (closeBtn) { closeBtn.focus(); }
    }

    function closeNav(returnFocus) {
      if (!isOpen()) { return; }
      doc.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      nav.removeAttribute('aria-hidden');
      closeDropdowns();
      if (returnFocus !== false) {
        if (lastFocus && typeof lastFocus.focus === 'function') { lastFocus.focus(); } else { toggle.focus(); }
      }
    }

    toggle.addEventListener('click', function () {
      if (isOpen()) { closeNav(); } else { openNav(); }
    });

    if (closeBtn) { closeBtn.addEventListener('click', function () { closeNav(); }); }
    backdrop.addEventListener('click', function () { closeNav(); });

    // Close the drawer after tapping a real navigation link.
    $$('a[href]', nav).forEach(function (link) {
      link.addEventListener('click', function () {
        var href = link.getAttribute('href') || '';
        if (href.charAt(0) === '#' && href.length > 1) {
          // In-page links: close the drawer, keep the anchor navigation.
          closeNav(false);
          return;
        }
        if (href !== '#') { closeNav(false); }
      });
    });

    // Close when resizing to desktop.
    var mq = window.matchMedia('(min-width: 1101px)');
    var onChange = function (e) { if (e.matches) { closeNav(false); } };
    if (typeof mq.addEventListener === 'function') { mq.addEventListener('change', onChange); }
    else if (typeof mq.addListener === 'function') { mq.addListener(onChange); }

    // Keyboard: ESC closes, TAB is trapped inside the open drawer.
    doc.addEventListener('keydown', function (e) {
      if (!isOpen()) { return; }
      if (e.key === 'Escape' || e.key === 'Esc') {
        closeNav();
        return;
      }
      if (e.key === 'Tab') {
        var items = $$(focusableSelector, nav).filter(function (el) {
          return el.offsetParent !== null || el === doc.activeElement;
        });
        if (!items.length) { return; }
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && doc.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && doc.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.SITE_NAV = { close: closeNav };
  }

  /* ----------------------------------------------------------------------
     Products dropdown (click/keyboard toggle; CSS also opens on hover)
  ---------------------------------------------------------------------- */
  var closeDropdownsRef = null;

  function initDropdown() {
    var items = $$('.has-dropdown');
    if (!items.length) { return; }

    function closeDropdowns(except) {
      items.forEach(function (item) {
        if (item === except) { return; }
        item.classList.remove('is-open');
        var btn = $('.nav__toggle', item);
        if (btn) { btn.setAttribute('aria-expanded', 'false'); }
      });
    }
    closeDropdownsRef = closeDropdowns;

    items.forEach(function (item) {
      var btn = $('.nav__toggle', item);
      if (!btn) { return; }
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var willOpen = !item.classList.contains('is-open');
        closeDropdowns(item);
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });

      // Close when keyboard focus leaves the dropdown group.
      item.addEventListener('focusout', function (e) {
        if (e.relatedTarget && !item.contains(e.relatedTarget)) {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    doc.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.has-dropdown')) { closeDropdowns(); }
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        items.forEach(function (item) {
          if (item.classList.contains('is-open')) {
            item.classList.remove('is-open');
            var btn = $('.nav__toggle', item);
            if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
          }
        });
      }
    });
  }

  function closeDropdowns() {
    if (typeof closeDropdownsRef === 'function') { closeDropdownsRef(); }
  }

  /* ----------------------------------------------------------------------
     Scroll reveal animations
  ---------------------------------------------------------------------- */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) { return; }

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    root.classList.add('reveal-ready');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    items.forEach(function (el) { observer.observe(el); });

    // Safety net: fast scrollbar drags, End key and anchor jumps can move past
    // items between animation frames, so the observer never sees them in view.
    // Reveal anything whose top edge has already reached the viewport.
    var ticking = false;
    function revealPassed() {
      ticking = false;
      var vh = window.innerHeight || root.clientHeight;
      $$('.reveal:not(.is-visible)').forEach(function (el) {
        if (el.getBoundingClientRect().top < vh - 36) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }
    function onScroll() {
      if (ticking) { return; }
      ticking = true;
      (window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); })(revealPassed);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------------
     Deep-link landing: the browser starts smooth-scrolling to #hash before
     the web fonts finish loading, so the target can settle a little off once
     text reflows. Re-align it once the page + fonts are ready.
  ---------------------------------------------------------------------- */
  function initHashAlign() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) { return; }
    var id;
    try { id = decodeURIComponent(hash.slice(1)); } catch (err) { id = hash.slice(1); }
    var target = id ? doc.getElementById(id) : null;
    if (!target) { return; }

    function absTop(el) {
      var y = 0;
      while (el) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    }
    function align() {
      var inset = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) +
                  (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
      var current = window.pageYOffset || root.scrollTop || 0;
      var want = Math.max(0, absTop(target) - inset);
      if (Math.abs(want - current) <= 12) { return; }
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: want, left: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
    function whenReady() {
      if (doc.fonts && doc.fonts.ready && typeof doc.fonts.ready.then === 'function') {
        doc.fonts.ready.then(function () { setTimeout(align, 80); });
      } else {
        setTimeout(align, 80);
      }
    }
    if (doc.readyState === 'complete') { whenReady(); } else { window.addEventListener('load', whenReady); }
  }

  /* ----------------------------------------------------------------------
     WhatsApp integration
     - Number comes from SITE.whatsapp.number (digits only, with country code)
     - When empty: no broken wa.me links. Clicking any WhatsApp button opens
       a friendly modal with click-to-call and click-to-email options.
  ---------------------------------------------------------------------- */
  function getWhatsAppNumber() {
    var raw = (SITE.whatsapp && SITE.whatsapp.number) ? String(SITE.whatsapp.number) : '';
    return raw.replace(/\D/g, '');
  }

  function isWhatsAppConfigured() {
    var digits = getWhatsAppNumber();
    return digits.length >= 8 && digits.length <= 15;
  }

  function buildWhatsAppUrl(message) {
    var text = message || (SITE.whatsapp && SITE.whatsapp.defaultMessage) || 'Hello, I would like to know more.';
    return 'https://wa.me/' + getWhatsAppNumber() + '?text=' + encodeURIComponent(text);
  }

  function injectWhatsAppModal() {
    if ($('#whatsappModal')) { return; }
    var phoneDisplay = escapeHtml((SITE.phone && SITE.phone.display) || '');
    var phoneTel = escapeHtml((SITE.phone && SITE.phone.tel) || '');
    var email = escapeHtml(SITE.email || '');

    var wrap = doc.createElement('div');
    wrap.className = 'modal';
    wrap.id = 'whatsappModal';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML =
      '<div class="modal__backdrop" data-modal-close></div>' +
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="waModalTitle" aria-describedby="waModalText">' +
        '<button class="modal__close" type="button" data-modal-close aria-label="Close dialog"><i data-lucide="x" aria-hidden="true"></i></button>' +
        '<div class="modal__icon"><i data-lucide="message-circle" aria-hidden="true"></i></div>' +
        '<h2 class="modal__title" id="waModalTitle">WhatsApp chat isn\'t available yet</h2>' +
        '<p class="modal__text" id="waModalText">Our WhatsApp number has not been added to this website yet. In the meantime, you can reach the Sri Eminent Tech Solutions team directly by phone or email &mdash; we will be happy to help.</p>' +
        '<div class="modal__actions">' +
          '<a class="btn btn--primary" href="tel:' + phoneTel + '"><i data-lucide="phone" aria-hidden="true"></i> Call ' + phoneDisplay + '</a>' +
          '<a class="btn btn--outline" href="mailto:' + email + '"><i data-lucide="mail" aria-hidden="true"></i> Email Us</a>' +
        '</div>' +
        '<button class="btn btn--ghost-dark btn--sm" type="button" data-modal-close>Close</button>' +
      '</div>';
    doc.body.appendChild(wrap);

    wrap.addEventListener('click', function (e) {
      if (e.target.closest('[data-modal-close]')) { closeWhatsAppModal(); }
    });

    doc.addEventListener('keydown', function (e) {
      if (!wrap.classList.contains('is-open')) { return; }
      if (e.key === 'Escape' || e.key === 'Esc') { closeWhatsAppModal(); }
      if (e.key === 'Tab') {
        var items = $$('a[href], button', wrap).filter(function (el) { return el.offsetParent !== null; });
        if (!items.length) { return; }
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  var waModalTrigger = null;

  function openWhatsAppModal() {
    var modal = $('#whatsappModal');
    if (!modal) { return; }
    waModalTrigger = doc.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    doc.body.classList.add('has-modal');
    var closeBtn = $('.modal__close', modal);
    if (closeBtn) { closeBtn.focus(); }
  }

  function closeWhatsAppModal() {
    var modal = $('#whatsappModal');
    if (!modal || !modal.classList.contains('is-open')) { return; }
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    doc.body.classList.remove('has-modal');
    if (waModalTrigger && typeof waModalTrigger.focus === 'function') { waModalTrigger.focus(); }
    waModalTrigger = null;
  }

  function initWhatsApp() {
    injectWhatsAppModal();
    var configured = isWhatsAppConfigured();
    root.setAttribute('data-whatsapp-configured', configured ? 'true' : 'false');

    $$('[data-whatsapp]').forEach(function (el) {
      var msg = el.getAttribute('data-wa-message') || (SITE.whatsapp && SITE.whatsapp.defaultMessage) || '';
      el.setAttribute('data-wa-final-message', msg);
      if (configured) {
        el.setAttribute('href', buildWhatsAppUrl(msg));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      } else {
        el.setAttribute('href', '#');
      }
    });

    // One delegated listener handles every current and future WhatsApp button.
    doc.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('[data-whatsapp]') : null;
      if (!trigger) { return; }
      if (!isWhatsAppConfigured()) {
        e.preventDefault();
        openWhatsAppModal();
      }
    });
  }

  /* ----------------------------------------------------------------------
     Social links (hidden automatically while empty in config.js)
  ---------------------------------------------------------------------- */
  function initSocial() {
    var social = SITE.social || {};
    $$('[data-social]').forEach(function (link) {
      var key = link.getAttribute('data-social');
      var url = social[key];
      if (url) {
        link.setAttribute('href', url);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        var item = link.closest('[data-social-item]') || link;
        item.removeAttribute('hidden');
      }
    });
  }

  /* ----------------------------------------------------------------------
     Google Maps: address-based by default, coordinates when configured
  ---------------------------------------------------------------------- */
  function initMap() {
    var mapCfg = SITE.map || {};
    var coords = (mapCfg.coordinates || '').trim();
    var hasCoords = /^-?\d{1,3}(\.\d+)?\s*,\s*-?\d{1,3}(\.\d+)?$/.test(coords);
    var zoom = parseInt(mapCfg.zoom, 10) || 16;
    var addressQuery = mapCfg.embedQuery || (SITE.address && SITE.address.full) || '';
    var destination = hasCoords ? coords.replace(/\s+/g, '') : addressQuery;

    var embed = $('[data-map-embed]');
    if (embed) {
      embed.setAttribute('src', 'https://maps.google.com/maps?q=' + encodeURIComponent(destination) +
        '&z=' + zoom + '&hl=en&output=embed');
    }

    $$('[data-map-link]').forEach(function (link) {
      var mode = link.getAttribute('data-map-link');
      var url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(destination);
      if (mode === 'directions') {
        url = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination);
      }
      link.setAttribute('href', url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* ----------------------------------------------------------------------
     Homepage showcase video
     Starts muted autoplay only when motion is allowed; offers a pause/play
     toggle, pauses while off-screen and reacts to prefers-reduced-motion.
  ---------------------------------------------------------------------- */
  function initShowcaseVideo() {
    var video = $('[data-showcase-video]');
    if (!video) { return; }
    var toggle = $('[data-video-toggle]');
    var label = toggle ? $('[data-video-toggle-label]', toggle) : null;
    var reduceMq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var userPaused = false;
    var inView = true;

    function isReduced() { return !!(reduceMq && reduceMq.matches); }

    function setState(playing) {
      if (!toggle) { return; }
      toggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
      toggle.setAttribute('aria-label', playing ? 'Pause demonstration video' : 'Play demonstration video');
      if (label) { label.textContent = playing ? 'Pause clip' : 'Play clip'; }
    }

    function start(force) {
      if (userPaused || !inView) { return; }
      if (!force && isReduced()) { return; }
      video.muted = true;
      var attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(function () { setState(false); });
      }
    }

    video.addEventListener('play', function () { setState(true); });
    video.addEventListener('pause', function () { setState(false); });

    if (toggle) {
      toggle.addEventListener('click', function () {
        if (video.paused) {
          userPaused = false;
          start(true);
        } else {
          userPaused = true;
          video.pause();
        }
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) {
            start(false);
          } else if (!video.paused) {
            video.pause();
          }
        });
      }, { threshold: 0.25 });
      io.observe(video);
    }

    if (reduceMq) {
      var onChange = function () {
        if (isReduced()) {
          if (!video.paused) { video.pause(); }
        } else {
          start(false);
        }
      };
      if (typeof reduceMq.addEventListener === 'function') { reduceMq.addEventListener('change', onChange); }
      else if (typeof reduceMq.addListener === 'function') { reduceMq.addListener(onChange); }
    }

    if (isReduced()) {
      video.pause();
      setState(false);
    } else {
      start(false);
    }
  }

  /* ----------------------------------------------------------------------
     Footer year + misc
  ---------------------------------------------------------------------- */
  function initMisc() {
    // Ensure external links opened in a new tab are safe.
    $$('a[target="_blank"]').forEach(function (a) {
      var rel = (a.getAttribute('rel') || '').split(/\s+/);
      if (rel.indexOf('noopener') === -1) { rel.push('noopener'); }
      if (rel.indexOf('noreferrer') === -1) { rel.push('noreferrer'); }
      a.setAttribute('rel', rel.join(' ').trim());
    });
  }

  /* ----------------------------------------------------------------------
     Boot
  ---------------------------------------------------------------------- */
  function init() {
    safe(initYear, 'year');
    safe(initScrollState, 'scroll state');
    safe(initMobileNav, 'mobile navigation');
    safe(initDropdown, 'products dropdown');
    safe(initWhatsApp, 'WhatsApp');
    safe(initSocial, 'social links');
    safe(initMap, 'map');
    safe(initShowcaseVideo, 'showcase video');
    safe(initMisc, 'misc');
    refreshIcons();
    safe(initReveal, 'scroll reveal');
    safe(initHashAlign, 'hash alignment');
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose a few helpers for contact.js / gallery.js and future integrations.
  window.SITE_UTILS = {
    resolve: resolve,
    refreshIcons: refreshIcons,
    isWhatsAppConfigured: isWhatsAppConfigured,
    buildWhatsAppUrl: buildWhatsAppUrl,
    escapeHtml: escapeHtml
  };

})(window);
