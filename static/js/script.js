// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('CLC Marketing Ventures Corporation - Modern Website Loaded');

    // Initialize all interactive elements with performance optimization
    requestAnimationFrame(() => {
        initializeHeroSlideshow();
        initializeBrandsSlideshow();
        initializeEnhancedNavigation();
        initializeAccessibleMobileMenu();
        initializeSmoothScrolling();
        initializeEnhancedSmoothScrolling();
        initializeScrollAnimations();
        initializeAdvancedScrollAnimations();
        initializeParallaxEffects();
        initializeAdvancedHoverEffects();
        initializeNavbarScrollEffect();
        initializeKeyboardNavigation();
        initializePerformanceOptimizations();
        initializeChatWidget();

        // Add loading animation
        document.body.classList.add('loaded');
    });
});

// Hero slideshow functionality with extended first slide timing
function initializeHeroSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;
    let isFirstSlide = true;

    if (slides.length === 0) return;

    // Function to show specific slide
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        if (indicators[index]) {
            indicators[index].classList.add('active');
        }

        currentSlide = index;
    }

    // Function to go to next slide
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);

        // Reset interval for subsequent slides (5 seconds)
        if (isFirstSlide) {
            isFirstSlide = false;
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        }
    }

    // Add click event listeners to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            // Reset timing when user manually changes slides
            clearInterval(slideInterval);
            isFirstSlide = false;
            slideInterval = setInterval(nextSlide, 5000);
        });
    });

    // Initialize first slide
    showSlide(0);

    // Start with 10 seconds for first slide
    slideInterval = setTimeout(() => {
        nextSlide();
        // Then continue with 5-second intervals
        slideInterval = setInterval(nextSlide, 5000);
    }, 10000);
}

// Brands slideshow functionality
function initializeBrandsSlideshow() {
    const slides = document.querySelectorAll('.brand-slide');
    const indicators = document.querySelectorAll('.brand-indicator');
    let currentSlide = 0;
    let slideInterval;
    let isFirstSlide = true;

    if (slides.length === 0) return;

    // Function to show specific slide
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => {
            slide.classList.remove('active');
            // Reset floating animations
            const floatingElements = slide.querySelectorAll('.floating');
            floatingElements.forEach(el => {
                el.style.animation = 'none';
                el.offsetHeight; // Trigger reflow
                el.style.animation = null;
            });
        });
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        if (indicators[index]) {
            indicators[index].classList.add('active');
        }

        // Trigger floating animations for active slide
        setTimeout(() => {
            const activeSlide = slides[index];
            const floatingElements = activeSlide.querySelectorAll('.floating');
            floatingElements.forEach((el, i) => {
                el.style.animationDelay = `${0.2 + (i * 0.2)}s`;
                el.classList.add('floating');
            });
        }, 100);

        currentSlide = index;
    }

    // Function to go to next slide
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);

        // Reset interval for subsequent slides (6 seconds)
        if (isFirstSlide) {
            isFirstSlide = false;
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 6000);
        }
    }

    // Add click event listeners to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            // Reset timing when user manually changes slides
            clearInterval(slideInterval);
            isFirstSlide = false;
            slideInterval = setInterval(nextSlide, 6000);
        });
    });

    // Initialize first slide
    showSlide(0);

    // Start with 8 seconds for first slide
    slideInterval = setTimeout(() => {
        nextSlide();
        // Then continue with 6-second intervals
        slideInterval = setInterval(nextSlide, 6000);
    }, 8000);
}

// Enhanced mobile menu functionality
function initializeMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('mobile-active');
            this.classList.toggle('active');

            // Add overlay effect
            if (navMenu.classList.contains('mobile-active')) {
                document.body.style.overflow = 'hidden';
                navbar.style.background = 'linear-gradient(135deg, rgba(26, 54, 93, 0.98) 0%, rgba(72, 187, 120, 0.98) 100%)';
            } else {
                document.body.style.overflow = '';
                navbar.style.background = '';
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target)) {
                navMenu.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
                navbar.style.background = '';
            }
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
                navbar.style.background = '';
            });
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navMenu.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
                navbar.style.background = '';
            }
        });
    }
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll-to-top functionality
    window.addEventListener('scroll', function() {
        const scrollButton = document.querySelector('.scroll-to-top');
        if (scrollButton) {
            if (window.pageYOffset > 300) {
                scrollButton.style.display = 'block';
            } else {
                scrollButton.style.display = 'none';
            }
        }
    });
}

