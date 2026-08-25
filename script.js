/* ============================================================
   ULTRA PORTFOLIO V3 — script.js
   Loader · Cursor · Aurora Blob · 3D Grid Canvas
   Typewriter · Reveal · Counters · Skills · Form
   ============================================================ */

'use strict';

/* ============================================================
   LOADER
   ============================================================ */
const loader      = document.getElementById('loader');
const loaderBar   = document.getElementById('loaderBar');
const loaderStatus = document.getElementById('loaderStatus');

const STEPS = [
  [20,  'initializing...'],
  [40,  'loading assets...'],
  [65,  'building UI...'],
  [85,  'almost ready...'],
  [100, 'welcome 🚀'],
];

let si = 0;
function runLoader() {
  if (si >= STEPS.length) {
    setTimeout(() => {
      loader.classList.add('exit');
      setTimeout(() => loader.remove(), 900);
      onLoaderDone();
    }, 400);
    return;
  }
  const [pct, txt] = STEPS[si++];
  loaderBar.style.width = pct + '%';
  loaderStatus.textContent = txt;
  setTimeout(runLoader, 320 + Math.random() * 280);
}
runLoader();

function onLoaderDone() {
  // Trigger hero reveals
  document.querySelectorAll('#hero [data-reveal], #hero [data-reveal-right]').forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 120);
  });
  initParticles();
  draw3DGrid();
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const curOuter = document.getElementById('cur-outer');
const curInner = document.getElementById('cur-inner');
const curLabel = document.getElementById('cur-label');

let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let ox = mx, oy = my; // outer lags

window.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (curInner) {
    curInner.style.left = mx + 'px';
    curInner.style.top  = my + 'px';
  }
  // aurora blobs follow
  moveBlobs(mx, my);
}, { passive: true });

function lerpCursor() {
  ox += (mx - ox) * 0.15;
  oy += (my - oy) * 0.15;
  if (curOuter) {
    curOuter.style.left = ox + 'px';
    curOuter.style.top  = oy + 'px';
  }
  requestAnimationFrame(lerpCursor);
}
lerpCursor();

// Global hover state delegation
document.addEventListener('mouseover', e => {
  const target = e.target;
  if (target.closest('a, button, .tg-item, .proj-card, .cl-item, .cert-card, .btn-cert-view, .cert-modal-close')) {
    document.body.classList.add('cur-expand');
  }
  if (target.closest('input, textarea')) {
    document.body.classList.add('cur-text');
  }
  const labeled = target.closest('.plink, .btn-gold, .btn-ghost, .btn-resume, .btn-cert-view');
  if (labeled && curLabel) {
    curLabel.textContent = labeled.dataset.curLabel || (labeled.classList.contains('btn-cert-view') ? 'View' : 'Click');
    document.body.classList.add('cur-label-show');
    curLabel.style.left = mx + 'px';
    curLabel.style.top  = my + 'px';
  }
});

document.addEventListener('mouseout', e => {
  const target = e.target;
  if (target.closest('a, button, .tg-item, .proj-card, .cl-item, .cert-card, .btn-cert-view, .cert-modal-close')) {
    document.body.classList.remove('cur-expand');
  }
  if (target.closest('input, textarea')) {
    document.body.classList.remove('cur-text');
  }
  if (target.closest('.plink, .btn-gold, .btn-ghost, .btn-resume, .btn-cert-view')) {
    document.body.classList.remove('cur-label-show');
  }
});

/* ============================================================
   AURORA BLOBS
   ============================================================ */
const blob1 = document.getElementById('blob1');
const blob2 = document.getElementById('blob2');
const blob3 = document.getElementById('blob3');
let b1x = 200, b1y = 300, b2x = 600, b2y = 200, b3x = 400, b3y = 400;
let tbx = 200, tby = 300;

function moveBlobs(x, y) {
  tbx = x; tby = y;
}

function animBlobs() {
  // Blob 1 follows cursor closely
  b1x += (tbx - b1x - 300) * 0.06;
  b1y += (tby - b1y - 300) * 0.06;
  // Blob 2 follows with offset and lag
  b2x += (tbx - b2x - 250 + 150) * 0.04;
  b2y += (tby - b2y - 250 - 100) * 0.04;
  // Blob 3 lazy
  b3x += (tbx - b3x - 200 - 80) * 0.025;
  b3y += (tby - b3y - 200 + 60) * 0.025;

  if (blob1) { blob1.style.left = b1x + 'px'; blob1.style.top = b1y + 'px'; }
  if (blob2) { blob2.style.left = b2x + 'px'; blob2.style.top = b2y + 'px'; }
  if (blob3) { blob3.style.left = b3x + 'px'; blob3.style.top = b3y + 'px'; }
  requestAnimationFrame(animBlobs);
}
animBlobs();

