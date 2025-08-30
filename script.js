/* ========= Utilities ========= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ========= Navbar: mobile toggle ========= */
const menuBtn = $('#menuBtn');
const mobileMenu = $('#mobileMenu');
menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

/* ========= Smooth scroll & scrollspy ========= */
$$('a[data-nav]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      mobileMenu?.classList.add('hidden');
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const sections = ['#home','#about','#services','#contact'].map(id => $(id));
const navLinks = $$('a[data-nav]');
const onIntersect = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = `#${entry.target.id}`;
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
    }
  });
};
const spy = new IntersectionObserver(onIntersect, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(sec => spy.observe(sec));

/* ========= Sticky navbar shadow/bg ========= */
const root = document.documentElement;
const navbar = $('#navbar');
const setScrolled = () => {
  if (window.scrollY > 16) { root.classList.add('scrolled'); }
  else { root.classList.remove('scrolled'); }
};
setScrolled();
window.addEventListener('scroll', setScrolled);

/* ========= Reveal on scroll ========= */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      revealIO.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
$$('.reveal, .reveal-parent').forEach(el => revealIO.observe(el));

/* ========= Dynamic Services from JSON ========= */
async function loadServices() {
  try {
    const res = await fetch('data.json', { cache: 'no-store' });
    const data = await res.json();
    const grid = $('#servicesGrid');

    data.services.forEach(svc => {
      const card = document.createElement('article');
      card.className = [
        'glass','rounded-2xl','p-6',
        'border','border-white/10',
        'hover:border-yellow-300/40','transition','hover:-translate-y-1',
        'hover:shadow-[0_15px_45px_rgba(255,215,0,.15)]'
      ].join(' ');
      card.innerHTML = `
        <div class="flex items-start gap-4">
          <div class="h-11 w-11 shrink-0 rounded-xl bg-gradient-gold text-neutral-900 grid place-items-center text-xl font-extrabold">${svc.icon ?? '★'}</div>
          <div>
            <h3 class="text-lg font-semibold text-yellow-300">${svc.title}</h3>
            <p class="text-white/70 mt-1">${svc.desc}</p>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (err) {
    console.error('Failed to load services:', err);
    $('#servicesGrid').innerHTML = `<p class="text-center text-red-300">Failed to load services. Check <code>data.json</code>.</p>`;
  }
}
loadServices();

/* ========= Contact form (demo) ========= */
const form = $('#contactForm');
const statusEl = $('#formStatus');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Sending...';
  // demo only: fake delay
  await new Promise(r => setTimeout(r, 900));
  statusEl.textContent = 'Thank you! We’ll get back to you shortly.';
  form.reset();
});

/* ========= Footer year ========= */
$('#year').textContent = new Date().getFullYear();

/* ========= Back to top ========= */
$('#backTop')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