// Modern navigation functionality
function initializeModernNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    // Add active state to current page
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '/' && href === '/')) {
            link.classList.add('active');
        }
    });

    // Enhanced navigation interactions
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            }
        });

        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

    // Add staggered animation to brand cards
    const brandCards = document.querySelectorAll('.brand-card');
    brandCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        card.classList.add('fade-in-up');
    });

    // Add staggered animation to category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });
}

// Always Visible Sticky Navbar Effect
function initializeNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    let ticking = false;

    function updateNavbar() {
        const currentScrollY = window.scrollY;

        // Add scrolled class for enhanced styling when scrolled past 50px
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Always keep navbar visible - no hiding behavior
        navbar.style.transform = 'translateY(0)';

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick, { passive: true });

    // Ensure navbar is always visible
    navbar.style.transform = 'translateY(0)';
    navbar.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
}

// Advanced scroll animations with Intersection Observer
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered animation delay
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }, index * 100);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.brand-card, .category-card, .highlight-card, .value-item, .vision-card, .mission-card'
    );

    animateElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Parallax effects for enhanced visual depth
function initializeParallaxEffects() {
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-section');

        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);
}

// Advanced hover effects and micro-interactions
function initializeAdvancedHoverEffects() {
    // Enhanced brand card interactions
    const brandCards = document.querySelectorAll('.brand-card');
    brandCards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            this.style.transform = 'translateY(-12px) scale(1.03) rotateX(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(26, 54, 93, 0.15), 0 10px 20px rgba(229, 62, 62, 0.1)';
        });

        card.addEventListener('mouseleave', function(e) {
            this.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
            this.style.boxShadow = '';
        });

        // Add mouse move effect for subtle tilt
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.style.transform = `translateY(-12px) scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });

    // Enhanced button interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(0.98)';
        });

        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
    });

    // Navigation link ripple effect
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 300px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease-out;
    `;
    
    // Set background color based on type
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .loading {
        color: #3498db;
        font-style: italic;
    }
    
    .api-result {
        padding: 1rem;
        border-radius: 5px;
        margin-top: 1rem;
    }
    
    .api-result.success {
        background-color: #d4edda;
        border: 1px solid #c3e6cb;
        color: #155724;
    }
    
    .api-result.error {
        background-color: #f8d7da;
        border: 1px solid #f5c6cb;
        color: #721c24;
    }
    
    .api-result.info {
        background-color: #d1ecf1;
        border: 1px solid #bee5eb;
        color: #0c5460;
    }
