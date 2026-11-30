import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createIcons, BookOpenCheck, Lightbulb, SplinePointer, Trophy, Sun, Moon } from 'lucide';

gsap.registerPlugin(ScrollTrigger);

// Íconos de #metodo: 36px, trazo 1.25 (el color #EB6137 viene de CSS vía currentColor)
createIcons({
  icons: { BookOpenCheck, Lightbulb, SplinePointer, Trophy },
  attrs: { width: 36, height: 36, 'stroke-width': 1.25 },
});
// Íconos del botón de tema: 17px, trazo 1.75
createIcons({
  icons: { Sun, Moon },
  nameAttr: 'data-lucide-sm',
  attrs: { width: 17, height: 17, 'stroke-width': 1.75 },
});

/* ---------- Botón de tema (revelado radial desde el botón) ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById('theme-btn');
function applyTheme(next) {
  root.dataset.theme = next;
  try { localStorage.setItem('yartz-theme', next); } catch (e) {}
}
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  themeBtn.blur();

  if (document.startViewTransition && !reduce) {
    const vt = document.startViewTransition(() => applyTheme(next));
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 1150, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  } else {
    root.classList.add('theme-anim');
    applyTheme(next);
    setTimeout(() => root.classList.remove('theme-anim'), 450);
  }
});

const HERO_END = 0.16; // el hero sale entre 0 y 16%
const SERVICES = 4;
const SEG = (1 - HERO_END) / SERVICES;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* ---------- Fondo: luz bajo el cursor con lerp (recorrido automático en táctil) ---------- */
const bg = document.getElementById('bg');
const light = { x: window.innerWidth / 2, y: window.innerHeight * 0.4, tx: window.innerWidth / 2, ty: window.innerHeight * 0.4 };
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  light.tx = e.clientX;
  light.ty = e.clientY;
  kick();
});

const autoPath = touch && !reduce;
let raf = 0;
let running = false;
function kick() {
  if (!running) { running = true; raf = requestAnimationFrame(frame); }
}
function frame(t) {
  if (autoPath) {
    // recorrido lento tipo Lissajous
    const s = t / 1000;
    light.tx = window.innerWidth * (0.5 + 0.34 * Math.sin(s * 0.28));
    light.ty = window.innerHeight * (0.45 + 0.28 * Math.sin(s * 0.19 + 1.3));
  }
  const k = reduce ? 1 : 0.08;
  light.x += (light.tx - light.x) * k;
  light.y += (light.ty - light.y) * k;
  bg.style.setProperty('--mouse-x', `${light.x.toFixed(1)}px`);
  bg.style.setProperty('--mouse-y', `${light.y.toFixed(1)}px`);
  // en reposo (cursor quieto) el loop se detiene: sin trabajo innecesario
  if (!autoPath && Math.abs(light.tx - light.x) < 0.1 && Math.abs(light.ty - light.y) < 0.1) {
    running = false;
    return;
  }
  raf = requestAnimationFrame(frame);
}
kick();
document.addEventListener('visibilitychange', () => {
  cancelAnimationFrame(raf);
  running = false;
  if (!document.hidden) kick();
});

/* ---------- Roller Text: cada palabra anima su propia entrada/salida ---------- */
const roller = document.getElementById('roller');
const rWords = [...roller.querySelectorAll('.roller-word')]; // Naming, Branding, UX/UI, Packaging
let rIndex = 0;
function fitRoller() {
  roller.style.width = `${Math.ceil(rWords[rIndex].offsetWidth) + 4}px`;
}
fitRoller();
document.fonts.ready.then(fitRoller);
window.addEventListener('resize', fitRoller);

if (!reduce) {
  setInterval(() => {
    if (document.hidden) return;
    const prev = rWords[rIndex];
    rIndex = (rIndex + 1) % rWords.length;
    const next = rWords[rIndex];
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    next.classList.add('is-active');
    fitRoller();
    // tras salir, vuelve a la posición de espera (abajo) sin transición
    setTimeout(() => prev.classList.remove('is-leaving'), 650);
  }, 2400);
}

/* ---------- UI del scrollytelling ---------- */
const hero = document.getElementById('hero');
const cue = document.getElementById('scroll-cue');
const stepper = document.getElementById('stepper');
const stageVisuals = document.getElementById('stage-visuals');
const svcs = [...stepper.querySelectorAll('.svc')];
const bars = svcs.map((s) => s.querySelector('.svc__bar i'));
const navPills = [...document.querySelectorAll('.pill')];
let active = -2;

function updateUI(p) {
  const h = clamp01(p / HERO_END);
  hero.style.opacity = String(1 - h);
  hero.style.transform = `translateY(${-h * 40}px) scale(${1 - h * 0.04})`;
  hero.style.visibility = h >= 1 ? 'hidden' : 'visible';
  cue.style.opacity = String(1 - clamp01(p / (HERO_END * 0.5)));

  const e = clamp01((p - HERO_END * 0.5) / (HERO_END * 0.5));
  stepper.style.opacity = String(e);
  stepper.style.transform = `translateY(${(1 - e) * 16}px) scale(${0.97 + e * 0.03})`;
  stepper.classList.toggle('is-on', e > 0.5);
  stepper.inert = e <= 0.5; // oculto = fuera del orden de tabulación

  const s = (p - HERO_END) / SEG;
  const idx = p < HERO_END ? -1 : Math.min(SERVICES - 1, Math.floor(s));
  svcs.forEach((el, i) => {
    el.classList.toggle('is-active', i === idx || (idx === -1 && e > 0 && i === 0));
    bars[i].style.transform = `scaleY(${i < idx ? 1 : i === idx ? clamp01(s - i) : 0})`;
  });

  if (idx !== active) {
    active = idx;
    stageVisuals.dataset.activeStep = String(Math.max(0, idx));
    navPills.forEach((n, i) => n.classList.toggle('is-active', i === (idx < 0 ? 0 : Math.min(idx + 1, 3))));
  }
}

ScrollTrigger.create({
  trigger: '.story',
  start: 'top top',
  end: 'bottom bottom',
  onUpdate: (self) => updateUI(self.progress),
  onRefresh: (self) => updateUI(self.progress),
});
updateUI(0);

// Pasos del stepper: accesibles por teclado, llevan a su tramo del scroll
svcs.forEach((el, i) => {
  const go = () => document.getElementById(`step-${i}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  el.addEventListener('click', go);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
  });
});

/* ---------- #metodo: entrada escalonada ligada al scroll ---------- */
const featureCards = gsap.utils.toArray('.feature-item__content');
if (!reduce && featureCards.length) {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    gsap.fromTo(
      featureCards,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.features', start: 'top 40%', end: 'bottom bottom', scrub: 0.6 },
      }
    );
  });
  mm.add('(max-width: 1023px)', () => {
    gsap.fromTo(
      featureCards,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        ease: 'power3.out',
        duration: 0.9,
        scrollTrigger: { trigger: '.features__grid', start: 'top 85%', toggleActions: 'play none none reverse' },
      }
    );
  });
}

ScrollTrigger.refresh();
window.addEventListener('load', () => ScrollTrigger.refresh());
