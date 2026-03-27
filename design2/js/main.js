/* ============================================
   DIVINE HEALTHCARE SERVICES — DESIGN 2: VITALITY
   Main JavaScript
   ============================================ */

(function () {
  'use strict';

  /* ==========================================================
     PRELOADER
     ========================================================== */
  function initPreloader() {
    var preloader = document.querySelector('.preloader');
    if (!preloader) return;
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('loaded');
      }, 600);
    });
    // Fallback: hide after 4 seconds no matter what
    setTimeout(function () {
      preloader.classList.add('loaded');
    }, 4000);
  }

  /* ==========================================================
     STICKY HEADER
     ========================================================== */
  function initStickyHeader() {
    var header = document.querySelector('.header');
    if (!header) return;
    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  /* ==========================================================
     MOBILE NAVIGATION
     ========================================================== */
  function initMobileNav() {
    var hamburger = document.querySelector('.hamburger');
    var mobileNav = document.querySelector('.mobile-nav');
    var overlay = document.querySelector('.mobile-nav-overlay');
    if (!hamburger || !mobileNav) return;

    function openNav() {
      hamburger.classList.add('active');
      mobileNav.classList.add('active');
      if (overlay) overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      hamburger.setAttribute('aria-expanded', 'true');
    }

    function closeNav() {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', function () {
      if (mobileNav.classList.contains('active')) {
        closeNav();
      } else {
        openNav();
      }
    });

    if (overlay) {
      overlay.addEventListener('click', closeNav);
    }

    // Close on link click
    var mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        closeNav();
      }
    });
  }

  /* ==========================================================
     STICKY "BOOK NOW" BAR
     ========================================================== */
  function initStickyBar() {
    var stickyBar = document.querySelector('.sticky-bar');
    if (!stickyBar) return;
    var showThreshold = 600;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > showThreshold) {
        stickyBar.classList.add('visible');
        document.body.classList.add('sticky-visible');
      } else {
        stickyBar.classList.remove('visible');
        document.body.classList.remove('sticky-visible');
      }
    }, { passive: true });
  }

  /* ==========================================================
     SCROLL REVEAL ANIMATIONS
     ========================================================== */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (revealElements.length === 0) return;

    // Check if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealElements.forEach(function (el) {
        el.classList.add('revealed');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ==========================================================
     COUNT-UP ANIMATION FOR STATS
     ========================================================== */
  function initCountUp() {
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length === 0) return;

    function animateCount(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var prefix = el.getAttribute('data-prefix') || '';
      var duration = 2000;
      var startTime = null;

      function step(currentTime) {
        if (!startTime) startTime = currentTime;
        var progress = Math.min((currentTime - startTime) / duration, 1);
        // Ease out cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(eased * target);
        el.textContent = prefix + current.toLocaleString() + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = prefix + target.toLocaleString() + suffix;
        }
      }

      requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /* ==========================================================
     SERVICE EXPLORER TABS
     ========================================================== */
  function initServiceTabs() {
    var tabs = document.querySelectorAll('.services-tab');
    var panels = document.querySelectorAll('.service-panel');
    if (tabs.length === 0 || panels.length === 0) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-target');

        // Remove active from all tabs and panels
        tabs.forEach(function (t) { t.classList.remove('active'); });
        panels.forEach(function (p) { p.classList.remove('active'); });

        // Set active
        tab.classList.add('active');
        var panel = document.getElementById(target);
        if (panel) panel.classList.add('active');
      });
    });
  }

  /* ==========================================================
     FAQ ACCORDION
     ========================================================== */
  function initFAQ() {
    var faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(function (item) {
      var question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', function () {
        var isOpen = item.classList.contains('active');

        // Close all
        faqItems.forEach(function (faq) {
          faq.classList.remove('active');
          var answer = faq.querySelector('.faq-answer');
          if (answer) answer.style.maxHeight = null;
        });

        // Open clicked (if it was closed)
        if (!isOpen) {
          item.classList.add('active');
          var answer = item.querySelector('.faq-answer');
          if (answer) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
          }
        }
      });
    });
  }

  /* ==========================================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ========================================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          var headerOffset = 80;
          var elementPosition = target.getBoundingClientRect().top;
          var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /* ==========================================================
     CONTACT FORM VALIDATION
     ========================================================== */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var formElement = form;
    var successEl = document.querySelector('.form-success');

    formElement.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;

      // Clear previous errors
      formElement.querySelectorAll('.form-group').forEach(function (group) {
        group.classList.remove('has-error');
      });

      // Validate required fields
      var requiredFields = formElement.querySelectorAll('[required]');
      requiredFields.forEach(function (field) {
        var group = field.closest('.form-group');
        if (!field.value.trim()) {
          if (group) group.classList.add('has-error');
          isValid = false;
        }
      });

      // Validate email format
      var emailField = formElement.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
          var emailGroup = emailField.closest('.form-group');
          if (emailGroup) emailGroup.classList.add('has-error');
          isValid = false;
        }
      }

      // Validate phone format (basic)
      var phoneField = formElement.querySelector('input[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        var phoneClean = phoneField.value.replace(/[\s\-\(\)\.]/g, '');
        if (phoneClean.length < 10) {
          var phoneGroup = phoneField.closest('.form-group');
          if (phoneGroup) phoneGroup.classList.add('has-error');
          isValid = false;
        }
      }

      if (isValid) {
        // Show success
        var submitBtn = formElement.querySelector('.form-submit-btn');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        }

        // Simulate submission delay
        setTimeout(function () {
          formElement.style.display = 'none';
          if (successEl) successEl.classList.add('show');
        }, 1500);
      }
    });

    // Real-time validation: remove error on input
    formElement.querySelectorAll('.form-control').forEach(function (field) {
      field.addEventListener('input', function () {
        var group = field.closest('.form-group');
        if (group) group.classList.remove('has-error');
      });
    });
  }

  /* ==========================================================
     ACTIVE NAV LINK HIGHLIGHT
     ========================================================== */
  function initActiveNav() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    var navLinks = document.querySelectorAll('.nav-links a:not(.btn-primary), .mobile-nav a:not(.btn-primary)');
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ==========================================================
     MAGNETIC HOVER EFFECT ON BUTTONS
     ========================================================== */
  function initMagneticButtons() {
    // Only on non-touch devices
    if ('ontouchstart' in window) return;

    var buttons = document.querySelectorAll('.btn-primary, .btn-accent');
    buttons.forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + x * 0.15 + 'px, ' + y * 0.15 + 'px)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  /* ==========================================================
     WHATSAPP BUTTON PULSE
     ========================================================== */
  function initWhatsAppPulse() {
    var waBtn = document.querySelector('.whatsapp-float');
    if (!waBtn) return;
    // Add a subtle pulse every few seconds
    setInterval(function () {
      waBtn.style.transform = 'scale(1.1)';
      setTimeout(function () {
        waBtn.style.transform = '';
      }, 300);
    }, 5000);
  }

  /* ==========================================================
     INITIALIZE EVERYTHING
     ========================================================== */
  function init() {
    initPreloader();
    initStickyHeader();
    initMobileNav();
    initStickyBar();
    initSmoothScroll();
    initScrollReveal();
    initCountUp();
    initServiceTabs();
    initFAQ();
    initContactForm();
    initActiveNav();
    initMagneticButtons();
    initWhatsAppPulse();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
