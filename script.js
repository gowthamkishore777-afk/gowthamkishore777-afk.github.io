/* ============================================================
   GOWTHAM KISHORE S — PORTFOLIO JAVASCRIPT
   ============================================================
   TABLE OF CONTENTS
   1.  Utility Helpers
   2.  Navbar: Sticky Style + Active Link + Mobile Menu
   3.  Scroll Progress Bar
   4.  Typing Animation (Hero Role)
   5.  Scroll Reveal Animations (IntersectionObserver)
   6.  Animated Statistic Counters
   7.  Animated Skill Progress Bars
   8.  Mouse Parallax Effect (Hero)
   9.  Floating Particles Generator
   10. Custom Animated Cursor
   11. Back To Top Button
   12. Contact Form Validation
   13. Footer Current Year
   14. Init
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     1. UTILITY HELPERS
     ============================================================ */

  /**
   * Shorthand for document.querySelector
   * @param {string} selector
   * @param {ParentNode} [scope]
   */
  const qs = (selector, scope = document) => scope.querySelector(selector);

  /**
   * Shorthand for document.querySelectorAll, returned as a real array
   * @param {string} selector
   * @param {ParentNode} [scope]
   */
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /**
   * Simple debounce so scroll/resize handlers don't fire excessively.
   * @param {Function} fn
   * @param {number} delay
   */
  function debounce(fn, delay = 16) {
    let timer = null;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /* Checks if the user has requested reduced motion at the OS level */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ============================================================
     2. NAVBAR: STICKY STYLE + ACTIVE LINK + MOBILE MENU
     ============================================================ */
  function initNavbar() {
    const navbar = qs('#navbar');
    const hamburger = qs('#hamburger');
    const navLinks = qs('#navLinks');
    const links = qsa('.nav-link');
    const sections = qsa('section[id]');

    // Add/remove "scrolled" style once the user scrolls past 60px
    function handleNavbarStyle() {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Toggle the mobile hamburger menu open/closed
    function toggleMenu() {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);

    // Close mobile menu whenever a nav link is clicked
    links.forEach((link) => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
          toggleMenu();
        }
      });
    });

    // Highlight the nav link for the section currently in the viewport
    function updateActiveLink() {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      let currentSectionId = sections[0] ? sections[0].id : '';
      sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
          currentSectionId = section.id;
        }
      });

      links.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === currentSectionId);
      });
    }

    window.addEventListener('scroll', debounce(() => {
      handleNavbarStyle();
      updateActiveLink();
    }, 10));

    // Run once on load in case the page is refreshed mid-scroll
    handleNavbarStyle();
    updateActiveLink();
  }


  /* ============================================================
     3. SCROLL PROGRESS BAR
     ============================================================ */
  function initScrollProgress() {
    const progressBar = qs('#scrollProgress');

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }

    window.addEventListener('scroll', debounce(updateProgress, 10));
    updateProgress();
  }


  /* ============================================================
     4. TYPING ANIMATION (HERO ROLE)
     ============================================================ */
  function initTypingAnimation() {
    const el = qs('#typedText');
    if (!el) return;

    const phrases = [
      'Computer Science Student',
      'AI & Machine Learning Enthusiast',
      'Computer Vision Explorer',
      'Software Developer'
    ];

    // If the user prefers reduced motion, just show the first phrase statically
    if (prefersReducedMotion) {
      el.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const TYPE_SPEED = 80;
    const DELETE_SPEED = 40;
    const PAUSE_AFTER_TYPE = 1600;
    const PAUSE_AFTER_DELETE = 400;

    function tick() {
      const currentPhrase = phrases[phraseIndex];

      if (!isDeleting) {
        charIndex++;
        el.textContent = currentPhrase.substring(0, charIndex);

        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          setTimeout(tick, PAUSE_AFTER_TYPE);
          return;
        }
      } else {
        charIndex--;
        el.textContent = currentPhrase.substring(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, PAUSE_AFTER_DELETE);
          return;
        }
      }

      setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
    }

    tick();
  }


  /* ============================================================
     5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ============================================================
     Any element with .reveal, .fade-up, .fade-left, .fade-right,
     or .zoom-in gets an ".in-view" class added once it scrolls
     into the viewport, which triggers the CSS transition defined
     in style.css. Using IntersectionObserver instead of a scroll
     listener keeps this smooth and lightweight (60 FPS friendly).
     ============================================================ */
  function initScrollReveal() {
    const revealSelectors = '.reveal, .fade-up, .fade-left, .fade-right, .zoom-in';
    const revealEls = qsa(revealSelectors);

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      // Fallback: show everything immediately
      revealEls.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target); // Animate once, then stop observing
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }


  /* ============================================================
     6. ANIMATED STATISTIC COUNTERS
     ============================================================ */
  function initStatCounters() {
    const counters = qsa('.stat-number');
    if (!counters.length) return;

    function animateCounter(el) {
      const target = parseInt(el.dataset.target, 10) || 0;
      const duration = 1500; // total animation time in ms
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out for a natural deceleration towards the target number
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target;
        }
      }

      requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }


  /* ============================================================
     7. ANIMATED SKILL PROGRESS BARS
     ============================================================ */
  function initSkillBars() {
    const bars = qsa('.progress-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.dataset.width || 0;
            // Slight delay so the reveal animation and bar fill feel choreographed
            setTimeout(() => {
              bar.style.width = width + '%';
            }, 200);
            obs.unobserve(bar);
          }
        });
      },
      { threshold: 0.4 }
    );

    bars.forEach((bar) => observer.observe(bar));
  }


  /* ============================================================
     8. MOUSE PARALLAX EFFECT (HERO)
     ============================================================ */
  function initMouseParallax() {
    const hero = qs('#hero');
    const shapes = qsa('.shape');
    if (!hero || !shapes.length || prefersReducedMotion) return;

    // Only enable on devices with a real mouse (skip touch devices)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    hero.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const xRatio = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const yRatio = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1

      shapes.forEach((shape, i) => {
        const depth = (i + 1) * 8; // Different depth per shape for a parallax feel
        shape.style.transform = `translate(${xRatio * depth}px, ${yRatio * depth}px)`;
      });
    });
  }


  /* ============================================================
     9. FLOATING PARTICLES GENERATOR
     ============================================================ */
  function initParticles() {
    const container = qs('#particles');
    if (!container || prefersReducedMotion) return;

    const PARTICLE_COUNT = 30;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const particle = document.createElement('span');
      particle.className = 'particle';

      const size = Math.random() * 3 + 2; // 2px - 5px
      const left = Math.random() * 100; // percentage across the hero
      const duration = Math.random() * 10 + 8; // 8s - 18s
      const delay = Math.random() * 10; // stagger the start times

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;

      container.appendChild(particle);
    }
  }


  /* ============================================================
     10. CUSTOM ANIMATED CURSOR
     ============================================================ */
  function initCustomCursor() {
    // Only enable on devices with a real mouse pointer
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (prefersReducedMotion) return;

    const cursor = qs('#customCursor');
    const dot = qs('#customCursorDot');
    if (!cursor || !dot) return;

    document.body.classList.add('cursor-ready');

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    // Smoothly interpolate the outer ring toward the mouse position (trailing effect)
    function animate() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      requestAnimationFrame(animate);
    }
    animate();

    // Enlarge the cursor when hovering interactive elements
    const interactiveEls = qsa('a, button, input, textarea, .skill-card, .project-card, .stat-card');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
  }


  /* ============================================================
     11. BACK TO TOP BUTTON
     ============================================================ */
  function initBackToTop() {
    const btn = qs('#backToTop');
    if (!btn) return;

    function toggleVisibility() {
      btn.classList.toggle('visible', window.scrollY > 500);
    }

    window.addEventListener('scroll', debounce(toggleVisibility, 10));
    toggleVisibility();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }


  /* ============================================================
     12. CONTACT FORM VALIDATION
     ============================================================
     This demo form validates on the client side and shows a
     success message. Since there is no backend connected, it
     does not actually send an email — hook this up to your own
     backend or a service like Formspree/EmailJS to make it live.
     ============================================================ */
  function initContactForm() {
    const form = qs('#contactForm');
    if (!form) return;

    const successMsg = qs('#formSuccess');

    const fields = {
      name: { input: qs('#name'), error: qs('#nameError') },
      email: { input: qs('#email'), error: qs('#emailError') },
      subject: { input: qs('#subject'), error: qs('#subjectError') },
      message: { input: qs('#message'), error: qs('#messageError') }
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldError(field, message) {
      field.input.closest('.form-group').classList.toggle('invalid', Boolean(message));
      field.error.textContent = message || '';
    }

    function validateField(key) {
      const field = fields[key];
      const value = field.input.value.trim();

      if (!value) {
        setFieldError(field, 'This field is required.');
        return false;
      }

      if (key === 'email' && !emailRegex.test(value)) {
        setFieldError(field, 'Please enter a valid email address.');
        return false;
      }

      setFieldError(field, '');
      return true;
    }

    // Validate a field as soon as the user leaves it
    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener('blur', () => validateField(key));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const isValid = results.every(Boolean);

      if (!isValid) {
        successMsg.textContent = '';
        return;
      }

      // Send the message to Formspree, which emails it to me
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      successMsg.style.color = '';
      successMsg.textContent = 'Sending...';

      fetch('https://formspree.io/f/xkjbgvzr', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then((response) => {
          if (!response.ok) throw new Error('Request failed');
          successMsg.textContent = "Thanks! Your message has been sent. I'll get back to you soon.";
          form.reset();
        })
        .catch(() => {
          successMsg.style.color = '#8A2515';
          successMsg.textContent = 'Sorry, something went wrong. Please email me directly at gowthamkishore777@gmail.com.';
        })
        .finally(() => {
          submitBtn.disabled = false;
          setTimeout(() => {
            successMsg.textContent = '';
          }, 6000);
        });
    });
  }


  /* ============================================================
     13. FOOTER CURRENT YEAR
     ============================================================ */
  function initFooterYear() {
    const yearEl = qs('#currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }


  /* ============================================================
     14. INIT — run everything once the DOM is ready
     ============================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollProgress();
    initTypingAnimation();
    initScrollReveal();
    initStatCounters();
    initSkillBars();
    initMouseParallax();
    initParticles();
    initCustomCursor();
    initBackToTop();
    initContactForm();
    initFooterYear();
  });
})();
