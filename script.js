/* ═══════════════════════════════════════════
   DUBAI SKY CLINIC — script.js
   Handles: Navbar scroll, reveal animations,
   counter animation, doctors carousel,
   mobile menu, particles
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. NAVBAR SCROLL EFFECT ───────────────
  const navbar = document.getElementById('navbar');
  const topbarHeight = document.querySelector('.topbar')?.offsetHeight || 37;

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();


  // ─── 2. MOBILE MENU TOGGLE ─────────────────
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  menuToggle?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu on link click
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });


  // ─── 3. REVEAL ON SCROLL ───────────────────
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Respect data-delay for staggered service cards
        const delay = entry.target.dataset.delay;
        if (delay !== undefined) {
          entry.target.style.transitionDelay = `${parseInt(delay) * 80}ms`;
        }
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));


  // ─── 4. COUNTER ANIMATION ──────────────────
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2200;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      // Format with commas for large numbers
      el.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
  }

  const counterEls = document.querySelectorAll('.counter');
  let countersStarted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counterEls.forEach(el => animateCounter(el));
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  if (counterEls.length > 0) {
    counterObserver.observe(counterEls[0]);
  }


  // ─── 5. DOCTORS CAROUSEL ───────────────────
  const track = document.getElementById('doctorsTrack');
  const prevBtn = document.getElementById('docPrev');
  const nextBtn = document.getElementById('docNext');

  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll('.doctor-card');
    let currentIndex = 0;

    function getVisibleCards() {
      const width = window.innerWidth;
      if (width >= 1280) return 4;
      if (width >= 1024) return 3;
      if (width >= 640) return 2;
      return 1;
    }

    function getCardWidth() {
      const card = cards[0];
      if (!card) return 284;
      return card.offsetWidth + 24; // card width + gap
    }

    function slideTo(index) {
      const visible = getVisibleCards();
      const maxIndex = Math.max(0, cards.length - visible);
      currentIndex = Math.min(Math.max(index, 0), maxIndex);
      const offset = currentIndex * getCardWidth();
      track.style.transform = `translateX(-${offset}px)`;

      // Update button states
      prevBtn.style.opacity = currentIndex === 0 ? '0.35' : '1';
      nextBtn.style.opacity = currentIndex >= maxIndex ? '0.35' : '1';
    }

    prevBtn.addEventListener('click', () => slideTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => slideTo(currentIndex + 1));

    // Initialize
    slideTo(0);
    window.addEventListener('resize', () => slideTo(0));

    // Touch/swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) slideTo(currentIndex + 1);
        else slideTo(currentIndex - 1);
      }
    }, { passive: true });
  }


  // ─── 6. FLOATING PARTICLES ─────────────────
  const particleContainer = document.getElementById('heroParticles');

  function createParticle() {
    if (!particleContainer) return;
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 1;
    const x = Math.random() * 100;
    const duration = Math.random() * 8 + 6;
    const delay = Math.random() * 5;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      bottom: ${Math.random() * 30}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: 0;
    `;

    particleContainer.appendChild(particle);

    // Remove particle after animation
    setTimeout(() => {
      particle.remove();
    }, (duration + delay) * 1000);
  }

  // Create particles periodically
  function spawnParticles() {
    for (let i = 0; i < 8; i++) createParticle();
    setTimeout(spawnParticles, 4000);
  }

  spawnParticles();


  // ─── 7. SMOOTH ANCHOR SCROLLING ────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ─── 8. ACTIVE NAV LINK ON SCROLL ──────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });


  // ─── 9. SERVICE CARD ENTRANCE STAGGER ──────
  // Give service cards a slight stagger on section enter
  const serviceSection = document.getElementById('services');
  let servicesAnimated = false;

  const serviceObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !servicesAnimated) {
      servicesAnimated = true;
      document.querySelectorAll('.service-card').forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, i * 80);
      });
    }
  }, { threshold: 0.1 });

  if (serviceSection) serviceObserver.observe(serviceSection);


  // ─── 10. IMAGE LAZY LOAD FALLBACK ──────────
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    if (!img.complete) {
      img.style.opacity = '0';
      img.addEventListener('load', () => {
        img.style.transition = 'opacity 0.5s ease';
        img.style.opacity = '1';
      });
    }
  });


  console.log('%c Dubai Sky Clinic — Redesign Ready ✓', 
    'background: #0A1628; color: #C9A96E; padding: 8px 16px; border-radius: 4px; font-size: 14px;');
});
