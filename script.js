// Menu toggle for mobile
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.classList.toggle('hidden');
  });
  // Close menu when navigating
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

// Simple contact form handler (demo only)
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const message = data.get('message')?.toString().trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please complete all fields.';
      return;
    }

    // Simulate async submit
    formStatus.textContent = 'Sending...';
    setTimeout(() => {
      form.reset();
      formStatus.textContent = "Thanks — we'll contact you soon.";
      setTimeout(() => formStatus.textContent = '', 5000);
    }, 800);
  });
}

// Improve focus outline for keyboard users when using keyboard navigation
(function() {
  function handleFirstTab(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
    }
  }
  window.addEventListener('keydown', handleFirstTab);
})();

// Testimonials simple carousel
;(function(){
  const container = document.getElementById('testimonialsList');
  if (!container) return;
  const items = Array.from(container.querySelectorAll('blockquote'));
  if (items.length <= 1) return;
  let idx = 0;
  function show(i){
    items.forEach((it, j) => it.classList.toggle('hidden', j !== i));
  }
  show(0);
  setInterval(() => {
    idx = (idx + 1) % items.length;
    show(idx);
  }, 5000);
})();
