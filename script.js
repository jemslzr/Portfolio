/* ===== PORTFOLIO JAVASCRIPT ===== */

// ─── NAV SCROLL ───────────────────────────────────────────
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── MOBILE MENU TOGGLE ───────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ─── DARK / LIGHT MODE TOGGLE ─────────────────────────────
// Light mode is the default look; this button switches to a dark theme.
const modeToggle = document.getElementById('modeToggle');
const modeIcon   = document.getElementById('modeIcon');

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  modeIcon.textContent = isDark ? '☀️' : '🌙';
  modeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
});

// ─── SKILL BARS ANIMATION ─────────────────────────────────
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const target = bar.dataset.pct;
    bar.style.width = target + '%';
  });
}

// ─── FADE-UP INTERSECTION OBSERVER ───────────────────────
const fadeEls = document.querySelectorAll('.fade-up');
const skillsSection = document.getElementById('skills');
let skillsAnimated = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Trigger skill bars when skills section appears
      if (!skillsAnimated && entry.target.closest('#skills')) {
        skillsAnimated = true;
        setTimeout(animateSkillBars, 300);
      }
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ─── CERTIFICATE IMAGE POPUP ───────────────────────────────
const certModal      = document.getElementById('certModal');
const certModalImg   = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalClose = document.getElementById('certModalClose');

document.querySelectorAll('.cert-title').forEach(title => {
  title.addEventListener('click', () => {
    const imgUrl = title.dataset.certImg;
    const certTitle = title.dataset.certTitle || title.textContent;
    certModalImg.src = imgUrl;
    certModalImg.alt = certTitle;
    certModalTitle.textContent = certTitle;
    certModal.classList.add('show');
  });
});

function closeCertModal() {
  certModal.classList.remove('show');
}
certModalClose.addEventListener('click', closeCertModal);
certModal.addEventListener('click', (e) => {
  if (e.target === certModal) closeCertModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCertModal();
});

// ─── CONTACT FORM VALIDATION & SUBMIT ─────────────────────
const form       = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
const thanksModal   = document.getElementById('thanksModal');
const modalMessage  = document.getElementById('modalMessage');
const modalClose    = document.getElementById('modalClose');

function openModal(message) {
  modalMessage.textContent = message;
  thanksModal.classList.add('show');
}
function closeModal() {
  thanksModal.classList.remove('show');
}
modalClose.addEventListener('click', closeModal);
thanksModal.addEventListener('click', (e) => {
  if (e.target === thanksModal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = form.querySelector('#fname').value.trim();
  const email   = form.querySelector('#femail').value.trim();
  const message = form.querySelector('#fmessage').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Success feedback
  openModal(`Thank you for contacting me, ${name}! I'll get back to you soon. 📬`);
  successMsg.style.display = 'block';
  form.reset();

  // Hide success after 5s
  setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
});

// ─── GREETING BASED ON TIME ───────────────────────────────
function setGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Welcome to My Portfolio';
  if (hour < 12)  greeting = 'Good Morning — Welcome to My Portfolio';
  else if (hour < 18) greeting = 'Good Afternoon — Welcome to My Portfolio';
  else greeting = 'Good Evening — Welcome to My Portfolio';

  const el = document.getElementById('heroGreeting');
  if (el) el.textContent = greeting;
}
setGreeting();

// ─── SMOOTH ACTIVE NAV HIGHLIGHT ─────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// Active link style
const style = document.createElement('style');
style.textContent = '.nav-links a.active { color: var(--gold-light) !important; } .nav-links a.active::after { width: 100% !important; }';
document.head.appendChild(style);