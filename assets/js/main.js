/* =============================================
   ANCHOR AUTO BODY WORKS - Advanced Interactions
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ====== CUSTOM CURSOR ======
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  if (window.matchMedia('(hover: hover)').matches && cursor && follower) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Cursor hover effects
    document.querySelectorAll('a, button, .service-item, .works-card, .facility-card, .position-card').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('active'); follower.classList.add('active'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); follower.classList.remove('active'); });
    });
  }

  // ====== LOADER ======
  const loader = document.getElementById('loader');
  const counter = document.getElementById('loaderCounter');
  let count = 0;

  function animateLoader() {
    count += Math.floor(Math.random() * 3) + 1;
    if (count >= 100) {
      count = 100;
      if (counter) counter.textContent = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        animateHero();
      }, 400);
      return;
    }
    if (counter) counter.textContent = count + '%';
    setTimeout(animateLoader, 20);
  }
  animateLoader();

  // ====== HERO ANIMATIONS ======
  function animateHero() {
    const revealUps = document.querySelectorAll('#hero .reveal-up');
    revealUps.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 200 + i * 200);
    });

    // Animate tagline, desc, buttons, info bar
    const animateEl = (selector, delay) => {
      setTimeout(() => {
        const el = document.querySelector(selector);
        if (el) {
          el.style.transition = `opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)`;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      }, delay);
    };
    animateEl('.hero-tagline', 700);
    animateEl('.hero-desc', 900);
    animateEl('.hero-buttons', 1100);
    animateEl('.hero-info-bar', 1400);
  }

  // ====== GIANT LETTERS PARALLAX + GLOW ======
  const giantLetters = document.querySelectorAll('.giant-letter');
  if (giantLetters.length && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      const cx = (e.clientX / window.innerWidth - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;
      giantLetters.forEach((letter, i) => {
        const speed = (i - 2.5) * 5;
        const ySpeed = (i % 2 === 0 ? 1 : -1) * 3;
        letter.style.transform = `translate(${cx * speed}px, ${cy * ySpeed}px)`;
        // Dynamic glow based on mouse proximity
        const rect = letter.getBoundingClientRect();
        const lx = rect.left + rect.width / 2;
        const ly = rect.top + rect.height / 2;
        const dist = Math.sqrt((e.clientX - lx) ** 2 + (e.clientY - ly) ** 2);
        const glow = Math.max(0, 1 - dist / 400);
        letter.style.webkitTextStroke = `1px rgba(0,229,255,${0.06 + glow * 0.15})`;
        letter.style.textShadow = glow > 0.1 ? `0 0 ${glow * 60}px rgba(0,229,255,${glow * 0.2})` : 'none';
      });
    });
  }

  // ====== ANCHOR TEXT GLITCH ======
  const anchorText = document.getElementById('heroAnchorText');
  if (anchorText) {
    setInterval(() => {
      if (Math.random() > 0.85) {
        anchorText.style.transform = `translate(${(Math.random()-0.5)*4}px, ${(Math.random()-0.5)*2}px) skewX(${(Math.random()-0.5)*2}deg)`;
        anchorText.style.filter = `drop-shadow(0 0 40px rgba(0,229,255,0.5)) drop-shadow(${(Math.random()-0.5)*8}px 0 rgba(124,77,255,0.3))`;
        setTimeout(() => {
          anchorText.style.transform = '';
          anchorText.style.filter = '';
        }, 100);
      }
    }, 200);
  }

  // ====== HERO CANVAS (Particles + Network) ======
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 80;

    function resizeCanvas() {
      heroCanvas.width = window.innerWidth;
      heroCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * heroCanvas.width;
        this.y = Math.random() * heroCanvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.4 + 0.1;
        this.color = Math.random() > 0.7 ? `rgba(124,77,255,` : `rgba(0,229,255,`;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        // Mouse repulsion
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          this.x += dx / dist * 1.5;
          this.y += dy / dist * 1.5;
        }
        if (this.x < -10 || this.x > heroCanvas.width + 10 || this.y < -10 || this.y > heroCanvas.height + 10) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    function drawNetwork() {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      particles.forEach(p => { p.update(); p.draw(); });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,229,255,${0.05 * (1 - dist / 180)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawNetwork);
    }
    drawNetwork();
  }

  // ====== HEADER ======
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  // ====== HAMBURGER ======
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    const isActive = hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = isActive ? 'hidden' : '';
    // Set animation delays
    mobileNav.querySelectorAll('a').forEach((a, i) => {
      a.style.setProperty('--i', i);
      a.style.transitionDelay = isActive ? `${0.1 + i * 0.05}s` : '0s';
    });
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ====== SCROLL ANIMATIONS (Intersection Observer) ======
  const scrollElements = document.querySelectorAll('[data-scroll]');
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Add staggered delay for child elements
        const siblings = entry.target.parentElement.querySelectorAll('[data-scroll]');
        let index = 0;
        siblings.forEach((sib, j) => { if (sib === entry.target) index = j; });
        entry.target.style.transitionDelay = `${index * 0.1}s`;
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  scrollElements.forEach(el => scrollObserver.observe(el));

  // ====== COUNTER ANIMATION ======
  const statNumbers = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ====== STAT BAR ANIMATION ======
  const statBars = document.querySelectorAll('.stat-bar-fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;
        setTimeout(() => { entry.target.style.width = width + '%'; }, 300);
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statBars.forEach(el => barObserver.observe(el));

  // ====== PROCESS LINE ANIMATION ======
  const processLine = document.getElementById('processLine');
  if (processLine) {
    const lineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          processLine.classList.add('animate');
          lineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    lineObserver.observe(processLine);
  }

  // ====== SERVICE HOVER IMAGE PREVIEW ======
  const servicePreview = document.getElementById('servicePreview');
  const servicePreviewImg = document.getElementById('servicePreviewImg');
  const serviceItems = document.querySelectorAll('.service-item');

  if (servicePreview && window.innerWidth > 768) {
    serviceItems.forEach(item => {
      const imgSrc = item.dataset.image;
      item.addEventListener('mouseenter', () => {
        servicePreviewImg.src = imgSrc;
        servicePreview.classList.add('visible');
      });
      item.addEventListener('mouseleave', () => {
        servicePreview.classList.remove('visible');
      });
      item.addEventListener('mousemove', (e) => {
        servicePreview.style.left = (e.clientX + 20) + 'px';
        servicePreview.style.top = (e.clientY - 100) + 'px';
      });
    });
  }

  // ====== SMOOTH SCROLL ======
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      e.preventDefault();
      const target = document.querySelector(id);
      if (target) {
        const offset = header.offsetHeight + 20;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // ====== BACK TO TOP ======
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ====== PARALLAX ON SCROLL ======
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    // Hero parallax
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
    }
  }, { passive: true });

  // ====== CONTACT FORM ======
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('お問い合わせありがとうございます。\n（デモ用のため、実際には送信されません）');
      form.reset();
    });
  }

  // ====== TILT EFFECT ON CARDS ======
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.works-card, .facility-card, .stat-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'all 0.4s cubic-bezier(0.16,1,0.3,1)';
      });
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
      });
    });
  }

});
