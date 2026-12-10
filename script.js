/* ============================================================
   DOYOON — RUSTY NOISE / one-page archive
   vanilla JS · no dependencies
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var docEl = document.documentElement;

  /* ---------------------------------------------------------
     1. sticky header + scroll progress + hero parallax
     --------------------------------------------------------- */
  var header = document.getElementById('siteHeader');
  var progressBar = document.getElementById('progressBar');
  var heroImage = document.getElementById('heroImage');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-stuck', y > 24);
    }

    if (progressBar) {
      var max = docEl.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
    }

    if (heroImage && !reduceMotion && y < window.innerHeight * 1.2) {
      var shift = Math.min(y * 0.14, 60);
      heroImage.style.setProperty('--py', shift.toFixed(1) + 'px');
    }

    ticking = false;
  }

  function requestScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScroll();

  /* ---------------------------------------------------------
     2. mobile navigation
     --------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setNav(false);
    });
  }

  /* ---------------------------------------------------------
     3. scroll reveal
     --------------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------------------------------------------------
     4. active nav link
     --------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__list a'));
  var sections = navLinks.map(function (link) {
    var id = link.getAttribute('href');
    return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
  });

  function markCurrent() {
    var pos = window.scrollY + window.innerHeight * 0.32;
    var active = -1;

    sections.forEach(function (section, i) {
      if (section && section.offsetTop <= pos) active = i;
    });

    navLinks.forEach(function (link, i) {
      link.classList.toggle('is-current', i === active);
    });
  }

  window.addEventListener('scroll', function () {
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(markCurrent);
    } else {
      markCurrent();
    }
  }, { passive: true });
  markCurrent();

  /* ---------------------------------------------------------
     5. tabs
     --------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (wrap) {
    var tabs = Array.prototype.slice.call(wrap.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function select(index) {
      tabs.forEach(function (tab, i) {
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        var on = i === index;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
        if (panel) {
          panel.classList.toggle('is-active', on);
          if (on) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', '');
          }
        }
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i); });

      tab.addEventListener('keydown', function (e) {
        var next = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next > -1) {
          e.preventDefault();
          select(next);
          tabs[next].focus();
        }
      });
    });
  });

  /* ---------------------------------------------------------
     6. modals
     --------------------------------------------------------- */
  var modals = Array.prototype.slice.call(document.querySelectorAll('.modal'));
  var lastFocused = null;
  var openModal = null;

  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function modalFocusables(panel) {
    return Array.prototype.slice.call(panel.querySelectorAll(FOCUSABLE)).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function showModal(modal, trigger) {
    if (!modal) return;
    lastFocused = trigger || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    openModal = modal;

    var panel = modal.querySelector('.modal__panel');
    var closeBtn = modal.querySelector('.modal__close');
    if (panel) panel.scrollTop = 0;
    if (closeBtn) {
      window.setTimeout(function () { closeBtn.focus(); }, 30);
    }
  }

  function hideModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (openModal === modal) openModal = null;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-modal]');
    if (opener) {
      e.preventDefault();
      showModal(document.getElementById(opener.getAttribute('data-modal')), opener);
      return;
    }

    var closer = e.target.closest('[data-close]');
    if (closer) {
      var modal = closer.closest('.modal');
      if (modal) hideModal(modal);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!openModal) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      hideModal(openModal);
      return;
    }

    if (e.key === 'Tab') {
      var panel = openModal.querySelector('.modal__panel');
      if (!panel) return;
      var items = modalFocusables(panel);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  modals.forEach(function (modal) {
    modal.setAttribute('aria-hidden', 'true');
  });

  /* ---------------------------------------------------------
     7. copy to clipboard + toast
     --------------------------------------------------------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-on');
    }, 2000);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';

      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () {
          showToast('복사되었습니다 — ' + value);
        }).catch(function () {
          showToast(legacyCopy(value) ? '복사되었습니다 — ' + value : '복사에 실패했습니다');
        });
      } else {
        showToast(legacyCopy(value) ? '복사되었습니다 — ' + value : '복사에 실패했습니다');
      }
    });
  });

  /* ---------------------------------------------------------
     8. misc
     --------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // mark images that failed to load (helps QA, keeps console clean)
  Array.prototype.forEach.call(document.images, function (img) {
    img.addEventListener('error', function () {
      img.setAttribute('data-broken', 'true');
    });
  });
})();
