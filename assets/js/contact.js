/* ==========================================================================
   Sri Eminent Tech Solutions — Contact / Enquiry Form
   - Client-side validation with clear, accessible error messages
   - Product pre-selection from links such as contact.html?product=Video%20Doorbells
   - Configurable endpoint (SITE.enquiry.endpoint in config.js)
   - Never fakes success: unconfigured endpoint, network failures and server
     errors all show an honest failure message with alternative contact options.
   ========================================================================== */

(function () {
  'use strict';

  var SITE = window.SITE || {};
  var doc = document;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  function esc(value) {
    if (window.SITE_UTILS && window.SITE_UTILS.escapeHtml) { return window.SITE_UTILS.escapeHtml(value); }
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function initContactForm() {
    var form = $('#enquiryForm');
    if (!form) { return; }

    var statusBox = $('#formStatus');
    var submitBtn = $('#submitBtn');
    var submitLabel = $('[data-submit-label]', submitBtn);
    var spinner = $('.btn__spinner', submitBtn);
    var selectEl = $('#product');
    var prefillNote = $('[data-prefill-note]');
    var messageEl = $('#message');
    var messageCount = $('[data-message-count]');
    var MAX_MESSAGE = messageEl ? parseInt(messageEl.getAttribute('maxlength'), 10) || 800 : 800;
    var sending = false;
    var attempted = false;
    var touched = {};

    /* ------------------------------------------------------------------
       Validation rules
    ------------------------------------------------------------------ */
    function normaliseMobile(raw) {
      var digits = String(raw || '').replace(/[\s\-().]/g, '');
      if (digits.charAt(0) === '+') { digits = digits.slice(1); }
      if (!/^\d+$/.test(digits)) { return null; }
      if (digits.length === 12 && digits.indexOf('91') === 0) { digits = digits.slice(2); }
      else if (digits.length === 11 && digits.charAt(0) === '0') { digits = digits.slice(1); }
      return digits;
    }

    var validators = {
      name: function (value) {
        var v = value.trim();
        if (!v) { return 'Please enter your full name.'; }
        if (v.length < 2) { return 'Your name should be at least 2 characters long.'; }
        if (v.length > 80) { return 'Please keep your name under 80 characters.'; }
        return '';
      },
      mobile: function (value) {
        var v = value.trim();
        if (!v) { return 'Please enter your mobile number.'; }
        var digits = normaliseMobile(v);
        if (digits === null || !/^[6-9]\d{9}$/.test(digits)) {
          return 'Enter a valid 10-digit Indian mobile number, e.g. 98765 43210.';
        }
        return '';
      },
      email: function (value) {
        var v = value.trim();
        if (!v) { return 'Please enter your email address.'; }
        if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v)) {
          return 'Enter a valid email address, e.g. name@example.com.';
        }
        return '';
      },
      city: function (value) {
        var v = value.trim();
        if (!v) { return 'Please enter your city or location.'; }
        if (v.length < 2) { return 'Please enter a valid city or location.'; }
        return '';
      },
      product: function (value) {
        if (!value) { return 'Please select the product or service you are interested in.'; }
        var options = SITE.formOptions || [];
        if (options.length && options.indexOf(value) === -1) {
          return 'Please choose an option from the list.';
        }
        return '';
      },
      message: function (value) {
        var v = value.trim();
        if (!v) { return 'Please enter your message.'; }
        if (v.length < 10) { return 'Please add a few more details (at least 10 characters).'; }
        if (v.length > MAX_MESSAGE) { return 'Please keep your message under ' + MAX_MESSAGE + ' characters.'; }
        return '';
      }
    };

    var fieldOrder = ['name', 'mobile', 'email', 'city', 'product', 'message'];

    function getControl(name) {
      return form.elements[name];
    }

    function getWrapper(name) {
      var control = getControl(name);
      return control ? control.closest('.form-field') : null;
    }

    function setFieldError(name, message) {
      var wrapper = getWrapper(name);
      var control = getControl(name);
      var errorEl = $('#error-' + name, form);
      if (!wrapper || !control || !errorEl) { return; }
      if (message) {
        wrapper.classList.add('has-error');
        control.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
      } else {
        wrapper.classList.remove('has-error');
        control.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    }

    function validateField(name, showError) {
      var control = getControl(name);
      if (!control || !validators[name]) { return true; }
      var message = validators[name](control.value);
      if (showError || touched[name] || attempted || message === '') {
        // Once a field is being corrected, clear the error as soon as it is valid.
        setFieldError(name, message);
      }
      return !message;
    }

    function validateAll() {
      var firstInvalid = null;
      var errorCount = 0;
      fieldOrder.forEach(function (name) {
        touched[name] = true;
        var control = getControl(name);
        var message = validators[name](control.value);
        setFieldError(name, message);
        if (message) {
          errorCount += 1;
          if (!firstInvalid) { firstInvalid = control; }
        }
      });
      return { valid: errorCount === 0, firstInvalid: firstInvalid, errorCount: errorCount };
    }

    // Live validation after the first blur or submit attempt.
    fieldOrder.forEach(function (name) {
      var control = getControl(name);
      if (!control) { return; }
      var evt = control.tagName === 'SELECT' ? 'change' : 'input';
      control.addEventListener(evt, function () {
        if (attempted || touched[name]) { validateField(name, true); }
      });
      control.addEventListener('blur', function () {
        if (control.value.trim() !== '' || touched[name] || attempted) {
          touched[name] = true;
          validateField(name, true);
        }
      });
    });

    /* ------------------------------------------------------------------
       Message counter
    ------------------------------------------------------------------ */
    function updateMessageCount() {
      if (!messageEl || !messageCount) { return; }
      messageCount.textContent = messageEl.value.length + ' / ' + MAX_MESSAGE;
    }
    if (messageEl) { messageEl.addEventListener('input', updateMessageCount); }
    updateMessageCount();

    /* ------------------------------------------------------------------
       Pre-select product from ?product=... (or ?service=...)
    ------------------------------------------------------------------ */
    function resolveProductOption(raw) {
      if (!raw || !selectEl) { return ''; }
      var value = String(raw).replace(/\+/g, ' ').trim().replace(/\s+/g, ' ');
      var lower = value.toLowerCase();
      var options = $$('option', selectEl).map(function (o) { return o.value; }).filter(Boolean);
      var exact = options.filter(function (o) { return o.toLowerCase() === lower; })[0];
      if (exact) { return exact; }

      var aliases = SITE.productAliases || {};
      if (aliases[lower] && options.indexOf(aliases[lower]) !== -1) { return aliases[lower]; }

      // Try product keys from config.products (e.g. "automatic-gates").
      var products = SITE.products || {};
      for (var key in products) {
        if (Object.prototype.hasOwnProperty.call(products, key)) {
          var p = products[key];
          var names = [key, p.name, p.shortName, p.formValue];
          for (var i = 0; i < names.length; i++) {
            if (names[i] && String(names[i]).toLowerCase() === lower) {
              if (options.indexOf(p.formValue) !== -1) { return p.formValue; }
            }
          }
        }
      }
      return '';
    }

    function applyPrefill() {
      if (!selectEl) { return; }
      var params = new URLSearchParams(window.location.search);
      var requested = params.get('product') || params.get('service') || '';
      var option = resolveProductOption(requested);
      if (!option) { return; }
      selectEl.value = option;
      setFieldError('product', '');
      selectEl.classList.add('is-prefilled');
      if (prefillNote) {
        prefillNote.innerHTML = '<i data-lucide="check-circle" aria-hidden="true"></i> <span>Preselected: <strong>' +
          esc(option) + '</strong>. You can change this option if needed.</span>';
        prefillNote.hidden = false;
        if (window.SITE_UTILS && window.SITE_UTILS.refreshIcons) { window.SITE_UTILS.refreshIcons(); }
      }
    }

    applyPrefill();
    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#enquiry') { applyPrefill(); }
    });

    /* ------------------------------------------------------------------
       Status messages
    ------------------------------------------------------------------ */
    function contactActionsHtml() {
      var phoneDisplay = esc((SITE.phone && SITE.phone.display) || '');
      var phoneTel = esc((SITE.phone && SITE.phone.tel) || '');
      var email = esc(SITE.email || '');
      return '<div class="form-status__actions">' +
        '<a class="btn btn--primary btn--sm" href="tel:' + phoneTel + '"><i data-lucide="phone" aria-hidden="true"></i> Call ' + phoneDisplay + '</a>' +
        '<a class="btn btn--outline btn--sm" href="mailto:' + email + '"><i data-lucide="mail" aria-hidden="true"></i> Email Us</a>' +
      '</div>';
    }

    function showStatus(type, html) {
      if (!statusBox) { return; }
      statusBox.className = 'form-status form-status--' + type;
      statusBox.innerHTML = html;
      statusBox.hidden = false;
      if (window.SITE_UTILS && window.SITE_UTILS.refreshIcons) { window.SITE_UTILS.refreshIcons(); }
      try { statusBox.focus({ preventScroll: true }); } catch (e) { statusBox.focus(); }
      if (typeof statusBox.scrollIntoView === 'function') {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        statusBox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
      }
    }

    function setLoading(loading) {
      sending = loading;
      if (!submitBtn) { return; }
      submitBtn.disabled = loading;
      submitBtn.classList.toggle('is-loading', loading);
      submitBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
      if (submitLabel) { submitLabel.textContent = loading ? 'Sending your enquiry...' : 'Send Enquiry'; }
      if (spinner) { spinner.hidden = !loading; }
    }

    function getEndpoint() {
      var endpoint = (SITE.enquiry && SITE.enquiry.endpoint) ? String(SITE.enquiry.endpoint).trim() : '';
      if (!endpoint) { return ''; }
      // Ignore obvious placeholders so a half-finished setup never pretends to work.
      if (/YOUR_|yourFormId|your-form-id|example\.com/i.test(endpoint)) { return ''; }
      if (!/^https?:\/\//i.test(endpoint)) { return ''; }
      return endpoint;
    }

    /* ------------------------------------------------------------------
       Submit
    ------------------------------------------------------------------ */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) { return; }

      attempted = true;
      var result = validateAll();
      if (!result.valid) {
        showStatus('error',
          '<span class="form-status__icon"><i data-lucide="circle-alert" aria-hidden="true"></i></span>' +
          '<div><strong>Please check the form.</strong><p>' +
          (result.errorCount === 1 ? 'One field needs your attention' : result.errorCount + ' fields need your attention') +
          ' before your enquiry can be sent. The highlighted messages below explain what to fix.</p></div>');
        if (result.firstInvalid) { result.firstInvalid.focus(); }
        return;
      }

      var data = {
        name: form.elements.name.value.trim().replace(/\s+/g, ' '),
        mobile: form.elements.mobile.value.trim(),
        email: form.elements.email.value.trim(),
        city: form.elements.city.value.trim(),
        product: form.elements.product.value,
        message: form.elements.message.value.trim()
      };

      // Honeypot: real visitors never see or fill this field.
      var honeypot = form.elements['_gotcha'];
      if (honeypot && honeypot.value) { return; }

      var endpoint = getEndpoint();
      if (!endpoint) {
        showStatus('error',
          '<span class="form-status__icon"><i data-lucide="circle-alert" aria-hidden="true"></i></span>' +
          '<div><strong>Your enquiry was not sent &mdash; the online form is not connected yet.</strong>' +
          '<p>The website\'s form endpoint has not been configured, so nothing you typed has been transmitted or stored. ' +
          'Please contact us directly using the options below and we will assist you right away.</p>' +
          contactActionsHtml() + '</div>');
        return;
      }

      var controller = null;
      var timeoutId = null;
      if (typeof AbortController !== 'undefined') {
        controller = new AbortController();
        timeoutId = window.setTimeout(function () { controller.abort(); }, (SITE.enquiry && SITE.enquiry.timeoutMs) || 15000);
      }

      var payload = {
        name: data.name,
        mobile: data.mobile,
        email: data.email,
        city: data.city,
        product: data.product,
        message: data.message,
        _subject: 'Website enquiry: ' + data.product + ' \u2014 ' + data.name,
        _replyto: data.email,
        source: 'sri-eminent-website',
        page: window.location.pathname
      };
      if (honeypot) { payload._gotcha = honeypot.value; }

      setLoading(true);
      if (statusBox) { statusBox.hidden = true; }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        return response.text().then(function (text) {
          var body = null;
          try { body = text ? JSON.parse(text) : null; } catch (err) { body = null; }
          return { ok: response.ok, status: response.status, body: body };
        });
      }).then(function (res) {
        if (timeoutId) { window.clearTimeout(timeoutId); }
        setLoading(false);

        if (res.ok) {
          var firstName = data.name.split(' ')[0];
          showStatus('success',
            '<span class="form-status__icon"><i data-lucide="circle-check" aria-hidden="true"></i></span>' +
            '<div><strong>Thank you, ' + esc(firstName) + '! Your enquiry has been sent successfully.</strong>' +
            '<p>We have received your enquiry about <strong>' + esc(data.product) + '</strong> and will contact you on ' +
            esc(data.mobile) + ' or at ' + esc(data.email) + '. A member of the Sri Eminent Tech Solutions team will get back to you as soon as possible.</p></div>');

          form.reset();
          attempted = false;
          touched = {};
          fieldOrder.forEach(function (name) { setFieldError(name, ''); });
          if (selectEl) { selectEl.classList.remove('is-prefilled'); }
          if (prefillNote) { prefillNote.hidden = true; }
          updateMessageCount();
        } else {
          var serverMessage = '';
          if (res.body && res.body.errors && res.body.errors.length && res.body.errors[0].message) {
            serverMessage = String(res.body.errors[0].message).slice(0, 180);
          }
          showStatus('error',
            '<span class="form-status__icon"><i data-lucide="circle-alert" aria-hidden="true"></i></span>' +
            '<div><strong>We couldn\'t send your enquiry (error ' + esc(res.status) + ').</strong>' +
            '<p>Your details were not submitted.' + (serverMessage ? ' Server message: ' + esc(serverMessage) + '.' : '') +
            ' Please try again in a moment, or contact us directly using the options below.</p>' +
            contactActionsHtml() + '</div>');
        }
      }).catch(function (err) {
        if (timeoutId) { window.clearTimeout(timeoutId); }
        setLoading(false);
        var timedOut = err && err.name === 'AbortError';
        var offline = typeof navigator !== 'undefined' && navigator.onLine === false;
        var reason = timedOut
          ? 'The request took too long to respond.'
          : (offline ? 'You appear to be offline.' : 'A network error interrupted the request.');
        showStatus('error',
          '<span class="form-status__icon"><i data-lucide="circle-alert" aria-hidden="true"></i></span>' +
          '<div><strong>We couldn\'t send your enquiry right now.</strong>' +
          '<p>' + esc(reason) + ' Your details were not submitted. Please try again, or contact us directly using the options below &mdash; the form content is still here so you don\'t need to retype it.</p>' +
          contactActionsHtml() + '</div>');
      });
    });
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }

})(window);
