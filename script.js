// Mobile burger menu
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger) {
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    if (isOpen) {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '64px';
      navLinks.style.right = '28px';
      navLinks.style.left = '28px';
      navLinks.style.background = '#fff';
      navLinks.style.padding = '20px 26px';
      navLinks.style.borderRadius = '12px';
      navLinks.style.boxShadow = '0 20px 40px -10px rgba(0,0,0,0.15)';
      navLinks.style.gap = '16px';
    } else {
      navLinks.style.display = 'none';
    }
  });
}

// On mobile, tapping "Services" toggles its dropdown instead of navigating
const dropdownToggle = document.querySelector('.dropdown > a');
const dropdownParent = document.querySelector('.dropdown');
if (dropdownToggle && window.matchMedia) {
  dropdownToggle.addEventListener('click', (e) => {
    if (window.innerWidth <= 880) {
      e.preventDefault();
      dropdownParent.classList.toggle('open');
    }
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Highlight active nav link based on current page
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links > a, .dropdown-menu a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === path) a.classList.add('active');
});

// Demo contact form: prevent real submission, show a friendly confirmation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    if (btn) {
      const original = btn.textContent;
      btn.textContent = 'Message sent ✓';
      btn.style.background = '#1FCB8F';
      setTimeout(() => { btn.textContent = original; btn.style.background = ''; }, 2500);
    }
  });
}

// Animated network background for the hero section
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = window.innerWidth < 760 ? 30 : 55;
  const LINK_DIST = 150;
  const points = Array.from({ length: COUNT }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    points.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < LINK_DIST) {
          ctx.strokeStyle = `rgba(47,91,255,${(1 - dist / LINK_DIST) * 0.4})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,176,32,0.85)';
      ctx.fill();
    });

    if (!reduceMotion) requestAnimationFrame(frame);
  }
  frame();
}
initHeroCanvas();
