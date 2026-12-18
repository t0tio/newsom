window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 350);
});

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (backToTop) backToTop.classList.toggle('show', window.scrollY > 500);
});
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

function buildMessage() {
  const name = document.getElementById('name')?.value || 'Customer';
  const phone = document.getElementById('phone')?.value || 'Not provided';
  const service = document.getElementById('serviceType')?.value || 'Moving Help';
  const crew = document.getElementById('crew')?.value || 'Not sure yet';
  const date = document.getElementById('date')?.value || 'Flexible';
  const location = document.getElementById('location')?.value || 'Pensacola area';
  const details = document.getElementById('details')?.value || 'No extra details';
  return `Hi Newsom Movers, I'd like a quote for a move.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nCrew: ${crew}\nDate: ${date}\nArea: ${location}\nDetails: ${details}`;
}

function sendSMS() {
  const msg = encodeURIComponent(buildMessage());
  window.location.href = `sms:8505031865?body=${msg}`;
}

function sendEmail() {
  const subject = encodeURIComponent('Move Quote Request - Newsom Movers');
  const body = encodeURIComponent(buildMessage());
  window.location.href = `mailto:newsommovers@gmail.com?subject=${subject}&body=${body}`;
}