// Theme Toggle Functionality
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleMobileBtn = document.getElementById('theme-toggle-mobile');
const htmlElement = document.documentElement;

// Theme icons
const sunIconDesktop = document.getElementById('theme-toggle-light-icon');
const moonIconDesktop = document.getElementById('theme-toggle-dark-icon');
const sunIconMobile = document.getElementById('theme-toggle-light-icon-mobile');
const moonIconMobile = document.getElementById('theme-toggle-dark-icon-mobile');

// Check for saved theme preference or default to 'light' mode
const currentTheme = localStorage.getItem('theme') || 'light';

// Apply the current theme on page load
if (currentTheme === 'dark') {
    htmlElement.classList.add('dark');
    moonIconDesktop.classList.remove('hidden');
    sunIconDesktop.classList.add('hidden');
    moonIconMobile.classList.remove('hidden');
    sunIconMobile.classList.add('hidden');
} else {
    htmlElement.classList.remove('dark');
    sunIconDesktop.classList.remove('hidden');
    moonIconDesktop.classList.add('hidden');
    sunIconMobile.classList.remove('hidden');
    moonIconMobile.classList.add('hidden');
}

// Toggle theme function
function toggleTheme() {
    if (htmlElement.classList.contains('dark')) {
        htmlElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        sunIconDesktop.classList.remove('hidden');
        moonIconDesktop.classList.add('hidden');
        sunIconMobile.classList.remove('hidden');
        moonIconMobile.classList.add('hidden');
    } else {
        htmlElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        moonIconDesktop.classList.remove('hidden');
        sunIconDesktop.classList.add('hidden');
        moonIconMobile.classList.remove('hidden');
        sunIconMobile.classList.add('hidden');
    }
}

// Add event listeners for both desktop and mobile theme toggles
themeToggleBtn.addEventListener('click', toggleTheme);
themeToggleMobileBtn.addEventListener('click', toggleTheme);

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');

        if (targetId === '#') return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const navbarHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Active Navigation Link Highlighting
const sections = document.querySelectorAll('section[id]');
const desktopNavLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');

            // Remove active class from all links
            desktopNavLinks.forEach(link => {
                link.classList.remove('text-primary-600', 'dark:text-primary-400');
                link.classList.add('text-gray-700', 'dark:text-gray-300');
            });

            // Add active class to current section link
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.remove('text-gray-700', 'dark:text-gray-300');
                activeLink.classList.add('text-primary-600', 'dark:text-primary-400');
            }
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    observer.observe(section);
});

// Navbar Background on Scroll
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add shadow to navbar when scrolled
    if (scrollTop > 50) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Fade-in Animation on Scroll
const observeFadeIn = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

// Apply fade-in animation to project cards and skill cards
const animatedElements = document.querySelectorAll('#projects > div > div, #skills > div > div');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observeFadeIn.observe(el);
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) &&
        !mobileMenuButton.contains(e.target) &&
        !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
    }
});

// Prevent scroll when mobile menu is open (optional enhancement)
const body = document.body;
mobileMenuButton.addEventListener('click', () => {
    if (mobileMenu.classList.contains('hidden')) {
        body.style.overflow = 'auto';
    } else {
        body.style.overflow = 'hidden';
    }
});

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        body.style.overflow = 'auto';
    });
});

// Add scroll reveal animation for sections
window.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');

    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
});

console.log('Portfolio website loaded successfully!');
