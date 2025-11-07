// ==== NAVBAR TOGGLE (MOBILE) ====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

// ==== CONTACT FORM SUBMIT ====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('successMessage').style.display = 'block';
    form.reset();
  });
}
