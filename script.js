/* ============================================================
   PORTFOLIO SCRIPT
   Author: [Your Name]
   Description: Handles theme toggle, language switcher,
                scroll animations, testimonial slider,
                project filtering, counters, and more.
   ============================================================ */

'use strict';

/* ============================================================
   1. DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initSkillBars();
  initProjectFilter();
  initTestimonialSlider();
  initCounters();
  initBackToTop();
  initContactForm();
  initActiveNavLinks();
});


/* ============================================================
   2. THEME TOGGLE (Dark / Light)
      Saves preference to localStorage.
   ============================================================ */
function initTheme() {
  const html       = document.documentElement;
  const themeBtn   = document.getElementById('theme-toggle');
  const themeIcon  = document.getElementById('theme-icon');

  // Load saved preference (default: dark)
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  themeBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    // Update icon
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    themeBtn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }
}


/* ============================================================
   3. LANGUAGE SWITCHER (English ↔ Arabic)
      Saves preference to localStorage.
      Switches all [data-en] / [data-ar] elements.
      Toggles dir="ltr" / dir="rtl" on <html>.
   ============================================================ */
function initLanguage() {
  const html      = document.documentElement;
  const langBtn   = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');

  // Load saved language (default: en)
  const savedLang = localStorage.getItem('portfolio-lang') || 'en';
  applyLanguage(savedLang);

  langBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-lang');
    const next    = current === 'en' ? 'ar' : 'en';
    applyLanguage(next);
    localStorage.setItem('portfolio-lang', next);
  });

  function applyLanguage(lang) {
    html.setAttribute('data-lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);

    // Update toggle label
    langLabel.textContent = lang === 'en' ? 'AR' : 'EN';

    // Swap all text content
    document.querySelectorAll('[data-en]').forEach(el => {
      const text = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (text) {
        // If element has children (e.g. <strong> inside), update only if it's a simple text node
        // For mixed content we set innerHTML only on pure text holders
        if (el.children.length === 0) {
          el.textContent = text;
        } else {
          // Only update if all children are inline/formatting elements
          el.innerHTML = text;
        }
      }
    });

    // Update placeholder attributes on inputs
    const placeholders = {
      name:    { en: '[Your Name]',         ar: '[اسمك]' },
      email:   { en: 'you@example.com',      ar: 'you@example.com' },
      subject: { en: 'Project Inquiry',      ar: 'استفسار عن مشروع' },
      message: { en: 'Tell me about your project…', ar: 'أخبرني عن مشروعك…' },
    };
    Object.entries(placeholders).forEach(([id, vals]) => {
      const el = document.getElementById(id);
      if (el) el.placeholder = lang === 'ar' ? vals.ar : vals.en;
    });
  }
}


/* ============================================================
   4. NAVBAR — Scroll Shadow + Active Link Highlighting
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

function initActiveNavLinks() {
  const sections  = document.querySelectorAll('main section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a, #mobile-menu a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(a => {
          const match = a.getAttribute('href') === `#${id}`;
          a.classList.toggle('active', match);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}


/* ============================================================
   5. MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });

  // Close on any link click
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}


/* ============================================================
   6. SCROLL-TRIGGERED REVEAL ANIMATIONS
      Uses IntersectionObserver to add .visible class.
   ============================================================ */
function initScrollAnimations() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  revealEls.forEach(el => observer.observe(el));
}


/* ============================================================
   7. SKILL BARS — Animate fill width on scroll
   ============================================================ */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width  = target.getAttribute('data-width') + '%';
        // Small delay so the bar is visible before animating
        setTimeout(() => { target.style.width = width; }, 150);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(fill => observer.observe(fill));
}


/* ============================================================
   8. PROJECT FILTER TABS
   ============================================================ */
function initProjectFilter() {
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show     = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}


/* ============================================================
   9. TESTIMONIAL SLIDER
      Supports prev / next buttons and dot indicators.
      Auto-advances every 5 seconds.
   ============================================================ */
function initTestimonialSlider() {
  const track    = document.getElementById('testimonial-track');
  const prevBtn  = document.getElementById('prev-btn');
  const nextBtn  = document.getElementById('next-btn');
  const dotsWrap = document.getElementById('slider-dots');

  if (!track) return;

  const cards     = track.querySelectorAll('.testimonial-card');
  const total     = cards.length;
  let   current   = 0;
  let   autoTimer = null;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className  = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('role', 'listitem');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(${current * -100}%)`;

    // RTL: flip direction
    if (document.documentElement.getAttribute('dir') === 'rtl') {
      track.style.transform = `translateX(${current * 100}%)`;
    }

    // Update dots
    dotsWrap.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Auto-advance
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }
  startAuto();

  // Pause on hover
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.parentElement.addEventListener('mouseleave', startAuto);

  // Touch swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAuto();
    }
  });
}


/* ============================================================
   10. ANIMATED COUNTERS
       Counts up to [data-count] when visible.
   ============================================================ */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el      = entry.target;
      const target  = parseInt(el.getAttribute('data-count'), 10);
      const dur     = 1600; // ms
      const step    = target / (dur / 16); // ~60fps
      let   current = 0;

      const tick = () => {
        current += step;
        if (current >= target) {
          el.textContent = target;
        } else {
          el.textContent = Math.floor(current);
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}


/* ============================================================
   11. BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   12. CONTACT FORM — Basic Client-side Validation
       (No backend; integrate Formspree or similar for sending)
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value.trim();
    const message = form.querySelector('#message').value.trim();
    const lang    = document.documentElement.getAttribute('data-lang');

    // Simple validation
    if (!name || !email || !subject || !message) {
      showFormMessage(
        lang === 'ar' ? 'يرجى ملء جميع الحقول.' : 'Please fill in all fields.',
        'error'
      );
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage(
        lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.',
        'error'
      );
      return;
    }

    // Simulate success (replace with actual fetch/Formspree call)
    showFormMessage(
      lang === 'ar'
        ? '✓ تم إرسال رسالتك! سأعود إليك قريباً.'
        : '✓ Message sent! I\'ll get back to you shortly.',
      'success'
    );
    form.reset();
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormMessage(text, type) {
    // Remove any existing message
    const existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    const msg = document.createElement('p');
    msg.className = 'form-message';
    msg.textContent = text;
    msg.style.cssText = `
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      text-align: center;
      background: ${type === 'success' ? 'rgba(108,99,255,0.12)' : 'rgba(255,80,80,0.1)'};
      color: ${type === 'success' ? 'var(--accent-light)' : '#ff6060'};
      border: 1px solid ${type === 'success' ? 'var(--border-accent)' : 'rgba(255,80,80,0.3)'};
      margin-top: 0.5rem;
    `;

    form.appendChild(msg);

    // Auto-remove after 5 seconds
    setTimeout(() => msg.remove(), 5000);
  }
}


/* ============================================================
   13. SMOOTH SCROLL FOR ALL ANCHOR LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id     = this.getAttribute('href');
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar').offsetHeight;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
