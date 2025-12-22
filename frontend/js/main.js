/**
 * main.js - Home page interactions
 * Handles navbar scroll effects, smooth scrolling, and basic UI interactions
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeSmoothScrolling();
    initializeViewDetailsButtons();
});

/**
 * Initialize navbar scroll effects
 * Adds shadow to navbar when user scrolls down
 */
function initializeNavbar() {
    const navbar = document.getElementById('mainNavbar');
    
    if (!navbar) return;
    
    // Add scroll event listener
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Initialize smooth scrolling for anchor links
 * Makes navigation links scroll smoothly to sections
 */
function initializeSmoothScrolling() {
    // Get all anchor links that start with #
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignore empty anchors
            if (href === '#' || href === '#!') return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Smooth scroll to target
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile navbar if open
                const navbarCollapse = document.getElementById('navbarNav');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}

/**
 * Initialize "View Details" buttons
 * Show tooltip or message when disabled buttons are clicked
 */
function initializeViewDetailsButtons() {
    const viewDetailButtons = document.querySelectorAll('.btn-view-details');
    
    viewDetailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Show message for disabled buttons
            if (this.disabled) {
                e.preventDefault();
                showTooltipMessage(this, 'Please login to view project details');
            }
        });
    });
}

/**
 * Show a tooltip-like message near an element
 * @param {HTMLElement} element - The element to show message near
 * @param {string} message - The message to display
 */
function showTooltipMessage(element, message) {
    // Simple alert for now (can be replaced with a custom tooltip)
    alert(message);
}

/**
 * Utility function to check if user is logged in
 * Can be used to conditionally show/hide UI elements
 */
function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

/**
 * Optional: Add animation on scroll for feature items
 * Uncomment to enable fade-in animations when elements come into view
 */
/*
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.feature-item, .project-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(el);
    });
}
*/
