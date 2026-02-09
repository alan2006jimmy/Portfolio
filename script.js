// Professional Portfolio Interactions

const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const links = document.querySelectorAll('a, .menu-toggle, .project-item');

let posX = 0, posY = 0;
let mouseX = 0, mouseY = 0;

// Update Mouse Position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Immediate cursor
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
});

// Smooth Follower with Lerp
function animateCursor() {
    // Linear interpolation for smooth lag
    posX += (mouseX - posX) * 0.1;
    posY += (mouseY - posY) * 0.1;

    follower.style.transform = `translate(${posX}px, ${posY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover States
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        follower.style.width = '60px';
        follower.style.height = '60px';
        follower.style.borderColor = 'rgba(255,255,255,0.8)';
        follower.style.background = 'rgba(255,255,255,0.05)';
        cursor.style.transform += ' scale(0.5)'; // Shrink center dot
    });

    link.addEventListener('mouseleave', () => {
        follower.style.width = '40px';
        follower.style.height = '40px';
        follower.style.borderColor = 'rgba(255,255,255,0.2)';
        follower.style.background = 'transparent';
        cursor.style.transform = cursor.style.transform.replace(' scale(0.5)', '');
    });
});

// Image Parallax & Reveal on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const projectItems = document.querySelectorAll('.project-item');
projectItems.forEach(item => {
    item.style.opacity = 0;
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    observer.observe(item);
});

// Parallax Effect for Images (Clean)
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    document.querySelectorAll('.project-image img').forEach(img => {
        const speed = 0.05;
        // Simple distinct parallax
        // img.style.transform = `scale(1.1) translateY(${scrollY * speed}px)`; 
    });
});

// Advanced Font Animations (Split Text)
const textElements = document.querySelectorAll('.hero-content h1 .reveal-text, .section-header h2, .about-content h2');

textElements.forEach(element => {
    // Save original text
    const text = element.innerText;
    element.innerHTML = '';

    // Split into characters
    [...text].forEach((char, index) => {
        const span = document.createElement('span');
        span.innerText = char === ' ' ? '\u00A0' : char; // Non-breaking space
        span.className = 'char';
        span.style.setProperty('--char-index', index);
        element.appendChild(span);
    });
});

// Text Reveal Observer
const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-text, .section-header h2, .about-content h2').forEach(el => textObserver.observe(el));

// Click Ripple Effect
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
});
