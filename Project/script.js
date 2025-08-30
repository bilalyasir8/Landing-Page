// Smooth navigation scroll
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(event) {
    if (this.hash) {
      event.preventDefault();
      document.querySelector(this.hash).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Hero animation
window.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero .container');
  hero.style.opacity = 0;
  hero.style.transform = 'translateY(60px)';
  setTimeout(() => {
    hero.style.transition = 'opacity 0.9s, transform 0.9s';
    hero.style.opacity = 1;
    hero.style.transform = 'translateY(0)';
  }, 100);
});

// Animated image carousel
document.addEventListener('DOMContentLoaded', function () {
  const carousel = document.getElementById('imageCarousel');
  if (!carousel) return;
  const images = carousel.querySelectorAll('.carousel-images img');
  const leftArrow = carousel.querySelector('.carousel-arrow.left');
  const rightArrow = carousel.querySelector('.carousel-arrow.right');
  const dotsContainer = carousel.querySelector('.carousel-dots');
  let activeIndex = 0;
  let intervalId;

  // Dots
  images.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.dataset.index = i;
    dot.addEventListener('click', () => showImage(i));
    dotsContainer.appendChild(dot);
  });

  function updateCarousel() {
    images.forEach((img, i) => img.classList.toggle('active', i === activeIndex));
    Array.from(dotsContainer.children).forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
  }
  function showImage(index) {
    activeIndex = (index + images.length) % images.length;
    updateCarousel();
    resetInterval();
  }
  leftArrow.addEventListener('click', () => showImage(activeIndex - 1));
  rightArrow.addEventListener('click', () => showImage(activeIndex + 1));
  function nextImage() { showImage(activeIndex + 1); }
  function resetInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(nextImage, 3200);
  }
  showImage(0);
  resetInterval();
});

// Navigation highlight on section scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 90;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active');
    }
  });
});

// Animate testimonial blocks
window.addEventListener('scroll', () => {
  document.querySelectorAll('blockquote').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    }
  });
});

// Contact form fake send
const form = document.getElementById("contactForm");
const messageDiv = document.getElementById("formMessage");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    messageDiv.textContent = "Sending...";
    setTimeout(() => {
      messageDiv.textContent = "Thank you! We’ll get in touch soon.";
      form.reset();
    }, 1200);
  });
}
// Popup modal references
const popupModal = document.getElementById('popupModal');
const closePopupBtn = document.getElementById('closePopup');

closePopupBtn.addEventListener('click', () => {
  popupModal.style.display = 'none';
});

// Close popup if clicked outside modal content
window.addEventListener('click', (event) => {
  if (event.target === popupModal) {
    popupModal.style.display = 'none';
  }
});

// Modify form submit handler to show popup
const contactForm = document.getElementById('contactForm');
const formMessageDiv = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  // Optionally show sending text or disable button
  formMessageDiv.textContent = "Sending...";

  // Simulate async send
  setTimeout(() => {
    formMessageDiv.textContent = '';
    contactForm.reset();

    // Show modal popup
    popupModal.style.display = 'flex';
  }, 1200);
});
