/* VCOM launch site — interactions
   1. Scroll-reveal via IntersectionObserver
   2. Sticky-nav active-section highlighting
   3. Persona card: staggered layer assembly + toxic-combination reveal
*/

// Mark JS active so CSS applies the hidden-until-revealed state.
// If this line never runs (JS disabled), all .reveal content stays visible.
document.documentElement.classList.add('js');

// ---------- 1. Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

revealEls.forEach((el) => revealObserver.observe(el));

// Safety net: if IntersectionObserver never fires (headless renderers, some
// embedded webviews), reveal everything so content is never stuck hidden.
setTimeout(() => {
  if (document.querySelectorAll('.reveal.in').length === 0) {
    revealEls.forEach((el) => el.classList.add('in'));
  }
}, 2500);

// ---------- 2. Sticky-nav active state ----------
const sections = [...document.querySelectorAll('section[id]')];
const navById = {};
document.querySelectorAll('.navlinks a').forEach((a) => {
  navById[a.getAttribute('href').slice(1)] = a;
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const link = navById[e.target.id];
    if (!link) return;
    if (e.isIntersecting) {
      document.querySelectorAll('.navlinks a.active').forEach((x) => x.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((s) => { if (navById[s.id]) navObserver.observe(s); });

// ---------- 3. Persona card assembly ----------
const card = document.getElementById('persona-card');
if (card) {
  const layers = card.querySelectorAll('.layer');
  const flag = document.getElementById('persona-flag');
  let played = false;

  const playAssembly = () => {
    if (played) return;
    played = true;
    layers.forEach((layer, i) => {
      setTimeout(() => layer.classList.add('in'), 350 + i * 280);
    });
    setTimeout(() => flag && flag.classList.add('in'), 350 + layers.length * 280 + 200);
  };

  // Play once the card is on screen (it's in the hero, so essentially on load)
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { playAssembly(); cardObserver.disconnect(); } });
  }, { threshold: 0.4 });
  cardObserver.observe(card);

  // Fallback for reduced-motion / immediate visibility
  window.addEventListener('load', () => setTimeout(playAssembly, 600));
}
