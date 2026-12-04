/* =========================================================
   Janani Mould & Dies - shared JavaScript (all pages)
   ========================================================= */

/* ---------------------------------------------------------
   1. SETTINGS
   --------------------------------------------------------- */
var WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbwkQDD6Ko6ts9I152_upTcq-v_OKmd0rYm203aMQ_n2Rzwr8hZeIYV59fa21MrDgjVT/exec';

/* ---------------------------------------------------------
   2. ICON SPRITE (small inline icons used with <use href="#i-name">)
   --------------------------------------------------------- */
(function addIconSprite() {
  var sprite =
    '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m22 7-10 6L2 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="2"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-cog" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-box" viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5V8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m3 8 9 5 9-5M12 13v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/></symbol>' +
    '<symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .7a4 4 0 0 1-2-2l.7-1-1-2L9 8.5z" fill="currentColor"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '</defs></svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);
})();

/* Turns <i class="icon" data-icon="phone"></i> into an SVG icon */
function renderIcons(root) {
  var spots = (root || document).querySelectorAll('[data-icon]');
  for (var i = 0; i < spots.length; i++) {
    var el = spots[i];
    if (el.getAttribute('data-done')) continue;
    el.innerHTML =
      '<svg aria-hidden="true" focusable="false"><use href="#i-' + el.getAttribute('data-icon') + '"></use></svg>';
    el.setAttribute('data-done', '1');
  }
}
renderIcons();

/* ---------------------------------------------------------
   3. MOBILE MENU
   --------------------------------------------------------- */
(function mobileMenu() {
  var btn = document.getElementById('menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.innerHTML =
      '<svg aria-hidden="true" focusable="false"><use href="#i-' + (open ? 'close' : 'menu') + '"></use></svg>';
  }
  setOpen(false);

  btn.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) setOpen(false);
  });
})();

/* ---------------------------------------------------------
   4. TEMPORARY PLACEHOLDER IMAGES
   Any <img data-ph="Label"> without a src gets a clearly marked
   placeholder picture. To use a real photo later, just add
   src="your-photo.jpg" to that <img> tag.
   --------------------------------------------------------- */
