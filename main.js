// Mobile Menu Toggle
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('mobile-open') ? 'hidden' : '';
}

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.remove('mobile-open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}

// Header scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = 'rgba(255, 255, 255, 0.9)';
    } else {
        header.style.padding = '20px 0';
        header.style.background = 'rgba(255, 255, 255, 0.7)';
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Newsletter form submission (simple alert)
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to Chikour news!');
        newsletterForm.reset();
    });
}

// Testimonial Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentTestimonial = index;
}

function changeTestimonial(direction) {
    const newIndex = (currentTestimonial + direction + testimonials.length) % testimonials.length;
    showTestimonial(newIndex);
}

function goToTestimonial(index) {
    showTestimonial(index);
}

// Auto-rotate testimonials
setInterval(() => {
    changeTestimonial(1);
}, 5000);