/* ============================================================
   3D PERSPECTIVE GRID CANVAS
   ============================================================ */
function draw3DGrid() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0.35;';
  hero.insertBefore(canvas, hero.firstChild);

  function resize() {
    canvas.width  = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
    renderGrid();
  }

  function renderGrid() {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const vp = { x: W / 2, y: H * 0.38 }; // vanishing point
    const LINES_H = 16, LINES_V = 20;
    const horizon = vp.y;

    ctx.strokeStyle = 'rgba(212,160,23,0.12)';
    ctx.lineWidth = 0.8;

    // Horizontal lines (parallel, below horizon)
    for (let i = 0; i <= LINES_H; i++) {
      const t = i / LINES_H;
      const eased = t * t; // perspective compression
      const y = horizon + eased * (H - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.globalAlpha = 0.05 + t * 0.3;
      ctx.stroke();
    }

    // Vertical lines converging to vanishing point
    for (let i = 0; i <= LINES_V; i++) {
      const x = (i / LINES_V) * W;
      ctx.beginPath();
      ctx.moveTo(vp.x + (x - vp.x) * 0, horizon);
      ctx.lineTo(x, H);
      ctx.globalAlpha = 0.15;
      ctx.stroke();
    }

    // Gradient overlay to fade at top
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(5,5,5,1)');
    grad.addColorStop(0.35, 'rgba(5,5,5,0)');
    grad.addColorStop(1, 'rgba(5,5,5,0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  resize();
  window.addEventListener('resize', resize);
}

/* ============================================================
   HERO PARTICLES (interactive)
   ============================================================ */
let heroCtx, heroCanvas, hParticles = [];

function initParticles() {
  heroCanvas = document.getElementById('heroCanvas');
  if (!heroCanvas) return;
  heroCtx = heroCanvas.getContext('2d');

  function resize() {
    heroCanvas.width  = window.innerWidth;
    heroCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 90; i++) {
    hParticles.push({
      x: Math.random() * heroCanvas.width,
      y: Math.random() * heroCanvas.height,
      vx: (Math.random() - .5) * .45,
      vy: (Math.random() - .5) * .45,
      r: Math.random() * 1.5 + .3,
      alpha: Math.random() * .4 + .1,
      gold: Math.random() > .35,
    });
  }
  drawParticles();
}

function drawParticles() {
  if (!heroCtx) return;
  const W = heroCanvas.width, H = heroCanvas.height;
  heroCtx.clearRect(0, 0, W, H);

  hParticles.forEach(p => {
    // Mouse repel
    const dx = p.x - mx, dy = p.y - my;
    const d  = Math.sqrt(dx * dx + dy * dy);
    if (d < 120 && d > 0) {
      const f = (120 - d) / 120;
      p.x += (dx / d) * f * 2.2;
      p.y += (dy / d) * f * 2.2;
    }

    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;

    heroCtx.beginPath();
    heroCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    heroCtx.fillStyle = p.gold
      ? `rgba(212,160,23,${p.alpha})`
      : `rgba(255,255,255,${p.alpha * .28})`;
    heroCtx.fill();
  });

  // Connecting lines
  for (let i = 0; i < hParticles.length; i++) {
    for (let j = i + 1; j < hParticles.length; j++) {
      const dx = hParticles[i].x - hParticles[j].x;
      const dy = hParticles[i].y - hParticles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 110) {
        heroCtx.beginPath();
        heroCtx.moveTo(hParticles[i].x, hParticles[i].y);
        heroCtx.lineTo(hParticles[j].x, hParticles[j].y);
        heroCtx.strokeStyle = `rgba(212,160,23,${.07 * (1 - d / 110)})`;
        heroCtx.lineWidth = .5;
        heroCtx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}

/* ============================================================
   TYPEWRITER
   ============================================================ */
// Typewriter roles
const ROLES = [
  'AI & ML Developer',
  'Generative AI & LLM Builder',
  'IIT Jammu AI Trainee',
  'Agentic AI & n8n Specialist',
  'B.Tech CSE (AI & ML) @ GLA'
];
let ri = 0, ci = 0, del = false;
const twEl = document.getElementById('typewriter');
if (twEl) {
  function typeLoop() {
    const cur = ROLES[ri];
    twEl.textContent = del ? cur.substring(0, ci--) : cur.substring(0, ci++);
    let speed = del ? 50 : 85;
    if (!del && ci === cur.length + 1) { speed = 2200; del = true; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % ROLES.length; speed = 350; }
    setTimeout(typeLoop, speed);
  }
  typeLoop();
}

/* ============================================================
   NAVBAR
   ============================================================ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

// Hamburger
const ham = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (ham && navLinks) {
  ham.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.cssText = open ? '' : `
      display:flex; flex-direction:column; position:fixed;
      top:70px; left:0; right:0;
      background:rgba(5,5,5,0.97); backdrop-filter:blur(20px);
      padding:24px 32px; gap:24px;
      border-bottom:1px solid rgba(212,160,23,0.15);
      z-index:999;
    `;
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.style.cssText = '');
  });
}

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
const progBar = document.getElementById('scroll-prog');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  if (progBar) progBar.style.width = (scrolled / total * 100) + '%';
});

/* ============================================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================================ */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('revealed');
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-reveal], [data-reveal-right]').forEach(el => {
  // Hero elements handled after loader
  if (!el.closest('#hero')) revObs.observe(el);
});

// Stagger grid items
const staggerObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const siblings = e.target.parentElement.querySelectorAll('[data-reveal-stagger]');
      siblings.forEach((el, i) => {
        setTimeout(() => el.classList.add('revealed'), i * 70);
      });
      staggerObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
const firstStagger = document.querySelector('[data-reveal-stagger]');
if (firstStagger) staggerObs.observe(firstStagger);

// Cards
const cardObs = new IntersectionObserver((entries) => {
  entries.forEach((e, idx) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0) scale(1)';
      }, idx * 100);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.proj-card, .tg-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px) scale(.97)';
  el.style.transition = 'opacity .6s var(--spring), transform .6s var(--spring)';
  cardObs.observe(el);
});

