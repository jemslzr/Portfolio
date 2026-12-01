/* ===== PORTFOLIO JAVASCRIPT ===== */

const THEME_STORAGE_KEY = 'jem-portfolio-theme';
const GITHUB_USERNAME = 'jemslzr';

const SUN_SVG =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';

const MOON_SVG =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

// ─── NAV, SCROLL PROGRESS & MOBILE MENU ───────────────────
const nav = document.getElementById('mainNav');
const navShell = document.getElementById('navShell');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener(
  'scroll',
  () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    if (navShell) navShell.classList.toggle('is-scrolled', y > 40);
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  },
  { passive: true }
);

function setMenuOpen(isOpen) {
  navLinks.classList.toggle('open', isOpen);
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

navToggle.addEventListener('click', () => {
  setMenuOpen(!navLinks.classList.contains('open'));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') && !nav.contains(e.target)) {
    setMenuOpen(false);
  }
});

// ─── PERSISTENT DARK / LIGHT MODE TOGGLE (LIGHT DEFAULT) ──
const modeToggle = document.getElementById('modeToggle');
const modeIcon = document.getElementById('modeIcon');

function syncThemeUI() {
  const isDark = document.documentElement.classList.contains('dark-mode');
  modeIcon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
  modeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  modeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  modeToggle.setAttribute('aria-pressed', String(isDark));
}

syncThemeUI();

modeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark-mode');
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  } catch (err) {
    // Ignore storage errors in restricted browsing contexts
  }
  syncThemeUI();
});

// ─── REVEAL & TIMELINE ANIMATION OBSERVER ─────────────────
const revealEls = document.querySelectorAll('.fade-up, .exp-group-card');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// ─── EXPERIENCE TIMELINE FILTER TABS ──────────────────────
const expTabs = document.querySelectorAll('.exp-tab-btn');
const expCols = document.getElementById('expCols');
const workCard = document.getElementById('workCard');
const leadershipCard = document.getElementById('leadershipCard');

expTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const view = tab.dataset.expView;
    expTabs.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-pressed', String(selected));
    });

    expCols.classList.toggle('single-col', view !== 'both');
    workCard.classList.toggle('is-hidden', view === 'leadership');
    leadershipCard.classList.toggle('is-hidden', view === 'work');
    workCard.classList.add('visible');
    leadershipCard.classList.add('visible');
  });
});

// ─── INTERACTIVE PROJECTS SLIDESHOW ───────────────────────
const slideshowShell = document.getElementById('projectsSlideshow');
const slideshowTrack = document.getElementById('slideshowTrack');
const slideCounter = document.getElementById('slideCounter');
const slidePlayBtn = document.getElementById('slidePlayBtn');
const slidePrevBtn = document.getElementById('slidePrevBtn');
const slideNextBtn = document.getElementById('slideNextBtn');
const slides = Array.from(document.querySelectorAll('#slideshowTrack .project-slide'));
const thumbBtns = Array.from(document.querySelectorAll('.slide-thumb-btn'));

let currentSlide = 0;
let slideshowPlaying = true;
let slideshowHovered = false;
let slideshowTimer = null;

