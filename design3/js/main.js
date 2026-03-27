/* ==========================================================================
   DESIGN 3 — "SERENITY" — Main JavaScript
   Divine Healthcare Services
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Preloader ---------- */
  function initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('fade-out');
        setTimeout(function () {
          preloader.style.display = 'none';
        }, 600);
      }, 400);
    });

    // Fallback: hide after 3s even if load event is slow
    setTimeout(function () {
      if (preloader && !preloader.classList.contains('fade-out')) {
        preloader.classList.add('fade-out');
        setTimeout(function () {
          preloader.style.display = 'none';
        }, 600);
      }
    }, 3000);
  }

  /* ---------- Sticky Header ---------- */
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

  /* ---------- Mobile Navigation ---------- */
  function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.mobile-nav-overlay');

    if (!hamburger || !mobileNav) return;

    function openNav() {
      hamburger.classList.add('active');
      mobileNav.classList.add('active');
      if (overlay) overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeNav() {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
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
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    // Close on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        closeNav();
      }
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (revealElements.length === 0) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Hero Entrance Animation ---------- */
  function initHeroAnimation() {
    var hero = document.querySelector('.hero');
    if (!hero) return;

    var badge = hero.querySelector('.hero-badge');
    var h1 = hero.querySelector('h1');
    var subtitle = hero.querySelector('.hero-subtitle');
    var buttons = hero.querySelector('.hero-buttons');

    var elements = [badge, h1, subtitle, buttons].filter(Boolean);

    window.addEventListener('load', function () {
      elements.forEach(function (el, i) {
        setTimeout(function () {
          el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 300 + i * 200);
      });
    });
  }

  /* ---------- Testimonial Slider ---------- */
  function initTestimonialSlider() {
    var track = document.querySelector('.testimonial-track');
    var dots = document.querySelectorAll('.testimonial-dot');
    var prevBtn = document.querySelector('.testimonial-arrow-prev');
    var nextBtn = document.querySelector('.testimonial-arrow-next');

    if (!track || dots.length === 0) return;

    var slides = track.querySelectorAll('.testimonial-slide');
    var currentIndex = 0;
    var totalSlides = slides.length;
    var autoPlayInterval;

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;
      currentIndex = index;

      track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';

      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
      }
    }

    // Dot navigation
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i);
        startAutoPlay();
      });
    });

    // Arrow navigation
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prevSlide();
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextSlide();
        startAutoPlay();
      });
    }

    // Touch/swipe support
    var touchStartX = 0;
    var touchEndX = 0;

    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoPlay();
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
      startAutoPlay();
    }, { passive: true });

    // Initialize
    goToSlide(0);
    startAutoPlay();

    // Pause on hover
    var sliderContainer = document.querySelector('.testimonial-slider');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', stopAutoPlay);
      sliderContainer.addEventListener('mouseleave', startAutoPlay);
    }
  }

  /* ---------- Contact Form Validation ---------- */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var formContainer = form.closest('.contact-form') || form.parentElement;
    var successEl = document.querySelector('.form-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var isValid = true;

      // Reset errors
      form.querySelectorAll('.form-control').forEach(function (input) {
        input.classList.remove('error');
      });
      form.querySelectorAll('.form-error').forEach(function (err) {
        err.style.display = 'none';
      });

      // Validate required fields
      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var phone = form.querySelector('#phone');
      var message = form.querySelector('#message');

      if (name && name.value.trim().length < 2) {
        showError(name, 'Please enter your full name.');
        isValid = false;
      }

      if (email) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
          showError(email, 'Please enter a valid email address.');
          isValid = false;
        }
      }

      if (phone) {
        var phoneVal = phone.value.trim().replace(/[\s\-\(\)\.]/g, '');
        if (phoneVal.length < 7) {
          showError(phone, 'Please enter a valid phone number.');
          isValid = false;
        }
      }

      if (message && message.value.trim().length < 10) {
        showError(message, 'Please enter at least 10 characters.');
        isValid = false;
      }

      if (isValid) {
        // Show success
        form.style.display = 'none';
        if (formContainer.querySelector('h3')) {
          formContainer.querySelector('h3').style.display = 'none';
        }
        if (formContainer.querySelector(':scope > p')) {
          formContainer.querySelector(':scope > p').style.display = 'none';
        }

        if (successEl) {
          successEl.classList.add('show');
        }
      }
    });

    // Live validation on blur
    form.querySelectorAll('.form-control').forEach(function (input) {
      input.addEventListener('blur', function () {
        if (input.classList.contains('error')) {
          input.classList.remove('error');
          var errorEl = input.parentElement.querySelector('.form-error');
          if (errorEl) errorEl.style.display = 'none';
        }
      });

      // Focus animation
      input.addEventListener('focus', function () {
        input.parentElement.classList.add('focused');
      });

      input.addEventListener('blur', function () {
        input.parentElement.classList.remove('focused');
      });
    });

    function showError(input, message) {
      input.classList.add('error');
      var errorEl = input.parentElement.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
      }
    }
  }

  /* ---------- Back to Top ---------- */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '#!') return;

        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var headerHeight = document.querySelector('.header')
            ? document.querySelector('.header').offsetHeight
            : 0;
          var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ---------- Count-up Animation ---------- */
  function initCountUp() {
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length === 0) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          var suffix = el.getAttribute('data-suffix') || '';
          var duration = 2000;
          var start = 0;
          var startTime = null;

          function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease-out cubic
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.floor(eased * target);
            el.textContent = current + suffix;

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              el.textContent = target + suffix;
            }
          }

          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /* ---------- Image Lazy Loading (native fallback) ---------- */
  function initLazyLoad() {
    if ('loading' in HTMLImageElement.prototype) {
      // Browser supports native lazy loading
      document.querySelectorAll('img[data-src]').forEach(function (img) {
        img.src = img.dataset.src;
        img.loading = 'lazy';
      });
    } else {
      // Fallback with IntersectionObserver
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            img.src = img.dataset.src;
            observer.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(function (img) {
        observer.observe(img);
      });
    }
  }

  /* ---------- Active Nav Link Highlighting ---------- */
  function initActiveNav() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;
      var linkPage = href.split('/').pop();

      if (linkPage === currentPage) {
        link.classList.add('active');
      } else if (currentPage === '' && linkPage === 'index.html') {
        link.classList.add('active');
      }
    });
  }

  /* ---------- Phone number formatting on hover ---------- */
  function initPhoneLinks() {
    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
      link.setAttribute('aria-label', 'Call ' + link.textContent.trim());
    });

    document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
      link.setAttribute('aria-label', 'Email ' + link.textContent.trim());
    });
  }

  /* ---------- Initialize Everything ---------- */
  function init() {
    initPreloader();
    initStickyHeader();
    initMobileNav();
    initHeroAnimation();
    initScrollReveal();
    initTestimonialSlider();
    initContactForm();
    initBackToTop();
    initSmoothScroll();
    initCountUp();
    initLazyLoad();
    initActiveNav();
    initPhoneLinks();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
