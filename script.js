/* ============================================================
   KIWI CATERING — JavaScript
   Preloader, Cursor, Scroll effects, Tabs, Particles
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // PRELOADER
  // ============================================================
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.cursor = 'none';
    }, 1800);
  });
  // Fallback: remove after 3s regardless
  setTimeout(() => preloader.classList.add('hidden'), 3000);

  // ============================================================
  // CUSTOM CURSOR
  // ============================================================
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  // Scale ring on hover
  document.querySelectorAll('a, button, .tab-btn, .k-letter').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1.8)';
      ring.style.borderColor = 'rgba(201,168,76,0.9)';
      dot.style.transform = 'translate(-50%,-50%) scale(0)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.borderColor = 'rgba(201,168,76,0.6)';
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });

  // ============================================================
  // NAVBAR SCROLL
  // ============================================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============================================================
  // HAMBURGER MENU
  // ============================================================
  const hamburger = document.getElementById('hamburger');
  hamburger.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    const navCta   = document.querySelector('.nav-cta');
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
      if (navCta) navCta.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(10,10,10,0.97)';
      navLinks.style.padding = '2rem 5%';
      navLinks.style.borderBottom = '1px solid rgba(201,168,76,0.2)';
      navLinks.style.gap = '1.5rem';
    }
  });

  // ============================================================
  // PARTICLES
  // ============================================================
  const particleContainer = document.getElementById('particles');
  const numParticles = 35;

  for (let i = 0; i < numParticles; i++) {
    createParticle();
  }

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const x   = Math.random() * 100;
    const dur  = 8 + Math.random() * 15;
    const del  = Math.random() * 10;
    const dx   = (Math.random() - 0.5) * 150 + 'px';
    const size = 1 + Math.random() * 2;

    p.style.left        = x + '%';
    p.style.width       = size + 'px';
    p.style.height      = size + 'px';
    p.style.animationDuration  = dur + 's';
    p.style.animationDelay     = del + 's';
    p.style.setProperty('--dx', dx);
    p.style.opacity = (0.2 + Math.random() * 0.5).toString();

    particleContainer.appendChild(p);
  }

  // ============================================================
  // MENU TABS
  // ============================================================
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.menu-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(t => t.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById('tab-' + target).classList.add('active');
    });
  });

  // ============================================================
  // SCROLL REVEAL
  // ============================================================
  const reveals = document.querySelectorAll(
    '.menu-card, .about-text, .about-deco, .contact-card, .stat, .section-title'
  );

  reveals.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ============================================================
  // KIWI LETTER HOVER RESET
  // ============================================================
  document.querySelectorAll('.k-letter').forEach(letter => {
    letter.addEventListener('mouseenter', () => {
      letter.style.filter = 'drop-shadow(0 0 60px rgba(201,168,76,0.7))';
    });
    letter.addEventListener('mouseleave', () => {
      letter.style.filter = 'drop-shadow(0 0 30px rgba(201,168,76,0.25))';
    });
  });

  // ============================================================
  // SMOOTH ANCHOR SCROLL
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============================================================
  // STATS NUMBER COUNTER
  // ============================================================
  const stats = document.querySelectorAll('.stat-num');

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        const num  = parseInt(text.replace(/\D/g, ''));
        const suffix = text.replace(/[0-9]/g, '');
        let current = 0;
        const step = Math.ceil(num / 60);

        const counter = setInterval(() => {
          current = Math.min(current + step, num);
          el.textContent = current + suffix;
          if (current >= num) clearInterval(counter);
        }, 25);

        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(s => statsObserver.observe(s));

  // ============================================================
  // PARALLAX ON HERO
  // ============================================================
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
      heroContent.style.opacity   = 1 - scrolled / (window.innerHeight * 0.8);
    }
  });

});