function renderSlide(index) {
  const total = slides.length;
  if (!total) return;

  currentSlide = ((index % total) + total) % total;
  slideshowTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  slides.forEach((slide, idx) => {
    const active = idx === currentSlide;
    slide.setAttribute('aria-hidden', String(!active));
    slide.querySelectorAll('a, button').forEach((focusable) => {
      focusable.tabIndex = active ? 0 : -1;
    });
  });

  thumbBtns.forEach((btn, idx) => {
    const active = idx === currentSlide;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const activeTitle = slides[currentSlide].dataset.slideTitle || '';
  slideCounter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')} — ${activeTitle}`;
}

function resetSlideshowTimer() {
  if (slideshowTimer) clearInterval(slideshowTimer);
  if (slideshowPlaying && !slideshowHovered) {
    slideshowTimer = setInterval(() => renderSlide(currentSlide + 1), 5500);
  }
}

if (slideshowShell && slides.length > 0) {
  renderSlide(0);
  resetSlideshowTimer();

  slidePrevBtn.addEventListener('click', () => {
    renderSlide(currentSlide - 1);
    resetSlideshowTimer();
  });

  slideNextBtn.addEventListener('click', () => {
    renderSlide(currentSlide + 1);
    resetSlideshowTimer();
  });

  slidePlayBtn.addEventListener('click', () => {
    slideshowPlaying = !slideshowPlaying;
    slidePlayBtn.textContent = slideshowPlaying ? 'Pause' : 'Play';
    slidePlayBtn.setAttribute('aria-label', slideshowPlaying ? 'Pause slideshow' : 'Play slideshow');
    resetSlideshowTimer();
  });

  thumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderSlide(Number(btn.dataset.slideIndex));
      resetSlideshowTimer();
    });
  });

  slideshowShell.addEventListener('mouseenter', () => {
    slideshowHovered = true;
    resetSlideshowTimer();
  });

  slideshowShell.addEventListener('mouseleave', () => {
    slideshowHovered = false;
    resetSlideshowTimer();
  });

  slideshowShell.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      renderSlide(currentSlide + 1);
      resetSlideshowTimer();
    } else if (e.key === 'ArrowLeft') {
      renderSlide(currentSlide - 1);
      resetSlideshowTimer();
    }
  });
}

// ─── LIVE GITHUB API REPOSITORY FEED ──────────────────────
const githubReposGrid = document.getElementById('githubReposGrid');
const githubReposStatus = document.getElementById('githubReposStatus');
const refreshReposBtn = document.getElementById('refreshReposBtn');

const LANGUAGE_COLORS = {
  TypeScript: '#9A5B1F',
  JavaScript: '#C07932',
  Python: '#6E3D10',
  Rust: '#B45309',
  HTML: '#A16207',
  CSS: '#78350F',
  Java: '#92400E',
  'Jupyter Notebook': '#D97706',
};

function safeHttpUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
  } catch (err) {
    return null;
  }
}

function formatUpdatedDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function renderRepoSkeletons(count = 6) {
  githubReposGrid.replaceChildren();
  for (let i = 0; i < count; i += 1) {
    const skel = document.createElement('div');
    skel.className = 'repo-skeleton';
    skel.setAttribute('aria-hidden', 'true');
    githubReposGrid.appendChild(skel);
  }
}

function createRepoCard(repo) {
  const card = document.createElement('article');
  card.className = 'repo-card';

  const body = document.createElement('div');
  const top = document.createElement('div');
  top.className = 'repo-card-top';

  const nameLink = document.createElement('a');
  nameLink.className = 'repo-name';
  nameLink.href = safeHttpUrl(repo.html_url) || `https://github.com/${GITHUB_USERNAME}`;
  nameLink.target = '_blank';
  nameLink.rel = 'noopener noreferrer';
  nameLink.textContent = repo.name;

  const updated = document.createElement('span');
  updated.className = 'repo-updated';
  updated.textContent = formatUpdatedDate(repo.pushed_at || repo.updated_at);

  top.append(nameLink, updated);

  const desc = document.createElement('p');
  desc.className = 'repo-desc';
  desc.textContent = repo.description || `Public repository by @${GITHUB_USERNAME} on GitHub.`;

  body.append(top, desc);

  const meta = document.createElement('div');
  meta.className = 'repo-meta';

  const stats = document.createElement('div');
  stats.className = 'repo-stats';

  if (repo.language) {
    const lang = document.createElement('span');
    lang.className = 'repo-lang';

    const dot = document.createElement('span');
    dot.className = 'repo-lang-dot';
    dot.style.backgroundColor = LANGUAGE_COLORS[repo.language] || 'var(--accent)';

    const langText = document.createTextNode(repo.language);
    lang.append(dot, langText);
    stats.appendChild(lang);
  }

  const stars = document.createElement('span');
  stars.textContent = `★ ${repo.stargazers_count ?? 0}`;
  stats.appendChild(stars);

  const links = document.createElement('div');
  links.className = 'repo-links';

  const liveHref = safeHttpUrl(repo.homepage);
  if (liveHref) {
    const liveLink = document.createElement('a');
    liveLink.href = liveHref;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.textContent = 'Live ↗';
    links.appendChild(liveLink);
  }

  const srcLink = document.createElement('a');
  srcLink.href = safeHttpUrl(repo.html_url) || `https://github.com/${GITHUB_USERNAME}`;
  srcLink.target = '_blank';
  srcLink.rel = 'noopener noreferrer';
  srcLink.textContent = 'Source →';
  links.appendChild(srcLink);

  meta.append(stats, links);
  card.append(body, meta);
  return card;
}