function makePlaceholder(label, w, h) {
  w = w || 800;
  h = h || 600;
  var safe = String(label).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' +
    '<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">' +
    '<path d="M40 0H0V40" fill="none" stroke="#2454E8" stroke-opacity=".18" stroke-width="1"/></pattern></defs>' +
    '<rect width="100%" height="100%" fill="#EAF0FD"/>' +
    '<rect width="100%" height="100%" fill="url(#g)"/>' +
    '<g fill="none" stroke="#2454E8" stroke-opacity=".55" stroke-width="3">' +
    '<rect x="' + (w / 2 - 70) + '" y="' + (h / 2 - 75) + '" width="140" height="90" rx="6"/>' +
    '<circle cx="' + (w / 2 - 25) + '" cy="' + (h / 2 - 40) + '" r="12"/>' +
    '<path d="M' + (w / 2 - 70) + ' ' + (h / 2 + 5) + 'l40-30 30 22 25-16 45 24"/></g>' +
    '<text x="50%" y="' + (h / 2 + 52) + '" text-anchor="middle" font-family="Arial,sans-serif" font-size="' + Math.round(w / 28) + '" font-weight="700" fill="#111827">' + safe + '</text>' +
    '<text x="50%" y="' + (h / 2 + 52 + Math.round(w / 22)) + '" text-anchor="middle" font-family="Arial,sans-serif" font-size="' + Math.round(w / 40) + '" fill="#64748B">Temporary placeholder image</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

(function fillPlaceholders() {
  var imgs = document.querySelectorAll('img[data-ph]');
  for (var i = 0; i < imgs.length; i++) {
    var img = imgs[i];
    if (!img.getAttribute('src')) {
      img.src = makePlaceholder(img.getAttribute('data-ph'), 800, 600);
      img.setAttribute('data-is-placeholder', 'true');
    }
  }
})();

/* ---------------------------------------------------------
   5. GALLERY: category filters + lightbox
   --------------------------------------------------------- */
(function gallery() {
  var grid = document.getElementById('gallery-grid');
  if (!grid) return;

  var buttons = document.querySelectorAll('.filter-btn');
  var items = grid.querySelectorAll('.gallery-item');
  var countEl = document.getElementById('gallery-count');
  var emptyEl = document.getElementById('gallery-empty');

  /* ----- filters ----- */
  function applyFilter(category) {
    var shown = 0;
    for (var i = 0; i < items.length; i++) {
      var match = category === 'all' || items[i].getAttribute('data-category') === category;
      items[i].hidden = !match;
      if (match) shown++;
    }
    for (var b = 0; b < buttons.length; b++) {
      var active = buttons[b].getAttribute('data-filter') === category;
      buttons[b].classList.toggle('is-active', active);
      buttons[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    if (countEl) countEl.textContent = 'Showing ' + shown + (shown === 1 ? ' item' : ' items');
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }

  for (var k = 0; k < buttons.length; k++) {
    buttons[k].addEventListener('click', function () {
      applyFilter(this.getAttribute('data-filter'));
    });
  }
  applyFilter('all');

  /* ----- lightbox ----- */
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.hidden = true;
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image preview');
  lightbox.innerHTML =
    '<div class="lightbox__inner">' +
    '<button type="button" class="lightbox__close" aria-label="Close preview"><i class="icon" data-icon="close"></i></button>' +
    '<button type="button" class="lightbox__nav lightbox__prev" aria-label="Previous image"><i class="icon icon--flip" data-icon="arrow"></i></button>' +
    '<figure class="lightbox__figure"><img class="lightbox__img" alt="">' +
    '<figcaption class="lightbox__caption"></figcaption></figure>' +
    '<button type="button" class="lightbox__nav lightbox__next" aria-label="Next image"><i class="icon" data-icon="arrow"></i></button>' +
    '</div>';
  document.body.appendChild(lightbox);
  renderIcons(lightbox);

  var lbImg = lightbox.querySelector('.lightbox__img');
  var lbCap = lightbox.querySelector('.lightbox__caption');
  var current = -1;
  var lastFocus = null;

  function visibleItems() {
    var list = [];
    for (var i = 0; i < items.length; i++) if (!items[i].hidden) list.push(items[i]);
    return list;
  }

  function show(item) {
    var img = item.querySelector('img');
    var title = item.getAttribute('data-title') || '';
    var isPh = img.getAttribute('data-is-placeholder') === 'true';
    lbImg.src = isPh ? makePlaceholder(img.getAttribute('data-ph'), 1200, 800) : img.getAttribute('data-full') || img.currentSrc || img.src;
    lbImg.alt = img.alt || title;
    lbCap.textContent = title + (isPh ? ' - temporary placeholder image' : '');
  }

  function open(item) {
    lastFocus = document.activeElement;
    var list = visibleItems();
    current = list.indexOf(item);
    show(item);
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    lightbox.querySelector('.lightbox__close').focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  function step(dir) {
    var list = visibleItems();
    if (!list.length) return;
    current = (current + dir + list.length) % list.length;
    show(list[current]);
  }

  for (var n = 0; n < items.length; n++) {
    items[n].addEventListener('click', function () {
      open(this);
    });
  }
  lightbox.querySelector('.lightbox__close').addEventListener('click', close);
  lightbox.querySelector('.lightbox__prev').addEventListener('click', function () { step(-1); });
  lightbox.querySelector('.lightbox__next').addEventListener('click', function () { step(1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.classList.contains('lightbox__inner')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
})();


/* ---------------------------------------------------------
   6. ENQUIRY FORM - Google Apps Script via hidden iframe
   --------------------------------------------------------- */

(function enquiryForm() {

  var form = document.getElementById('enquiry-form');
  if (!form) return;

  var statusBox = document.getElementById('form-status');
  var submitBtn = form.querySelector('button[type="submit"]');

  if (!statusBox || !submitBtn) {
    console.error('Enquiry form elements are missing.');
    return;
  }

  var submitLabel = submitBtn.textContent;
  var busy = false;

  var LIMITS = {
    fullName: 100,
    companyName: 150,
    email: 150,
    phone: 20,
    subject: 150,
    message: 3000
  };

  var FIELD_NAMES = [
    'fullName',
    'companyName',
    'email',
    'phone',
    'subject',
    'message'
  ];

  // Create hidden iframe for Google Apps Script response
  var iframe = document.createElement('iframe');
  iframe.name = 'jananiEnquiryFrame';
  iframe.style.display = 'none';
  iframe.setAttribute('title', 'Enquiry submission');
  document.body.appendChild(iframe);

  // Create separate hidden form for sending data
  var transportForm = document.createElement('form');
  transportForm.method = 'POST';
  transportForm.action = WEB_APP_URL;
  transportForm.target = iframe.name;
  transportForm.enctype = 'application/x-www-form-urlencoded';
  transportForm.acceptCharset = 'UTF-8';
  transportForm.style.display = 'none';

  document.body.appendChild(transportForm);

  // 50s: Google Apps Script can take a while to "wake up" after being idle
  // for a few days, well past the old 25s cutoff, even though it goes on to
  // save the enquiry. This gives it room to answer before we give up.
  var REQUEST_TIMEOUT_MS = 50000;
  var pendingSubmission = null;

  // One id per visit to this page, not per click. If the confirmation
  // times out and the person clicks Submit again, the SAME id is sent, so
  // the backend recognises it as the same enquiry instead of saving a
  // second row. A fresh id is issued after a confirmed success.
  var currentSubmissionId = createSubmissionId();

  function getValue(name) {
    return form.elements[name].value.trim();
  }

  function setError(name, text) {

    var input = form.elements[name];
    var box = input.closest('.field');
    var msg = box.querySelector('.field__error');

    input.setAttribute('aria-invalid', text ? 'true' : 'false');
    box.classList.toggle('has-error', !!text);
    msg.textContent = text || '';
  }

  function clearErrors() {
    FIELD_NAMES.forEach(function(name) {
      setError(name, '');
    });
  }

  function showStatus(type, text) {

    statusBox.hidden = false;
    statusBox.className = 'form-status form-status--' + type;
    statusBox.textContent = text;

    statusBox.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest'
    });
  }

  // Validate all fields before sending
  function validate() {

    var errors = {};
    var values = {};

    FIELD_NAMES.forEach(function(name) {
      values[name] = getValue(name);
    });

    var v = values;

    if (!v.fullName) {
      errors.fullName = 'Please enter your full name.';
    } else if (v.fullName.length > LIMITS.fullName) {
      errors.fullName = 'Name is too long.';
    }

    if (v.companyName.length > LIMITS.companyName) {
      errors.companyName = 'Company name is too long.';
    }

    if (!v.email) {
      errors.email = 'Please enter your email address.';
    } else if (
      v.email.length > LIMITS.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)
    ) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!v.phone) {
      errors.phone = 'Please enter your phone number.';
    } else {

      var digits = v.phone.replace(/\D/g, '').length;

      if (
        !/^[0-9+\-()\s]+$/.test(v.phone) ||
        digits < 7 ||
        digits > 15 ||
        v.phone.length > LIMITS.phone
      ) {
        errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
      }
    }

    if (!v.subject) {
      errors.subject = 'Please enter a subject.';
    } else if (v.subject.length > LIMITS.subject) {
      errors.subject = 'Subject is too long.';
    }

    if (!v.message) {
      errors.message = 'Please enter your message.';
    } else if (v.message.length > LIMITS.message) {
      errors.message = 'Message is too long (maximum 3000 characters).';
    }

    return {
      errors: errors,
      values: values
    };
  }

  // Generate a unique ID for each submission
  function createSubmissionId() {

    return 'janani_' +
      Date.now() + '_' +
      Math.random().toString(36).slice(2);
  }

  // Add hidden input to the transport form
  function addHiddenInput(name, value) {

    var input = document.createElement('input');

    input.type = 'hidden';
    input.name = name;
    input.value = value;

    transportForm.appendChild(input);
  }

  // Check that the response comes from the expected Google iframe
  function isGoogleOrigin(origin) {

    try {

      var url = new URL(origin);

      return url.protocol === 'https:' &&
        (
          url.hostname === 'script.google.com' ||
          url.hostname.endsWith('.googleusercontent.com')
        );

    } catch (e) {
      return false;
    }
  }

  // Receive Google's confirmation
  window.addEventListener('message', function(event) {

    if (!pendingSubmission) return;

    if (!isGoogleOrigin(event.origin)) return;

   

    var data = event.data;

    if (
      !data ||
      data.type !== 'JANANI_ENQUIRY_RESULT' ||
      data.submissionId !== pendingSubmission.id
    ) {
      return;
    }

    var resolve = pendingSubmission.resolve;

    clearTimeout(pendingSubmission.timer);
    pendingSubmission = null;

    resolve(data);
  });

  // Send enquiry using a hidden iframe
  function send(values) {

    return new Promise(function(resolve, reject) {

      if (pendingSubmission) {
        reject(new Error('Another submission is already pending.'));
        return;
      }

      var submissionId = currentSubmissionId;

      transportForm.replaceChildren();

      // Add all enquiry fields
      FIELD_NAMES.forEach(function(name) {
        addHiddenInput(name, values[name]);
      });

      addHiddenInput('_submissionId', submissionId);

      var timer = setTimeout(function() {

        if (
          !pendingSubmission ||
          pendingSubmission.id !== submissionId
        ) {
          return;
        }

        pendingSubmission = null;

        reject(new Error('Google confirmation timed out.'));

      }, REQUEST_TIMEOUT_MS);

      pendingSubmission = {
        id: submissionId,
        resolve: resolve,
        timer: timer
      };

      try {

        transportForm.submit();

      } catch (error) {

        clearTimeout(timer);
        pendingSubmission = null;

        reject(error);
      }

    });
  }

  // Handle Contact Us submission
  form.addEventListener('submit', function(e) {

    e.preventDefault();

    if (busy) return;

    statusBox.hidden = true;
    clearErrors();

    var result = validate();

    var firstBad = null;

    FIELD_NAMES.forEach(function(name) {

      if (result.errors[name]) {

        setError(name, result.errors[name]);

        if (!firstBad) {
          firstBad = name;
        }
      }

    });

    if (firstBad) {

      showStatus(
        'error',
        'Please check the highlighted fields and try again.'
      );

      form.elements[firstBad].focus();

      return;
    }

    busy = true;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    showStatus(
      'info',
      'Sending your enquiry. Please wait...'
    );

    send(result.values)

      .then(function(data) {

        if (data && data.success === true) {

          // Success only after Google's save confirmation
          form.reset();

          // Next submission (if any) is a new enquiry, so it gets its own id
          currentSubmissionId = createSubmissionId();

          showStatus(
            'success',
            'Thank you. Your enquiry has been received. We will get back to you soon.'
          );

        } else {

          if (data && data.errors && data.errors.length) {

            data.errors.forEach(function(error) {

              if (form.elements[error.field]) {
                setError(error.field, error.message);
              }

            });

          }

          showStatus(
            'error',
            (data && data.message) ||
            'We could not save your enquiry. Please try again or call us.'
          );

        }

      })

      .catch(function(error) {

        console.error('Enquiry submission error:', error);

        showStatus(
          'error',
          'We could not confirm that your enquiry was saved. Please check the Enquiries sheet before trying again, or contact us by phone, email or WhatsApp.'
        );

      })

      .then(function() {

        busy = false;

        submitBtn.disabled = false;
        submitBtn.textContent = submitLabel;

      });

  });

  // Clear individual field errors while editing
  form.addEventListener('input', function(e) {

    if (
      e.target &&
      e.target.name &&
      FIELD_NAMES.indexOf(e.target.name) !== -1
    ) {
      setError(e.target.name, '');
    }

  });

})();