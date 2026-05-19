/* ============================================================
   SPICE GARDEN RESTAURANT — script.js
   Sections:
   1. Navbar — scroll shrink effect
   2. Menu — tab filter
   3. Contact Form — submit handler
   4. Reserve Button — smooth scroll
============================================================ */


/* ============================================================
   1. NAVBAR — Shrink on scroll
============================================================ */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 80) {
    navbar.classList.add('navbar--scrolled');
  } else {
    navbar.classList.remove('navbar--scrolled');
  }
});


/* ============================================================
   2. MENU TABS — Filter menu items by category
============================================================ */
const menuTabs = document.querySelectorAll('.menu__tab');
const menuCards = document.querySelectorAll('.menu-card');

menuTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {

    // Remove active class from all tabs
    menuTabs.forEach(function (t) {
      t.classList.remove('menu__tab--active');
    });

    // Add active class to clicked tab
    tab.classList.add('menu__tab--active');

    // Get selected filter value
    const selectedFilter = tab.getAttribute('data-filter');

    // Show or hide menu cards based on filter
    menuCards.forEach(function (card) {
      const cardCategory = card.getAttribute('data-category');

      if (selectedFilter === 'all' || cardCategory === selectedFilter) {
        card.classList.remove('menu-card--hidden');
      } else {
        card.classList.add('menu-card--hidden');
      }
    });

  });
});


/* ============================================================
   3. CONTACT FORM — Handle form submission
============================================================ */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const submitBtn = contactForm.querySelector('.contact-form__submit');

  // Show success state
  submitBtn.textContent = 'Reservation Sent! ✓';
  submitBtn.classList.add('contact-form__submit--success');

  // Reset after 3 seconds
  setTimeout(function () {
    submitBtn.textContent = 'Send Reservation';
    submitBtn.classList.remove('contact-form__submit--success');
    contactForm.reset();
  }, 3000);
});


/* ============================================================
   4. RESERVE BUTTON — Smooth scroll to contact section
============================================================ */
const reserveBtn = document.getElementById('reserveBtn');
const contactSection = document.getElementById('contact');

reserveBtn.addEventListener('click', function () {
  contactSection.scrollIntoView({ behavior: 'smooth' });
});