async function fetchGitHubRepos() {
  if (!githubReposGrid || !githubReposStatus) return;

  githubReposStatus.classList.remove('is-error');
  githubReposStatus.textContent = `Fetching latest repositories from GitHub (@${GITHUB_USERNAME})...`;
  renderRepoSkeletons(6);

  if (refreshReposBtn) {
    refreshReposBtn.disabled = true;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const repos = await response.json();
    const filtered = (Array.isArray(repos) ? repos : [])
      .filter((repo) => !repo.fork && repo.name.toLowerCase() !== 'portfolio')
      .slice(0, 6);

    githubReposGrid.replaceChildren();

    if (filtered.length === 0) {
      githubReposStatus.textContent = 'No public repositories found right now.';
      return;
    }

    filtered.forEach((repo) => {
      githubReposGrid.appendChild(createRepoCard(repo));
    });

    githubReposStatus.textContent = `Showing ${filtered.length} recently updated repositories from GitHub.`;
  } catch (err) {
    githubReposGrid.replaceChildren();
    githubReposStatus.classList.add('is-error');
    githubReposStatus.textContent =
      'Unable to load live GitHub repositories right now (rate limit or offline). Visit github.com/jemslzr to view all repos.';
  } finally {
    if (refreshReposBtn) {
      refreshReposBtn.disabled = false;
    }
  }
}

fetchGitHubRepos();
if (refreshReposBtn) {
  refreshReposBtn.addEventListener('click', fetchGitHubRepos);
}

// ─── ACCESSIBLE MODAL MANAGER ─────────────────────────────
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalClose = document.getElementById('certModalClose');

const thanksModal = document.getElementById('thanksModal');
const modalMessage = document.getElementById('modalMessage');
const modalClose = document.getElementById('modalClose');

let activeTriggerEl = null;

function openModalElement(overlayEl, focusTarget) {
  activeTriggerEl = document.activeElement;
  overlayEl.classList.add('show');
  overlayEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  if (focusTarget) {
    setTimeout(() => focusTarget.focus(), 40);
  }
}

function closeModalElement(overlayEl) {
  if (!overlayEl.classList.contains('show')) return;
  overlayEl.classList.remove('show');
  overlayEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (activeTriggerEl && typeof activeTriggerEl.focus === 'function') {
    activeTriggerEl.focus();
    activeTriggerEl = null;
  }
}

function openImageModal(imgUrl, titleText) {
  certModalImg.src = imgUrl;
  certModalImg.alt = titleText;
  certModalTitle.textContent = titleText;
  openModalElement(certModal, certModalClose);
}

// ─── CERTIFICATIONS MASTER-DETAIL ARCHIVE & MODAL ─────────
const certStageImg = document.getElementById('certStageImg');
const certStageIssuer = document.getElementById('certStageIssuer');
const certStageTitle = document.getElementById('certStageTitle');
const certStageZoom = document.getElementById('certStageZoom');
const certRowBtns = Array.from(document.querySelectorAll('.cert-row-btn'));

function selectCertRow(btn) {
  certRowBtns.forEach((item) => {
    const isSelected = item === btn;
    item.setAttribute('aria-selected', String(isSelected));
    item.closest('.cert-row')?.classList.toggle('active', isSelected);
  });

  if (certStageImg) {
    certStageImg.src = btn.dataset.certImg;
    certStageImg.alt = btn.dataset.certTitle || '';
  }
  if (certStageIssuer) certStageIssuer.textContent = btn.dataset.certIssuer || '';
  if (certStageTitle) certStageTitle.textContent = btn.dataset.certTitle || '';
}

