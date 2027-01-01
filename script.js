// Language: Turkish is in the HTML, English in data-en attributes.
const META = {
  tr: { title: document.title, desc: document.querySelector('meta[name=description]').content },
  en: { title: 'FIPU Entertainment', desc: 'FIPU is a game studio of seven friends studying Digital Game Design. Our first games are coming soon.' }
};
const nav = document.querySelector('nav');
const navLabel = { tr: nav.getAttribute('aria-label'), en: nav.dataset.enLabel };
const texts = [...document.querySelectorAll('[data-en]')].map(el => ({ el, tr: el.textContent, en: el.dataset.en }));
const langButton = document.getElementById('lang');

// Storage can be blocked by the browser; the page must still work.
const store = {
  get() { try { return localStorage.getItem('lang'); } catch { return null; } },
  set(v) { try { localStorage.setItem('lang', v); } catch {} }
};

function setLang(lang) {
  document.documentElement.lang = lang;
  texts.forEach(t => { t.el.textContent = t[lang]; });
  document.title = META[lang].title;
  document.querySelector('meta[name=description]').content = META[lang].desc;
  nav.setAttribute('aria-label', navLabel[lang]);
  langButton.textContent = lang === 'tr' ? 'English' : 'Türkçe';
  langButton.lang = lang === 'tr' ? 'en' : 'tr';
}

const saved = store.get();
setLang(saved === 'tr' || saved === 'en' ? saved : (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
langButton.hidden = false;
langButton.addEventListener('click', () => {
  const next = document.documentElement.lang === 'tr' ? 'en' : 'tr';
  store.set(next);
  setLang(next);
});

// Letters: squash, jump, land.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const letters = [...document.querySelectorAll('.logo button')];

function jump(el) {
  el.getAnimations().filter(a => a.id === 'jump').forEach(a => a.cancel());
  // With reduced motion the letter only gives a little where it stands.
  if (calm.matches) {
    el.animate([{ transform: 'none' }, { transform: 'scale(1.03, .93)' }, { transform: 'none' }], { duration: 260, id: 'jump', easing: 'ease-out' });
    return;
  }
  const tilt = (Math.random() * 16 - 8).toFixed(1);
  el.animate([
    { transform: 'none', easing: 'ease-out' },
    { transform: 'scale(1.12, .72)', offset: .16, easing: 'cubic-bezier(.2,.7,.4,1)' },
    { transform: `translateY(-62%) rotate(${tilt}deg) scale(.95, 1.07)`, offset: .48, easing: 'cubic-bezier(.6,0,.8,.3)' },
    { transform: 'scale(.97, 1.04)', offset: .74, easing: 'ease-out' },
    { transform: 'scale(1.12, .8)', offset: .82, easing: 'ease-out' },
    { transform: 'scale(.98, 1.04)', offset: .92 },
    { transform: 'none' }
  ], { duration: 820, id: 'jump' });
}

letters.forEach(el => el.addEventListener('click', () => jump(el)));
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const key = e.key === 'ı' || e.key === 'İ' ? 'i' : e.key.toLowerCase();
  const el = letters.find(l => l.dataset.key === key);
  if (el) jump(el);
});

// One entrance: the letters drop onto the ground in order.
if (!calm.matches) letters.forEach((el, n) => el.animate([
  { transform: 'translateY(-420%) rotate(-6deg)', easing: 'cubic-bezier(.5,0,.9,.5)' },
  { transform: 'scale(.97, 1.04)', offset: .6, easing: 'ease-out' },
  { transform: 'scale(1.14, .76)', offset: .72, easing: 'ease-out' },
  { transform: 'scale(.97, 1.05)', offset: .87 },
  { transform: 'none' }
], { duration: 850, delay: 150 + n * 130, fill: 'backwards' }));
