// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactModal = document.getElementById('contactModal');
const closeBtn = document.querySelector('.close');
const contactForm = document.querySelector('.contact-form');
const ctaButtons = document.querySelectorAll('.cta .btn');

// Toggle Mobile Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

hamburger.addEventListener('click', toggleMenu);

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Modal Functionality
function openModal() {
    contactModal.style.display = 'block';
}

function closeModal() {
    contactModal.style.display = 'none';
}

closeBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === contactModal) {
        closeModal();
    }
});

// Handle form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted');
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
    closeModal();
});

// Open modal from CTA button
ctaButtons.forEach(button => {
    if (button.textContent.includes('Get Started')) {
        button.addEventListener('click', openModal);
    }
});

// Scroll Event Listener
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.feature-card, .service-item, .team-member').forEach(el => {
    observer.observe(el);
});

// Smooth Scroll Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add stagger animation to grid items
function addStaggerAnimation() {
    const grids = document.querySelectorAll('.features-grid, .team-grid, .services-container');
    
    grids.forEach(grid => {
        const items = grid.querySelectorAll(':scope > div');
        items.forEach((item, index) => {
            item.classList.add('stagger-item');
            item.style.animationDelay = `${index * 0.1}s`;
        });
    });
}

addStaggerAnimation();

// Mouse tracking for interactive effect
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 10;
        const y = (e.clientY / window.innerHeight) * 10;
        heroContent.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
}

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 32px rgba(0, 255, 65, 0.2)';
    } else {
        navbar.style.boxShadow = '0 8px 32px rgba(0, 255, 65, 0.1)';
    }
});

// Dynamic button effects
const allButtons = document.querySelectorAll('.btn');
allButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Form input validation
const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#00ff41';
        this.style.boxShadow = '0 0 10px rgba(0, 255, 65, 0.2)';
    });
    
    input.addEventListener('blur', function() {
        this.style.borderColor = '#333333';
        this.style.boxShadow = 'none';
    });
});

// Initialize page
window.addEventListener('load', () => {
    // Add fade-in animation to main content
    document.body.classList.add('animate-fade-in');
});