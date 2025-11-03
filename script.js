/* script.js - interactions for the portfolio site */

// Helper: toggle mobile nav
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });
}

// Set current year in footer
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// IntersectionObserver to add 'in-view' to elements with data-animate for fade-ins
const observerOptions = {threshold: 0.12};
const animateTargets = document.querySelectorAll('[data-animate]');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      // Optional: unobserve if you only want the animation once
      io.unobserve(entry.target);
    }
  });
}, observerOptions);
animateTargets.forEach(t => io.observe(t));

// Contact form handling (no backend) — show a friendly message
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(!name || !email || !message){
      status.textContent = 'Please fill in all fields.';
      return;
    }
    // Simulate sending
    status.textContent = 'Sending…';
    setTimeout(()=>{
      status.textContent = 'Thanks — your message was received (demo).';
      form.reset();
    }, 800);
  });
}

// Smooth scrolling for internal links (polyfill for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    // Let default for links that are only '#'
    if(this.getAttribute('href') === '#') return;
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
});