certRowBtns.forEach((btn) => {
  btn.addEventListener('mouseenter', () => selectCertRow(btn));
  btn.addEventListener('focus', () => selectCertRow(btn));
  btn.addEventListener('click', () => {
    selectCertRow(btn);
    openImageModal(btn.dataset.certImg, btn.dataset.certTitle || btn.textContent.trim());
  });
});

if (certStageZoom) {
  certStageZoom.addEventListener('click', () => {
    if (certStageImg && certStageTitle) {
      openImageModal(certStageImg.getAttribute('src'), certStageTitle.textContent);
    }
  });
}

// ─── PUBLISHED BLOGS HOVER SPOTLIGHT ──────────────────────
const blogStageNum = document.getElementById('blogStageNum');
const blogStagePub = document.getElementById('blogStagePub');
const blogStageTopic = document.getElementById('blogStageTopic');
const blogStageTitle = document.getElementById('blogStageTitle');
const blogStageExcerpt = document.getElementById('blogStageExcerpt');
const blogStageDomain = document.getElementById('blogStageDomain');
const blogStageLink = document.getElementById('blogStageLink');
const blogRowLinks = Array.from(document.querySelectorAll('.blog-row-link'));

function selectBlogRow(linkEl) {
  blogRowLinks.forEach((item) => {
    item.closest('.blog-row')?.classList.toggle('active', item === linkEl);
  });

  if (blogStageNum) blogStageNum.textContent = linkEl.dataset.blogNum || '';
  if (blogStagePub) blogStagePub.textContent = linkEl.dataset.blogPub || '';
  if (blogStageTopic) blogStageTopic.textContent = linkEl.dataset.blogTopic || '';
  if (blogStageTitle) blogStageTitle.textContent = linkEl.dataset.blogTitle || '';
  if (blogStageExcerpt) blogStageExcerpt.textContent = linkEl.dataset.blogExcerpt || '';
  if (blogStageDomain) blogStageDomain.textContent = linkEl.dataset.blogDomain || '';
  if (blogStageLink) blogStageLink.href = linkEl.getAttribute('href') || '#';
}

blogRowLinks.forEach((linkEl) => {
  linkEl.addEventListener('mouseenter', () => selectBlogRow(linkEl));
  linkEl.addEventListener('focus', () => selectBlogRow(linkEl));
});

// ─── VOLUNTEER ACTIVITIES INTERACTIVE VENUE MAP ───────────
const volMapIframe = document.getElementById('volMapIframe');
const volMapKicker = document.getElementById('volMapKicker');
const volMapTitle = document.getElementById('volMapTitle');
const volMapCoords = document.getElementById('volMapCoords');
const volGmapsLink = document.getElementById('volGmapsLink');
const volRows = Array.from(document.querySelectorAll('.vol-row'));

function selectVolunteerRow(rowEl) {
  const lat = parseFloat(rowEl.dataset.lat);
  const lng = parseFloat(rowEl.dataset.lng);
  const venue = rowEl.dataset.venue || '';
  const date = rowEl.dataset.date || '';

  volRows.forEach((r) => {
    const active = r === rowEl;
    r.classList.toggle('active', active);
    const btn = r.querySelector('.vol-map-btn');
    if (btn) btn.textContent = active ? 'Pinned on Map' : 'Locate Pin';
  });

  if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
    const delta = 0.008;
    const bbox = `${(lng - delta).toFixed(4)},${(lat - delta).toFixed(4)},${(lng + delta).toFixed(4)},${(lat + delta).toFixed(4)}`;
    if (volMapIframe) {
      volMapIframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
      volMapIframe.title = `Map of ${venue}`;
    }
    if (volMapCoords) {
      volMapCoords.textContent = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
    }
    if (volGmapsLink) {
      volGmapsLink.href = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    }
  }

  if (volMapKicker) volMapKicker.textContent = `Event Location · ${date}`;
  if (volMapTitle) volMapTitle.textContent = venue;
}

volRows.forEach((rowEl) => {
  rowEl.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    selectVolunteerRow(rowEl);
  });
});

document.querySelectorAll('.project-preview-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    openImageModal(btn.dataset.previewImg, btn.dataset.previewTitle || 'Project Screenshot');
  });
});