// Timeline entries
const tlObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateX(0)';
      }, i * 150);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.tl-entry').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateX(-20px)';
  el.style.transition = 'opacity .7s var(--spring), transform .7s var(--spring)';
  tlObs.observe(el);
});

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */
function animCount(el, target, dur = 1600) {
  let start;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    el.textContent = Math.floor(p * p * target); // eased
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num[data-count]').forEach(el => {
        animCount(el, parseInt(el.dataset.count));
      });
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
const statsCard = document.querySelector('.stats-card');
if (statsCard) countObs.observe(statsCard);

/* ============================================================
   SKILL BARS
   ============================================================ */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sb-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });
const skillSec = document.getElementById('skills');
if (skillSec) skillObs.observe(skillSec);

/* ============================================================
   ACTIVE NAV LINK HIGHLIGHT
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const nls = document.querySelectorAll('.nl');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) cur = s.id; });
  nls.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${cur}` ? '#d4a017' : '';
  });
});

/* ============================================================
   AVATAR TILT (3D follow mouse)
   ============================================================ */
const avatarScene = document.getElementById('avatarScene');
if (avatarScene) {
  document.addEventListener('mousemove', e => {
    const r = avatarScene.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top  + r.height / 2;
    const dx = (e.clientX - cx) / (window.innerWidth / 2);
    const dy = (e.clientY - cy) / (window.innerHeight / 2);
    avatarScene.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 12}deg)`;
    avatarScene.style.transition = 'transform 0.1s linear';
  });
  avatarScene.addEventListener('mouseleave', () => {
    avatarScene.style.transform = '';
    avatarScene.style.transition = 'transform 0.6s var(--spring)';
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
const form = document.getElementById('contactForm');
const fStatus = document.getElementById('formStatus');
const fBtnLabel = document.getElementById('formBtnLabel');

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (fBtnLabel) fBtnLabel.textContent = '⏳ Sending...';

    // ✏️ OPTION: Uncomment + set your Formspree URL to go live
    // const FORMSPREE = 'https://formspree.io/f/YOUR_FORM_ID';
    // try {
    //   const res = await fetch(FORMSPREE, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    //     body: JSON.stringify({
    //       name: form.fn.value, email: form.fe.value,
    //       subject: form.fs.value, message: form.fm.value,
    //     }),
    //   });
    //   if (fStatus) fStatus.textContent = res.ok ? '✅ Sent! I\'ll reply soon 🚀' : '❌ Something went wrong.';
    // } catch { if (fStatus) fStatus.textContent = '❌ Network error.'; }

    // Mock (remove once Formspree is ready)
    await new Promise(r => setTimeout(r, 1200));
    if (fStatus) fStatus.textContent = '✅ Message received! Will reply ASAP 🚀';
    form.reset();
    if (fBtnLabel) fBtnLabel.textContent = '⚡ Send It';
  });
}

/* ============================================================
   SMOOTH ANCHOR SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ============================================================
   CERTIFICATE MODAL HANDLERS
   ============================================================ */
const certModal = document.getElementById('certModal');
const modalTitle = document.getElementById('modalTitle');
const modalSub = document.getElementById('modalSub');
const modalIcon = document.getElementById('modalIcon');
const modalImg = document.getElementById('modalImg');
const modalNote = document.getElementById('modalNote');
const modalLink = document.getElementById('modalLink');

function openCertModal(title, subtitle, icon, imageSrc, note, linkedinUrl) {
  if (!certModal) return;
  if (modalTitle) modalTitle.textContent = title;
  if (modalSub) modalSub.textContent = subtitle;
  if (modalIcon) modalIcon.textContent = icon || '📜';
  if (modalNote) modalNote.textContent = note || '✓ Verified Credential';

  const fallback = document.getElementById('modalImgFallback');

  if (modalImg) {
    // Reset first
    modalImg.style.display = 'none';
    if (fallback) fallback.style.display = 'none';

    if (imageSrc && imageSrc.trim() !== '') {
      // Create a fresh image to avoid cache/stale issues
      const testImg = new Image();
      testImg.onload = function() {
        modalImg.src = imageSrc;
        modalImg.style.display = 'block';
        if (fallback) fallback.style.display = 'none';
      };
      testImg.onerror = function() {
        modalImg.style.display = 'none';
        if (fallback) fallback.style.display = 'flex';
      };
      testImg.src = imageSrc;
    } else {
      // No image provided
      modalImg.style.display = 'none';
      if (fallback) fallback.style.display = 'flex';
    }
  }

  if (modalLink) {
    if (linkedinUrl) {
      modalLink.href = linkedinUrl;
      modalLink.style.display = 'inline-flex';
    } else {
      modalLink.style.display = 'none';
    }
  }
  
  certModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCertModal(e) {
  if (e && e.target && e.target !== certModal && !e.target.classList.contains('cert-modal-close')) {
    return;
  }
  if (certModal) certModal.classList.remove('active');
  document.body.style.overflow = '';
}

// ESC key closes modals
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (certModal && certModal.classList.contains('active')) closeCertModal();
    if (cmdModal && cmdModal.classList.contains('active')) closeCmdModal();
  }
  // Ctrl+K or Cmd+K opens Cyber Terminal
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    toggleCmdModal();
  }
});

/* ============================================================
   WEB AUDIO API SYNTHESIZER (CYBER SFX)
   ============================================================ */
let audioCtx = null;
let sfxEnabled = true;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSynth(type) {
  if (!sfxEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    if (type === 'click') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'hover') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'chime') {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.15, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.35);
      });
    } else if (type === 'matrix') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.25);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (e) {}
}

const sfxToggleBtn = document.getElementById('sfxToggle');
const sfxStateTxt = document.getElementById('sfxState');
if (sfxToggleBtn) {
  sfxToggleBtn.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    if (sfxStateTxt) sfxStateTxt.textContent = sfxEnabled ? 'ON' : 'OFF';
    sfxToggleBtn.classList.toggle('muted', !sfxEnabled);
    if (sfxEnabled) playSynth('chime');
  });
}

// Global click/hover sound effects
document.addEventListener('click', e => {
  if (e.target.closest('a, button, .cqp-btn, .pcl, .plink, .tg-item')) {
    playSynth('click');
  }
});

/* ============================================================
   SPOTLIGHT SHINE EFFECT ON CARDS
   ============================================================ */
document.querySelectorAll('.glass').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

/* ============================================================
   CYBER TERMINAL CLI (Ctrl+K)
   ============================================================ */
const cmdModal = document.getElementById('cmdModal');
const cmdToggle = document.getElementById('cmdToggle');
const cmdInput = document.getElementById('cmdInput');
const cmdOutput = document.getElementById('cmdOutput');

function toggleCmdModal() {
  if (!cmdModal) return;
  if (cmdModal.classList.contains('active')) {
    closeCmdModal();
  } else {
    openCmdModal();
  }
}

function openCmdModal() {
  if (!cmdModal) return;
  cmdModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  playSynth('chime');
  setTimeout(() => { if (cmdInput) cmdInput.focus(); }, 100);
}

function closeCmdModal(e) {
  if (e && e.target && e.target !== cmdModal && !e.target.classList.contains('cmd-dot')) {
    return;
  }
  if (cmdModal) cmdModal.classList.remove('active');
  document.body.style.overflow = '';
}

if (cmdToggle) {
  cmdToggle.addEventListener('click', openCmdModal);
}

if (cmdInput) {
  cmdInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const val = cmdInput.value.trim();
      if (val) {
        execCmd(val);
        cmdInput.value = '';
      }
    }
  });
}

function execCmd(raw) {
  const cmd = raw.toLowerCase().trim();
  playSynth('click');

  // Echo user input
  const echo = document.createElement('div');
  echo.className = 'cmd-line';
  echo.innerHTML = `<span class="cmd-prompt">visitor@naitik-os:~$</span> <strong>${raw}</strong>`;
  cmdOutput.appendChild(echo);

  const res = document.createElement('div');
  res.className = 'cmd-line cmd-res-line';

  switch (cmd) {
    case 'help':
      res.innerHTML = `
        <span class="cmd-res-gold">⚡ Available System Commands:</span><br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">projects</span> &nbsp;&nbsp;&nbsp;— View shipped projects & live links<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">skills</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— View technical stack & proficiency<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">certs</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— View IIT Jammu, Azure, n8n credentials<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">github</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— Open GitHub profile (@natiksingh700)<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">linkedin</span> &nbsp;&nbsp;&nbsp;— Open LinkedIn profile<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">contact</span> &nbsp;&nbsp;&nbsp;&nbsp;— View email and direct contact methods<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">matrix</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— Toggle interactive Matrix Rain effect<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">clear</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— Clear terminal screen<br/>
        &nbsp;&nbsp;• <span class="cmd-res-cyan">whoami</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— Display system user info
      `;
      break;

    case 'projects':
      res.innerHTML = `
        <span class="cmd-res-gold">🚀 Shipped Projects:</span><br/>
        1. <strong>PRIME STREAM</strong> (OTT Platform) → <a href="https://ott-platform-cpqv-ten.vercel.app/" target="_blank" class="gold">[Live Demo]</a><br/>
        2. <strong>ResultForge</strong> (Result Generator) → <a href="https://lnkd.in/gWK8-GCk" target="_blank" class="gold">[Live Demo]</a><br/>
        3. <strong>VOYX Dashboard</strong> (Admin Dashboard) → <a href="https://natiksingh700.github.io/Dashboard-/" target="_blank" class="gold">[Live Demo]</a>
      `;
      break;

    case 'skills':
      res.innerHTML = `
        <span class="cmd-res-gold">🛠️ Technical Stack:</span><br/>
        • <strong>Programming:</strong> Python, Java, C/C++, JavaScript, HTML5, CSS3<br/>
        • <strong>Web &amp; Backend:</strong> React, Tailwind CSS, Node.js<br/>
        • <strong>AI &amp; ML:</strong> Machine Learning, Generative AI, AI Agents, NLP, PyTorch, Hugging Face, Transformers<br/>
        • <strong>Databases:</strong> PostgreSQL, MongoDB, MySQL<br/>
        • <strong>Tools &amp; Cloud:</strong> Git, GitHub, VS Code, Jupyter, Vercel, Microsoft Azure, n8n
      `;
      break;

    case 'certs':
      res.innerHTML = `
        <span class="cmd-res-gold">🏆 Verified Credentials &amp; Certifications:</span><br/>
        1. <strong>IIT Jammu:</strong> AI/ML Summer Training &amp; Internship (Summer School 2026)<br/>
        2. <strong>Microsoft:</strong> Azure Fundamentals (AZ-900)<br/>
        3. <strong>n8n Academy:</strong> Workflow Automation: Essentials<br/>
        4. <strong>Skill India / NSDC:</strong> Web Design &amp; Development
      `;
      break;

    case 'github':
      window.open('https://github.com/natiksingh700', '_blank');
      res.innerHTML = `<span class="cmd-res-green">✓ Opening GitHub: https://github.com/natiksingh700</span>`;
      break;

    case 'linkedin':
      window.open('https://www.linkedin.com/in/naitik-singh-7a1520381', '_blank');
      res.innerHTML = `<span class="cmd-res-green">✓ Opening LinkedIn profile...</span>`;
      break;

    case 'resume':
    case 'cv':
      window.open('resume.pdf', '_blank');
      res.innerHTML = `<span class="cmd-res-green">✓ Opening Naitik Singh's Resume (PDF)...</span>`;
      break;

    case 'contact':
      res.innerHTML = `
        <span class="cmd-res-gold">📬 Contact Coordinates:</span><br/>
        • Email: <a href="mailto:natiksingh700@gmail.com" class="gold">natiksingh700@gmail.com</a><br/>
        • Phone / WhatsApp: <a href="tel:+917300746351" class="gold">+91 7300746351</a><br/>
        • Location: <span class="cmd-res-cyan">Mathura, Uttar Pradesh, India</span><br/>
        • GitHub: <a href="https://github.com/natiksingh700" target="_blank" class="gold">@natiksingh700</a><br/>
        • LinkedIn: <a href="https://www.linkedin.com/in/naitik-singh-7a1520381" target="_blank" class="gold">Naitik Singh</a>
      `;
      break;

    case 'matrix':
      toggleMatrixRain();
      res.innerHTML = `<span class="cmd-res-green">⚡ Matrix Rain mode toggled! Click anywhere on screen to dismiss.</span>`;
      break;

    case 'whoami':
      res.innerHTML = `<span class="cmd-res-cyan">Naitik Singh</span> — B.Tech Computer Science (AI &amp; ML) @ GLA University (2025–2029) | IIT Jammu Trainee | AI, LLMs &amp; Automations.`;
      break;

    case 'clear':
      cmdOutput.innerHTML = '';
      return;

    case 'exit':
    case 'quit':
      closeCmdModal();
      return;

    default:
      res.innerHTML = `<span class="cmd-res-muted">Command not recognized: "${raw}". Type <strong class="gold">help</strong> for list of commands.</span>`;
  }

  cmdOutput.appendChild(res);
  cmdOutput.scrollTop = cmdOutput.scrollHeight;
}

