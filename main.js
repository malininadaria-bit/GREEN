// GREEN — Home Goods
// main.js

// Mobile nav toggle
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.nav-hamburger');
  if (menu.classList.contains('open') && !menu.contains(e.target) && e.target !== hamburger) {
    menu.classList.remove('open');
  }
});

// Contact form submission
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const success = document.getElementById('formSuccess');

  // Basic validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  if (!name || !email) return;

  // Here you would normally send data to a backend or service like Formspree.
  // Example with Formspree (free tier):
  //   1. Create account at https://formspree.io
  //   2. Create a new form and copy your endpoint URL
  //   3. Replace the fetch URL below:
  //
  // fetch('https://formspree.io/f/YOUR_FORM_ID', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ name, email, question: form.question.value, subscribe: form.subscribe.checked })
  // });

  form.reset();
  form.style.display = 'none';
  success.style.display = 'block';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
