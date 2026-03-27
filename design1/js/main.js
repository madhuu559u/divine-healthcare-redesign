/* ============================================
   DESIGN 1: ELEGANCE — Main JavaScript
   Divine Healthcare Services
   ============================================ */

(function () {
  'use strict';

  /* ---------- PRELOADER ---------- */
  function initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('loaded');
      }, 600);
    });

    // Fallback: hide after 3s even if load doesn't fire
    setTimeout(function () {
      if (preloader && !preloader.classList.contains('loaded')) {
        preloader.classList.add('loaded');
      }
    }, 3000);
  }

  /* ---------- STICKY HEADER ---------- */
  function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  /* ---------- MOBILE NAV ---------- */
  function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const overlay = document.querySelector('.mobile-nav-overlay');

    if (!hamburger || !navLinks) return;

    function toggleNav() {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      if (overlay) overlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    }

    function closeNav() {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleNav);

    if (overlay) {
      overlay.addEventListener('click', closeNav);
    }

    // Close nav when clicking a link
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    // Close on escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeNav();
      }
    });
  }

  /* ---------- ACTIVE NAV LINK ---------- */
  function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a:not(.btn)');

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ---------- HERO WORD-BY-WORD REVEAL ---------- */
  function initHeroReveal() {
    const heroTitle = document.querySelector('.hero h1');
    if (!heroTitle) return;

    const words = heroTitle.querySelectorAll('.word');
    words.forEach(function (word, index) {
      word.style.animationDelay = (index * 0.08 + 0.3) + 's';
    });
  }

  /* ---------- PARALLAX (Hero background) ---------- */
  function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    // Only on larger screens
    if (window.innerWidth < 768) return;

    window.addEventListener('scroll', function () {
      const scrolled = window.pageYOffset;
      const heroHeight = document.querySelector('.hero').offsetHeight;
      if (scrolled < heroHeight) {
        heroBg.style.transform = 'translateY(' + (scrolled * 0.35) + 'px)';
      }
    }, { passive: true });
  }

  /* ---------- SCROLL REVEAL (IntersectionObserver) ---------- */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all
      elements.forEach(function (el) {
        el.classList.add('revealed');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- TESTIMONIAL CAROUSEL ---------- */
  function initTestimonialCarousel() {
    var track = document.querySelector('.testimonial-track');
    var dots = document.querySelectorAll('.testimonial-dot');
    if (!track || !dots.length) return;

    var currentSlide = 0;
    var totalSlides = track.children.length;
    var autoplayInterval;

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;
      currentSlide = index;
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i);
        resetAutoplay();
      });
    });

    function startAutoplay() {
      autoplayInterval = setInterval(function () {
        goToSlide(currentSlide + 1);
      }, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }

    goToSlide(0);
    startAutoplay();

    // Pause on hover
    var carousel = document.querySelector('.testimonials-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', function () {
        clearInterval(autoplayInterval);
      });
      carousel.addEventListener('mouseleave', function () {
        startAutoplay();
      });
    }

    // Touch swipe
    var startX = 0;
    var endX = 0;
    if (carousel) {
      carousel.addEventListener('touchstart', function (e) {
        startX = e.changedTouches[0].screenX;
      }, { passive: true });

      carousel.addEventListener('touchend', function (e) {
        endX = e.changedTouches[0].screenX;
        var diff = startX - endX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            goToSlide(currentSlide + 1);
          } else {
            goToSlide(currentSlide - 1);
          }
          resetAutoplay();
        }
      }, { passive: true });
    }
  }

  /* ---------- FAQ ACCORDION ---------- */
  function initFaqAccordion() {
    var questions = document.querySelectorAll('.faq-question');
    if (!questions.length) return;

    questions.forEach(function (question) {
      question.addEventListener('click', function () {
        var item = this.closest('.faq-item');
        var answer = item.querySelector('.faq-answer');
        var isActive = item.classList.contains('active');

        // Close all others
        document.querySelectorAll('.faq-item.active').forEach(function (activeItem) {
          if (activeItem !== item) {
            activeItem.classList.remove('active');
            activeItem.querySelector('.faq-answer').style.maxHeight = null;
          }
        });

        // Toggle current
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* ---------- COUNTER ANIMATION ---------- */
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function (counter) {
        counter.textContent = counter.getAttribute('data-count');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });

    function animateCounter(el) {
      var target = el.getAttribute('data-count');
      var suffix = target.replace(/[0-9]/g, '');
      var number = parseInt(target);
      var current = 0;
      var increment = Math.max(1, Math.floor(number / 50));
      var duration = 1500;
      var stepTime = duration / (number / increment);

      var timer = setInterval(function () {
        current += increment;
        if (current >= number) {
          current = number;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, stepTime);
    }
  }

  /* ---------- CONTACT FORM VALIDATION ---------- */
  function initFormValidation() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var formEl = form;
    var successEl = document.querySelector('.form-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var isValid = true;

      // Clear previous errors
      form.querySelectorAll('.form-error').forEach(function (err) {
        err.style.display = 'none';
      });
      form.querySelectorAll('.error').forEach(function (field) {
        field.classList.remove('error');
      });

      // Validate name
      var name = form.querySelector('#name');
      if (name && name.value.trim().length < 2) {
        showError(name, 'Please enter your full name.');
        isValid = false;
      }

      // Validate email
      var email = form.querySelector('#email');
      if (email) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
          showError(email, 'Please enter a valid email address.');
          isValid = false;
        }
      }

      // Validate phone
      var phone = form.querySelector('#phone');
      if (phone) {
        var phoneVal = phone.value.replace(/[\s\-\(\)]/g, '');
        if (phoneVal.length < 7) {
          showError(phone, 'Please enter a valid phone number.');
          isValid = false;
        }
      }

      // Validate message
      var message = form.querySelector('#message');
      if (message && message.value.trim().length < 10) {
        showError(message, 'Please enter at least 10 characters.');
        isValid = false;
      }

      if (isValid) {
        // Show success
        formEl.style.display = 'none';
        if (successEl) {
          successEl.classList.add('show');
        }
      }
    });

    function showError(field, msg) {
      field.classList.add('error');
      var errorEl = field.parentNode.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
      }
    }

    // Clear error on input
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        this.classList.remove('error');
        var errorEl = this.parentNode.querySelector('.form-error');
        if (errorEl) errorEl.style.display = 'none';
      });
    });
  }

  /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#') return;

        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          var headerHeight = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
          var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /* ---------- BACK TO TOP ---------- */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- LOGO IMAGE FALLBACK ---------- */
  function initLogoFallback() {
    var logoImgs = document.querySelectorAll('.logo img');
    logoImgs.forEach(function (img) {
      img.addEventListener('error', function () {
        this.style.display = 'none';
      });
    });
  }

  /* ---------- LAZY LOADING IMAGES ---------- */
  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
      // Browser supports native lazy loading
      return;
    }

    // Fallback with IntersectionObserver
    var lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if (!lazyImages.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function (img) {
      observer.observe(img);
    });
  }

  /* ---------- INITIALIZE ALL ---------- */
  function init() {
    initPreloader();
    initStickyHeader();
    initMobileNav();
    setActiveNavLink();
    initHeroReveal();
    initParallax();
    initScrollReveal();
    initTestimonialCarousel();
    initFaqAccordion();
    initCounters();
    initFormValidation();
    initSmoothScroll();
    initBackToTop();
    initLogoFallback();
    initLazyLoading();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