/* ============================================================
   MATRIX RAIN CANVAS ENGINE
   ============================================================ */
const matrixCanvas = document.getElementById('matrixCanvas');
let matrixCtx = null;
let matrixAnimId = null;
let matrixColumns = [];
let matrixActive = false;

function initMatrix() {
  if (!matrixCanvas) return;
  matrixCtx = matrixCanvas.getContext('2d');
  matrixCanvas.width = window.innerWidth;
  matrixCanvas.height = window.innerHeight;
  const cols = Math.floor(matrixCanvas.width / 18);
  matrixColumns = Array(cols).fill(1);
}

function drawMatrixFrame() {
  if (!matrixActive || !matrixCtx) return;
  matrixCtx.fillStyle = 'rgba(0, 0, 0, 0.06)';
  matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

  matrixCtx.font = '14px "Fira Code", monospace';
  const chars = '01NAITIKSINGH0101XYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ';

  for (let i = 0; i < matrixColumns.length; i++) {
    const char = chars.charAt(Math.floor(Math.random() * chars.length));
    const x = i * 18;
    const y = matrixColumns[i] * 18;

    // Glowing green with rare gold leads
    matrixCtx.fillStyle = Math.random() > 0.95 ? '#d4a017' : '#00ff66';
    matrixCtx.fillText(char, x, y);

    if (y > matrixCanvas.height && Math.random() > 0.975) {
      matrixColumns[i] = 0;
    }
    matrixColumns[i]++;
  }

  matrixAnimId = requestAnimationFrame(drawMatrixFrame);
}

function toggleMatrixRain() {
  if (!matrixCanvas) return;
  matrixActive = !matrixActive;
  matrixCanvas.classList.toggle('active', matrixActive);

  if (matrixActive) {
    playSynth('matrix');
    initMatrix();
    drawMatrixFrame();
  } else {
    cancelAnimationFrame(matrixAnimId);
    if (matrixCtx) matrixCtx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
  }
}

if (matrixCanvas) {
  matrixCanvas.addEventListener('click', () => {
    if (matrixActive) toggleMatrixRain();
  });
}

window.addEventListener('resize', () => {
  if (matrixActive) initMatrix();
});



