/* ============================================
   PON SUTHAN L — PORTFOLIO JS
   ============================================ */

// ---- Custom Cursor ----
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) *.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Scale cursor on hover
document.querySelectorAll('a, button, .skill-card, .project-card, .ach-card, .contact-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
    cursor.style.background = 'rgba(232,255,71,0.5)';
    follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.background = 'var(--accent)';
    follower.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

// ---- Hamburger ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '60px';
  navLinks.style.right = '2rem';
  navLinks.style.background = 'rgba(21,21,31,0.98)';
  navLinks.style.padding = '1.5rem 2rem';
  navLinks.style.borderRadius = '12px';
  navLinks.style.border = '1px solid rgba(255,255,255,0.07)';
  navLinks.style.backdropFilter = 'blur(20px)';
});

// ---- Active Nav Link ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
  });
  navLinkEls.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
});

// ---- Reveal on Scroll ----
const reveals = document.querySelectorAll('.section > .container > *:not(.section-label)');

// Add reveal class to major elements
document.querySelectorAll(
  '.about-grid, .skills-grid, .timeline, .projects-grid, .achievements-grid, .contact-grid, .section-title'
).forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 100);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- Skill Bar Animation ----
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.classList.add('animated');
      });
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ---- Contact Form ----
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.style.display = 'block';
  e.target.reset();
  setTimeout(() => { success.style.display = 'none'; }, 5000);
}

// ---- Smooth scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    // close mobile menu
    if (window.innerWidth < 900) navLinks.style.display = 'none';
  });
});

// ---- Parallax hero bg text ----
const heroText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  if (heroText) {
    heroText.style.transform = `translate(-50%, calc(-50% + ${window.scrollY * 0.3}px))`;
  }
});

// ---- Stagger card animations ----
function staggerReveal(selector, delayMs) {
  const items = document.querySelectorAll(selector);
  const io = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) {
      items.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ${i * delayMs}ms ease, transform 0.6s ${i * delayMs}ms ease`;
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, 50 + i * delayMs);
      });
      io.disconnect();
    }
  }, { threshold: 0.15 });
  if (items.length) io.observe(items[0].closest('section') || items[0]);
}

staggerReveal('.skill-card', 80);
staggerReveal('.ach-card', 100);
staggerReveal('.timeline-item', 120);
staggerReveal('.project-card', 100);

// ---- Typed effect for hero sub ----
const heroSub = document.querySelector('.hero-sub');
if (heroSub) {
  const texts = ['Data Science · Web Development · Machine Learning', 'Python · Java · HTML · CSS', 'Building the Future, One Line at a Time'];
  let ti = 0, ci = 0, deleting = false;
  function type() {
    const current = texts[ti];
    if (!deleting) {
      heroSub.textContent = current.substring(0, ci + 1);
      ci++;
      if (ci === current.length) { deleting = true; setTimeout(type, 2200); return; }
    } else {
      heroSub.textContent = current.substring(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; ti = (ti + 1) % texts.length; }
    }
    setTimeout(type, deleting ? 40 : 70);
  }
  setTimeout(type, 1500);
}

// ---- Console easter egg ----
console.log('%cPon Suthan L — Portfolio 🚀', 'color:#e8ff47;font-size:20px;font-weight:bold;');
console.log('%cBuilt with passion. Reach out: ponsuthan824@gmail.com', 'color:#7a7a9a;font-size:12px;');
