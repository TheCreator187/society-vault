/* Society Vault — script.js */

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAVBAR SCROLL EFFECT ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ---- MOBILE HAMBURGER ----
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });

  // ---- SCROLL REVEAL ----
  const revealEls = document.querySelectorAll('.reveal');
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ---- ACTIVE NAV LINK HIGHLIGHT ----
  const sections  = document.querySelectorAll('section[id]');
  const navItems  = document.querySelectorAll('.nav-links a');

  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navItems.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--gold)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObs.observe(s));

  // ---- CONTACT FORM ----
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formNote  = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const name    = document.getElementById('name').value.trim();
      const email   = document.getElementById('email').value.trim();
      const phone   = document.getElementById('phone').value.trim();

      if (!name || !email || !phone) {
        formNote.style.color = '#e07b7b';
        formNote.textContent = 'Please fill in your name, email, and phone to continue.';
        return;
      }

      // Simulate submission
      submitBtn.disabled   = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(() => {
        submitBtn.textContent = '✓ Request Received — We\'ll be in touch soon.';
        submitBtn.style.background = '#3a7d5f';
        formNote.style.color = 'var(--gold-light)';
        formNote.textContent = 'Thank you! A Society Vault team member will reach out within 24 hours.';
        form.reset();
      }, 1800);
    });
  }

  // ---- SMOOTH PARALLAX ON HERO ----
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.innerWidth > 900) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      heroImg.style.transform = `translateY(${scrollY * 0.28}px)`;
    }, { passive: true });
  }

  // ---- NUMBER COUNTER ANIMATION ----
  function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
      const text    = el.textContent.trim();
      const hasPlus = text.includes('+');
      const hasStar = text.includes('★');
      const rawNum  = parseFloat(text.replace(/[^0-9.]/g, ''));

      if (isNaN(rawNum)) return;

      let start    = 0;
      const duration = 1200;
      const step   = (timestamp, startTime) => {
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = Math.round(eased * rawNum * 10) / 10;
        el.textContent = hasStar ? `${current}★` : `${current}${hasPlus ? '+' : ''}`;
        if (progress < 1) requestAnimationFrame(ts => step(ts, startTime));
      };

      requestAnimationFrame(ts => step(ts, ts));
    });
  }

  const statsSection = document.querySelector('.about-stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounters();
          statsObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }

  // ---- GALLERY LIGHTBOX HINT ----
  document.querySelectorAll('.g-item').forEach(item => {
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      // Simple overlay lightbox
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed; inset:0; z-index:9999; background:rgba(0,0,0,0.92);
        display:flex; align-items:center; justify-content:center; cursor:zoom-out;
        animation: fadeIn 0.3s ease;
      `;

      const clone = document.createElement('img');
      clone.src   = img.src;
      clone.alt   = img.alt;
      clone.style.cssText = `max-width:90vw; max-height:90vh; object-fit:contain; box-shadow: 0 0 80px rgba(0,0,0,0.8);`;

      overlay.appendChild(clone);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      overlay.addEventListener('click', () => {
        overlay.remove();
        document.body.style.overflow = '';
      });
    });
  });

});