`;
document.head.appendChild(style);

// Enhanced Navigation with Accessibility
function initializeEnhancedNavigation() {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');

        if (!toggle || !menu) return;

        // Handle keyboard navigation
        toggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleDropdown(dropdown);
            } else if (e.key === 'Escape') {
                closeDropdown(dropdown);
            }
        });

        // Handle mouse events
        dropdown.addEventListener('mouseenter', () => openDropdown(dropdown));
        dropdown.addEventListener('mouseleave', () => closeDropdown(dropdown));

        // Handle focus events for accessibility
        toggle.addEventListener('focus', () => openDropdown(dropdown));
        dropdown.addEventListener('focusout', (e) => {
            // Close dropdown if focus moves outside
            if (!dropdown.contains(e.relatedTarget)) {
                closeDropdown(dropdown);
            }
        });
    });
}

function openDropdown(dropdown) {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');

    dropdown.setAttribute('aria-expanded', 'true');
    menu.style.display = 'block';

    // Focus first menu item for keyboard users
    const firstMenuItem = menu.querySelector('a');
    if (firstMenuItem && document.activeElement === toggle) {
        setTimeout(() => firstMenuItem.focus(), 100);
    }
}

function closeDropdown(dropdown) {
    const menu = dropdown.querySelector('.dropdown-menu');

    dropdown.setAttribute('aria-expanded', 'false');
    menu.style.display = 'none';
}

function toggleDropdown(dropdown) {
    const isOpen = dropdown.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
        closeDropdown(dropdown);
    } else {
        openDropdown(dropdown);
    }
}

// Accessible Mobile Menu
function initializeAccessibleMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.nav-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';

        toggle.setAttribute('aria-expanded', !isOpen);
        menu.classList.toggle('mobile-open');

        // Trap focus in mobile menu when open
        if (!isOpen) {
            trapFocus(menu);
        } else {
            releaseFocus();
        }
    });

    // Close mobile menu on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('mobile-open')) {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('mobile-open');
            toggle.focus();
            releaseFocus();
        }
    });
}

// Keyboard Navigation Enhancement
function initializeKeyboardNavigation() {
    // Skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector('#main-content');
            if (target) {
                target.focus();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Enhanced focus management
    document.addEventListener('keydown', (e) => {
        // Tab navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Focus trap utility for accessibility
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
    );

    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    lastFocusableElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    firstFocusableElement.focus();
                    e.preventDefault();
                }
            }
        }
    });

    firstFocusableElement.focus();
}

function releaseFocus() {
    // Remove focus trap event listeners
    document.removeEventListener('keydown', trapFocus);
}

// Performance Optimizations
function initializePerformanceOptimizations() {
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Preload critical resources
    const criticalResources = [
        '/static/css/style.css',
        '/static/js/script.js'
    ];

    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = resource.endsWith('.css') ? 'style' : 'script';
        document.head.appendChild(link);
    });
}

// Scroll animations functionality
function initializeScrollAnimations() {
    // Create intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements and observe them
    const animateElements = [
        // Section headers
        { selector: '.section-header h2', class: 'scroll-animate-bounce' },
        { selector: '.section-subtitle', class: 'scroll-animate-fade' },
        { selector: '.section-title-enhanced', class: 'scroll-animate-bounce' },
        { selector: '.section-subtitle-enhanced', class: 'scroll-animate-fade' },

        // Cards and grid items
        { selector: '.highlight-item', class: 'scroll-animate-stagger' },
        { selector: '.achievement-item', class: 'scroll-animate-stagger' },
        { selector: '.location-card-modern', class: 'scroll-animate-stagger' },
        { selector: '.map-container', class: 'scroll-animate-stagger' },

        // Vision and mission content
        { selector: '.vision-column', class: 'scroll-animate-left' },
        { selector: '.mission-column', class: 'scroll-animate-right' },
        { selector: '.esg-image', class: 'scroll-animate-left' },
        { selector: '.esg-text', class: 'scroll-animate-right' },

        // Icons and special elements
        { selector: '.achievement-number', class: 'scroll-animate-scale' },
        { selector: '.highlight-number', class: 'scroll-animate-scale' },

        // Images
        { selector: '.vision-img', class: 'scroll-animate-scale' },
        { selector: '.mission-img', class: 'scroll-animate-scale' },
        { selector: '.esg-img', class: 'scroll-animate-scale' },
        { selector: '.location-image img', class: 'scroll-animate-scale' },

        // Buttons and CTAs
        { selector: '.btn', class: 'scroll-animate' },
        { selector: '.cta-modern', class: 'scroll-animate-bounce' },
        { selector: '.hero-actions', class: 'scroll-animate-bounce' },

        // Text content
        { selector: '.vision-statement', class: 'scroll-animate' },
        { selector: '.mission-statement', class: 'scroll-animate' },
        { selector: '.esg-statement', class: 'scroll-animate' },
        { selector: '.card-description', class: 'scroll-animate' },
        { selector: '.location-details', class: 'scroll-animate' }
    ];

    // Apply animation classes and observe elements
    animateElements.forEach(({ selector, class: animationClass }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            element.classList.add(animationClass);
            observer.observe(element);
        });
    });

    // Special handling for staggered animations
    const staggerGroups = [
        '.highlights-modern-grid .highlight-item',
        '.achievements-grid .achievement-item',
        '.locations-grid .location-card-modern',
        '.maps-grid .map-container'
    ];

    staggerGroups.forEach(groupSelector => {
        const elements = document.querySelectorAll(groupSelector);
        elements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}

// Enhanced scroll animations with performance optimization
function initializeAdvancedScrollAnimations() {
    let ticking = false;

    function updateAnimations() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        // Parallax effect for hero section
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.style.transform = `translateY(${rate}px)`;
        }

        // Floating animation for cards (removed problematic elements)
        // Core values animations removed to prevent bugs

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }

    // Only add scroll listener if user hasn't requested reduced motion
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', requestTick, { passive: true });
    }
}

// Chat Widget Functionality
function initializeChatWidget() {
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatMinimize = document.getElementById('chatMinimize');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');
    const quickReplies = document.querySelectorAll('.quick-reply');
    const chatNotification = document.querySelector('.chat-notification');

    // CLC FAQ Database
    const faqDatabase = {
        "what products do you offer?": {
            response: "We offer a comprehensive range of furniture through our 5 trusted brands:\n\n• **Anthro** - Office furniture and workspace solutions\n• **Espacio** - Space-saving designs for urban living\n• **Furnicon** - Commercial furniture for establishments\n• **Giant Carrier** - Family solutions and practical furniture\n• **Home Suite** - Complete family furniture collections\n\nWe specialize in metal-tube furniture with over 40 years of manufacturing excellence!",
            quickReplies: ["Tell me about Anthro", "What about warranties?", "Delivery information"]
        },
        "what is your warranty policy?": {
            response: "Our warranty policy covers:\n\n• **1 Year** - Manufacturing defects and structural issues\n• **6 Months** - Hardware and moving parts\n• **Free repair/replacement** for valid warranty claims\n• **Nationwide service** through our 3 regional offices\n\nWarranty covers normal household use. Commercial use may have different terms. Contact us for specific warranty details!",
            quickReplies: ["How to claim warranty?", "Office locations", "Product catalog"]
        },
        "how long is delivery?": {
            response: "Delivery timeframes:\n\n• **Metro Manila** - 3-5 business days\n• **Luzon** - 5-7 business days\n• **Visayas** - 7-10 business days\n• **Mindanao** - 7-10 business days\n\n**Free delivery** for orders above ₱15,000 within Metro Manila. Assembly service available for an additional fee. We'll contact you to schedule delivery!",
            quickReplies: ["Delivery fees", "Assembly service", "Track my order"]
        },
        "where are your offices?": {
            response: "We have 3 strategic locations:\n\n**Manila Head Office**\n116A Don Julio Gregorio, Novaliches, Quezon City\n📞 (+63-2) 8930-0252\n\n**Cebu Regional Office**\nBrgy. Road, Upper Tingub, Mandaue City\n📞 (+63-32) 383-5875\n\n**Davao Regional Office**\nUnit 107 Erlinda Center, Diversion Road, Sasa\n📞 (+63-82) 285-6005\n\nAll offices are open Monday-Saturday, 8AM-5PM!",
            quickReplies: ["Get directions", "Contact sales", "Business hours"]
        },
        "tell me about anthro": {
            response: "**Anthro Office Systems** - Professional Workspace Solutions\n\n• Premium office furniture and ergonomic designs\n• Modular workstations and executive furniture\n• Conference tables and office storage solutions\n• Trusted by corporations across the Philippines\n• Focus on productivity and workplace wellness\n\nAnthro combines elegance with functionality for modern workspaces. Perfect for offices, co-working spaces, and home offices!",
            quickReplies: ["View Anthro catalog", "Other brands", "Get quote"]
        },
        "how to claim warranty?": {
            response: "Warranty claim process:\n\n1. **Contact us** with your purchase receipt\n2. **Describe the issue** with photos if possible\n3. **Schedule inspection** at your location or our office\n4. **Free repair/replacement** if covered under warranty\n\n📧 Email: clccommercialsales@clcmv.com.ph\n📞 Call: (+63-2) 8930-0252\n\nOur technical team will assess and resolve your concern quickly!",
            quickReplies: ["Contact support", "Find receipt", "Office locations"]
        },
        "get quote": {
            response: "I'd be happy to help you get a quote! For accurate pricing and detailed estimates, please contact our sales team directly:\n\n**Commercial Sales:**\n📧 clccommercialsales@clcmv.com.ph\n📞 (+63-2) 8930-0252\n\n**Corporate Sales:**\n📧 anthrocorpsales@clcmv.com.ph\n📞 (+63-2) 8930-0252\n\n**WhatsApp:**\n📱 (+63) 919-066-5106\n\nOur sales team will provide detailed quotes based on your specific needs, quantity, and delivery location!",
            quickReplies: ["Contact commercial sales", "Contact corporate sales", "WhatsApp us"]
        },
        "estimate": {
            response: "For detailed estimates and pricing information, our sales specialists are ready to assist you:\n\n**Get Your Estimate:**\n📧 clccommercialsales@clcmv.com.ph\n📞 Manila: (+63-2) 8930-0252\n📞 Cebu: (+63-32) 383-5875\n📞 Davao: (+63-82) 285-6005\n\n**What we need for accurate estimates:**\n• Product specifications\n• Quantity required\n• Delivery location\n• Timeline requirements\n\nContact us for personalized quotes and bulk pricing!",
            quickReplies: ["Call Manila office", "Call Cebu office", "Call Davao office"]
        },
        "contact commercial sales": {
            response: "**Commercial Sales Team**\n\n📧 **Email:** clccommercialsales@clcmv.com.ph\n📞 **Phone:** (+63-2) 8930-0252\n📱 **Mobile:** (+63) 919-066-5112 / 5048\n📍 **Address:** 116A Don Julio Gregorio, Novaliches, Quezon City\n\n**Business Hours:** Monday-Saturday, 8AM-5PM\n\nOur commercial sales team specializes in bulk orders, corporate accounts, and business partnerships. They'll provide detailed quotes and volume discounts!",
            quickReplies: ["Get directions", "WhatsApp us", "Other contacts"]
        },
        "contact corporate sales": {
            response: "**Corporate Sales Team**\n\n📧 **Email:** anthrocorpsales@clcmv.com.ph\n📞 **Phone:** (+63-2) 8930-0252\n📱 **Mobile:** (+63) 919-066-5106\n📍 **Address:** 116A Don Julio Gregorio, Novaliches, Quezon City\n\n**Business Hours:** Monday-Saturday, 8AM-5PM\n\nOur corporate sales team handles office furniture solutions, executive accounts, and large-scale projects. Perfect for office fit-outs and corporate partnerships!",
            quickReplies: ["Get directions", "WhatsApp us", "Commercial sales"]
        },
        "whatsapp us": {
            response: "**Contact us on WhatsApp for quick quotes and inquiries:**\n\n📱 **WhatsApp Numbers:**\n• (+63) 919-066-5106\n• (+63) 919-066-5112\n• (+63) 919-066-5048\n\n**Available:** Monday-Saturday, 8AM-5PM\n\n**What you can do on WhatsApp:**\n• Send product photos for identification\n• Get quick price estimates\n• Schedule showroom visits\n• Track your orders\n\nJust save our number and message us directly!",
            quickReplies: ["Save contact", "Business hours", "Other contact methods"]
        },
        "track my order": {
            response: "**Order Tracking & Status Updates:**\n\nTo track your order, please contact our customer service team with your order details:\n\n📞 **Call Us:**\n• Manila: (+63-2) 8930-0252\n• Cebu: (+63-32) 383-5875\n• Davao: (+63-82) 285-6005\n\n📱 **WhatsApp:** (+63) 919-066-5106\n📧 **Email:** clccommercialsales@clcmv.com.ph\n\n**What we need:**\n• Your order number or receipt\n• Contact information used for the order\n• Delivery address\n\nOur team will provide real-time updates on your order status and delivery schedule!",
            quickReplies: ["Call Manila office", "WhatsApp us", "Email support"]
        },
        "delivery fees": {
            response: "**Delivery Fees & Charges:**\n\n**FREE DELIVERY:**\n• Orders above ₱15,000 within Metro Manila\n\n**Standard Delivery Rates:**\n• Metro Manila: ₱500-₱1,500 (depending on size)\n• Luzon: ₱800-₱2,500\n• Visayas: ₱1,200-₱3,500\n• Mindanao: ₱1,200-₱3,500\n\n**Additional Services:**\n• Assembly service: ₱500-₱2,000\n• Stair carry (per floor): ₱200-₱500\n• Weekend delivery: +₱300\n\nFinal delivery cost depends on item size, weight, and location. Contact us for exact quotes!",
            quickReplies: ["Get delivery quote", "Assembly service", "Contact sales"]
        },
        "assembly service": {
            response: "**Professional Assembly Service:**\n\n**What we offer:**\n• Professional furniture assembly\n• Tool and hardware included\n• Quality assurance check\n• Packaging disposal\n\n**Assembly Fees:**\n• Simple items (chairs, small tables): ₱500-₱800\n• Medium items (beds, dining sets): ₱1,000-₱1,500\n• Complex items (office systems): ₱1,500-₱2,500\n\n**Booking:**\n📞 (+63-2) 8930-0252\n📱 WhatsApp: (+63) 919-066-5106\n\n**Schedule:** Monday-Saturday, 8AM-5PM\n\nAssembly can be scheduled with delivery or as a separate service!",
            quickReplies: ["Book assembly", "Delivery info", "Contact support"]
        },
        "default": {
            response: "I'd be happy to help! Here are some common topics I can assist with:\n\n• Product information and catalogs\n• Quotes and estimates\n• Warranty and after-sales service\n• Delivery and shipping details\n• Office locations and contact info\n• Brand-specific questions\n\nWhat would you like to know more about?",
            quickReplies: ["Products & Catalog", "Get Quote", "Warranty Info", "Office Locations"]
        }
    };

    let isTyping = false;

    // Toggle chat window
    function toggleChat() {
        chatToggle.classList.toggle('active');
        chatWindow.classList.toggle('active');

        if (chatWindow.classList.contains('active')) {
            chatInput.focus();
            chatNotification.style.display = 'none';
        }
    }

    // Add message to chat
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

        const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

        messageDiv.innerHTML = `
            <div class="message-avatar">
                ${isUser ? 'You' : '<img src="/static/images/logo.png" alt="CLC">'}
            </div>
            <div class="message-content">
                <p>${message.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>
                <span class="message-time">${currentTime}</span>
            </div>
        `;

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Show typing indicator
    function showTyping() {
        if (isTyping) return;
        isTyping = true;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <img src="/static/images/logo.png" alt="CLC">
            </div>
            <div class="message-content typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;

        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        return typingDiv;
    }

    // Remove typing indicator
    function hideTyping(typingElement) {
        if (typingElement) {
            typingElement.remove();
        }
        isTyping = false;
    }

    // Get bot response
    function getBotResponse(userMessage) {
        const message = userMessage.toLowerCase().trim();

        // Check for exact matches first
        if (faqDatabase[message]) {
            return faqDatabase[message];
        }

        // Check for quote-related keywords
        if (message.includes('quote') || message.includes('price') || message.includes('cost') || message.includes('pricing')) {
            return faqDatabase['get quote'];
        }

        if (message.includes('estimate') || message.includes('quotation') || message.includes('how much')) {
            return faqDatabase['estimate'];
        }

        if (message.includes('whatsapp') || message.includes('chat') || message.includes('message')) {
            return faqDatabase['whatsapp us'];
        }

        // Check for order tracking keywords
        if (message.includes('track') || message.includes('order status') || message.includes('my order') || message.includes('order tracking')) {
            return faqDatabase['track my order'];
        }

        // Check for delivery-related keywords
        if (message.includes('delivery fee') || message.includes('shipping cost') || message.includes('delivery charge')) {
            return faqDatabase['delivery fees'];
        }

        if (message.includes('assembly') || message.includes('installation') || message.includes('setup')) {
            return faqDatabase['assembly service'];
        }

        // Check for partial matches
        for (const [key, value] of Object.entries(faqDatabase)) {
            if (key !== 'default' && (message.includes(key.split(' ')[0]) || key.includes(message.split(' ')[0]))) {
                return value;
            }
        }

        return faqDatabase.default;
    }

    // Update quick replies
    function updateQuickReplies(replies) {
        const quickRepliesContainer = document.getElementById('quickReplies');
        quickRepliesContainer.innerHTML = '';

        replies.forEach(reply => {
            const button = document.createElement('button');
            button.className = 'quick-reply';
            button.textContent = reply;
            button.setAttribute('data-message', reply.toLowerCase());
            button.addEventListener('click', () => handleQuickReply(reply.toLowerCase()));
            quickRepliesContainer.appendChild(button);
        });
    }

    // Handle user message
    function handleUserMessage(message) {
        if (!message.trim()) return;

        // Add user message
        addMessage(message, true);

        // Show typing indicator
        const typingElement = showTyping();

        // Simulate bot thinking time
        setTimeout(() => {
            hideTyping(typingElement);

            const response = getBotResponse(message);
            addMessage(response.response);

            if (response.quickReplies) {
                updateQuickReplies(response.quickReplies);
            }
        }, 1500 + Math.random() * 1000); // 1.5-2.5 seconds

        chatInput.value = '';
    }

    // Handle quick reply
    function handleQuickReply(message) {
        handleUserMessage(message);
    }

    // Event listeners
    chatToggle.addEventListener('click', toggleChat);
    chatMinimize.addEventListener('click', toggleChat);

    chatSend.addEventListener('click', () => {
        handleUserMessage(chatInput.value);
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserMessage(chatInput.value);
        }
    });

    quickReplies.forEach(button => {
        button.addEventListener('click', () => {
            const message = button.getAttribute('data-message');
            handleQuickReply(message);
        });
    });

    // Show notification after 5 seconds
    setTimeout(() => {
        if (!chatWindow.classList.contains('active')) {
            chatNotification.style.display = 'flex';
        }
    }, 5000);
}

// Enhanced Smooth Scrolling with Active States
function initializeEnhancedSmoothScrolling() {
    const smoothScrollLinks = document.querySelectorAll('.smooth-scroll');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    // Smooth scroll functionality
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 100; // Account for fixed navbar
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const mobileMenu = document.querySelector('.nav-menu');
                const mobileToggle = document.querySelector('.mobile-menu-toggle');
                if (mobileMenu && mobileMenu.classList.contains('mobile-open')) {
                    mobileMenu.classList.remove('mobile-open');
                    mobileToggle.classList.remove('active');
                    mobileToggle.setAttribute('aria-expanded', 'false');
                }

                // Update active state immediately
                updateActiveNavLink(this.getAttribute('data-section'));
            }
        });
    });

    // Scroll spy functionality
    function updateActiveNavLink(activeSection) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === activeSection) {
                link.classList.add('active');
            }
        });
    }

    // Intersection Observer for scroll spy
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                updateActiveNavLink(sectionId);
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('#about, #products, #contact');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Set initial active state based on scroll position
    function setInitialActiveState() {
        const scrollPosition = window.pageYOffset + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveNavLink(section.id);
            }
        });
    }

    // Set initial state and update on scroll
    setInitialActiveState();

    // Throttled scroll handler for performance
    let ticking = false;
    function handleScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                setInitialActiveState();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
}
