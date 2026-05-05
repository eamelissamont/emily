const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});


const container = document.getElementById('particles');
const count = window.innerWidth < 768 ? 25 : 55;

for (let i = 0; i < count; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.cssText = `
    left: ${Math.random() * 100}%;
    top:  ${Math.random() * 100}%;
    --dur:   ${6 + Math.random() * 12}s;
    --delay: ${Math.random() * 10}s;
    width:   ${Math.random() < 0.5 ? 1.5 : 2.5}px;
    height:  ${Math.random() < 0.5 ? 1.5 : 2.5}px;
    opacity: ${0.1 + Math.random() * 0.5};
  `;
  container.appendChild(p);
}


const fadeEls = document.querySelectorAll(
  '.poem-card, .stat-card, .timeline-content, .legacy-card, .gallery-item'
);

const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = e.target.style.transform.replace('translateY(30px)', 'translateY(0)');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el, i) => {
  el.style.cssText += `
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease ${(i % 4) * 0.12}s, transform 0.7s ease ${(i % 4) * 0.12}s, border-color 0.3s, box-shadow 0.3s;
  `;
  obs.observe(el);
});


const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-primary-custom');
    const original = btn.textContent;
    btn.textContent = 'Enviado com Gratidão ✦';
    btn.style.background = '#7a9e6a';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}


const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});