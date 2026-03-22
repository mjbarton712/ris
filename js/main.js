/* =============================================
   RIS Ltd. – Main JavaScript
   Retail Inventory Services, Ltd.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const iconMap = {
    '🏪': 'store',
    '💊': 'pill',
    '⛽': 'fuel',
    '🍷': 'wine',
    '🎯': 'target',
    '⚡': 'zap',
    '🤝': 'handshake',
    '📍': 'map-pin',
    '📋': 'clipboard-list',
    '🌱': 'sprout',
    '⚖️': 'scale',
    '🌍': 'globe',
    '⭐': 'star',
    '💬': 'message-square',
    '🏆': 'trophy',
    '📊': 'bar-chart-3',
    '📅': 'calendar',
    '⏰': 'alarm-clock',
    '📉': 'trending-down',
    '💰': 'dollar-sign',
    '💵': 'banknote',
    '🕐': 'clock-3',
    '📈': 'trending-up',
    '🏅': 'medal'
  };

  const iconSelectors = [
    '.hero-card .icon',
    '.service-icon',
    '.wcard-icon',
    '.overview-card .icon',
    '.service-detail-icon',
    '.service-visual .big-icon',
    '.value-card .icon',
    '.team-val .icon',
    '.aff-icon',
    '.perk-icon',
    '.office-card .office-icon'
  ];

  const replaceEmojiIcons = () => {
    iconSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((node) => {
        const iconName = iconMap[node.textContent.trim()];
        if (!iconName) return;
        node.textContent = '';
        node.setAttribute('aria-hidden', 'true');
        const iconElement = document.createElement('i');
        iconElement.setAttribute('data-lucide', iconName);
        node.appendChild(iconElement);
      });
    });
  };

  const loadLucideIcons = () => {
    const renderIcons = () => {
      if (window.lucide?.createIcons) {
        replaceEmojiIcons();
        window.lucide.createIcons();
      }
    };

    if (window.lucide?.createIcons) {
      renderIcons();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js';
    script.async = true;
    script.onload = renderIcons;
    document.head.appendChild(script);
  };

  /* ── Sticky nav scroll effect ── */
  const nav = document.getElementById('nav');
  if (nav && !nav.classList.contains('page-nav')) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile hamburger menu ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Active nav link ── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  loadLucideIcons();

  /* ── Scroll-reveal animation ── */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  /* ── Counter animation ── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => countObserver.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  /* ── Contact form ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type=submit]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Message Sent!';
      btn.disabled = true;
      btn.style.background = '#22c55e';
      btn.style.color = '#fff';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.background = '';
        btn.style.color = '';
        form.reset();
      }, 4000);
    });
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10) || 72;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset - 16,
          behavior: 'smooth'
        });
      }
    });
  });

});
