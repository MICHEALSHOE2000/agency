/* =========================================================
   Mediaforce Canada - JS Functionality
   Features:
   - Mobile Menu Toggle
   - Smooth Scroll Navigation
   - Animated Counters for Stats
   - Portfolio Filter
   - Accessibility Tools (Font size + Contrast)
   - Currency Switch (mock)
   ========================================================= */

// ---------- MOBILE MENU TOGGLE ----------
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// ---------- SMOOTH SCROLL ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth'
      });
      nav.classList.remove('active'); // close mobile menu after click
    }
  });
});

// ---------- ANIMATED COUNTERS ----------
const counters = document.querySelectorAll('.counter');
const speed = 80; // Adjust animation speed

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const updateCount = () => {
      const value = +counter.innerText;
      const increment = target / speed;

      if (value < target) {
        counter.innerText = (value + increment).toFixed(1);
        setTimeout(updateCount, 30);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
};

// Trigger animation on scroll into view
const proofSection = document.getElementById('proof');
let countersStarted = false;
window.addEventListener('scroll', () => {
  const sectionTop = proofSection.offsetTop - window.innerHeight + 150;
  if (window.scrollY > sectionTop && !countersStarted) {
    countersStarted = true;
    animateCounters();
  }
});

// ---------- PORTFOLIO FILTER ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.getAttribute('data-filter');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    portfolioItems.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      if (category === 'all' || itemCategory === category) {
        item.style.display = 'block';
        item.style.opacity = 0;
        setTimeout(() => (item.style.opacity = 1), 100);
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ---------- ACCESSIBILITY TOOLS ----------
const fontToggle = document.getElementById('fontToggle');
const contrastToggle = document.getElementById('contrastToggle');
let largeFont = false;
let highContrast = false;

fontToggle.addEventListener('click', () => {
  largeFont = !largeFont;
  document.body.style.fontSize = largeFont ? '18px' : '16px';
});

contrastToggle.addEventListener('click', () => {
  highContrast = !highContrast;
  if (highContrast) {
    document.body.style.backgroundColor = '#000';
    document.body.style.color = '#fff';
    document.querySelectorAll('a, h1, h2, h3').forEach(el => el.style.color = '#fff');
  } else {
    document.body.style.backgroundColor = '#fff';
    document.body.style.color = '#212121';
    document.querySelectorAll('a, h1, h2, h3').forEach(el => el.style.color = '');
  }
});

// ---------- CURRENCY TOGGLE (Mock) ----------
const currencySelect = document.getElementById('currencySelect');
currencySelect.addEventListener('change', () => {
  alert(`Currency switched to ${currencySelect.value}`);
});
