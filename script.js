// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu after clicking a link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// Fallback if profile photo fails to load
const photo = document.querySelector('.hero-photo-card img');
if (photo) {
  photo.addEventListener('error', () => {
    photo.style.minHeight = '320px';
    photo.alt = 'Add assets/profile.jpg';
  });
}