certModalClose.addEventListener('click', () => closeModalElement(certModal));
certModal.addEventListener('click', (e) => {
  if (e.target === certModal) closeModalElement(certModal);
});

modalClose.addEventListener('click', () => closeModalElement(thanksModal));
thanksModal.addEventListener('click', (e) => {
  if (e.target === thanksModal) closeModalElement(thanksModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (certModal.classList.contains('show')) closeModalElement(certModal);
    if (thanksModal.classList.contains('show')) closeModalElement(thanksModal);
    if (navLinks.classList.contains('open')) setMenuOpen(false);
  }
});

// ─── CONTACT FORM VALIDATION & EMAIL DELIVERY ─────────────
const INQUIRY_EMAIL = 'salazar.clarisse.jem.t@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;

const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
const nameInput = document.getElementById('fname');
const emailInput = document.getElementById('femail');
const subjectInput = document.getElementById('fsubject');
const messageInput = document.getElementById('fmessage');
const submitBtn = document.getElementById('contactSubmitBtn');

function setFieldError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (message) {
    inputEl.setAttribute('aria-invalid', 'true');
    if (errorEl) errorEl.textContent = message;
  } else {
    inputEl.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
  }
}

[
  [nameInput, 'fnameError'],
  [emailInput, 'femailError'],
  [messageInput, 'fmessageError'],
].forEach(([inputEl, errorId]) => {
  inputEl.addEventListener('input', () => setFieldError(inputEl, errorId, ''));
});

let isSendingInquiry = false;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (isSendingInquiry) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const subject = subjectInput ? subjectInput.value.trim() : '';
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let firstInvalid = null;

  if (!name) {
    setFieldError(nameInput, 'fnameError', 'Please enter your full name.');
    firstInvalid = firstInvalid || nameInput;
  } else {
    setFieldError(nameInput, 'fnameError', '');
  }

  if (!email) {
    setFieldError(emailInput, 'femailError', 'Please enter your email address.');
    firstInvalid = firstInvalid || emailInput;
  } else if (!emailPattern.test(email)) {
    setFieldError(emailInput, 'femailError', 'Please enter a valid email address.');
    firstInvalid = firstInvalid || emailInput;
  } else {
    setFieldError(emailInput, 'femailError', '');
  }

  if (!message) {
    setFieldError(messageInput, 'fmessageError', 'Please write a short message.');
    firstInvalid = firstInvalid || messageInput;
  } else {
    setFieldError(messageInput, 'fmessageError', '');
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const finalSubject = subject || `Portfolio Inquiry from ${name}`;
  isSendingInquiry = true;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        _subject: finalSubject,
        _replyto: email,
        message,
        _template: 'table',
      }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error(result.message || 'Email delivery failed');
    }

    successMsg.textContent = `Your inquiry has been sent to ${INQUIRY_EMAIL}! Thank you for reaching out — I'll reply soon.`;
    successMsg.style.display = 'block';
    modalMessage.textContent = `Thank you for contacting me, ${name}! Your inquiry has been delivered to ${INQUIRY_EMAIL}.`;
    form.reset();
    openModalElement(thanksModal, modalClose);
  } catch (err) {
    const mailtoSubject = encodeURIComponent(finalSubject);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${INQUIRY_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
    successMsg.textContent = `Opening your email app to send this inquiry directly to ${INQUIRY_EMAIL}.`;
    successMsg.style.display = 'block';
  } finally {
    isSendingInquiry = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        'Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    }
    setTimeout(() => {
      successMsg.style.display = 'none';
    }, 7000);
  }
});

// ─── GREETING BASED ON TIME ───────────────────────────────
function setGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Good Evening — Welcome to My Portfolio';
  if (hour < 12) greeting = 'Good Morning — Welcome to My Portfolio';
  else if (hour < 18) greeting = 'Good Afternoon — Welcome to My Portfolio';

  const el = document.getElementById('heroGreeting');
  if (el) el.textContent = greeting;
}
setGreeting();

// ─── SMOOTH ACTIVE NAV HIGHLIGHT ─────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => a.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((s) => sectionObserver.observe(s));
}
