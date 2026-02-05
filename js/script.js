/**
 * Mimaamakimm - Modern Interactive JavaScript
 * Scroll-triggered animations, enhanced interactions, and smooth UX
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initScrollAnimations();
    initMobileMenu();
    initHeaderScrollEffect();
    initAccordion();
    initSmoothScroll();
    initGallery();
    initContactForm();
    initTOC();
    initTestimonialsCarousel();
});

/**
 * Scroll-triggered reveal animations using Intersection Observer
 */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after reveal for performance
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

/**
 * Mobile menu toggle functionality
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const navList = document.querySelector('.nav-list');
    const header = document.querySelector('.header');
    
    if (!menuToggle || !navList) return;
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navList.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking nav links
    const navLinks = navList.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navList.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navList.contains(e.target) && !menuToggle.contains(e.target) && navList.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navList.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

/**
 * Header scroll effect - changes appearance on scroll
 */
function initHeaderScrollEffect() {
    const header = document.getElementById('header');
    if (!header) return;
    
    let lastScroll = 0;
    const scrollThreshold = 50;
    
    function handleScroll() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }
    
    // Throttle scroll events for performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Initial check
    handleScroll();
}

/**
 * Accordion functionality
 */
function initAccordion() {
    const accordions = document.querySelectorAll('[data-accordion]');
    
    accordions.forEach(accordion => {
        const items = accordion.querySelectorAll('.accordion-item');
        
        items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            if (!header) return;
            
            header.addEventListener('click', function() {
                const isOpen = item.classList.contains('open');
                const panel = item.querySelector('.accordion-panel');
                
                // Close all items in this accordion
                items.forEach(otherItem => {
                    otherItem.classList.remove('open');
                    const otherHeader = otherItem.querySelector('.accordion-header');
                    if (otherHeader) {
                        otherHeader.setAttribute('aria-expanded', 'false');
                    }
                });
                
                // Toggle current item
                if (!isOpen) {
                    item.classList.add('open');
                    header.setAttribute('aria-expanded', 'true');
                }
            });
        });
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (!target) return;
            
            e.preventDefault();
            
            const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

/**
 * Dynamic gallery loading and lightbox
 */
function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryLoading = document.getElementById('galleryLoading');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    if (!galleryGrid) return;
    
    // Gallery images configuration
    const galleryImages = [
        { src: 'images/gallery/gallery-1.jpeg', alt: 'פעילות קבוצתית במרכז' },
        { src: 'images/gallery/gallery-2.jpeg', alt: 'סדנה לצוותי חינוך' },
        { src: 'images/gallery/gallery-3.jpeg', alt: 'מפגש הדרכת הורים' },
        { src: 'images/gallery/gallery-4.jpeg', alt: 'פעילות ODT בטבע' },
        { src: 'images/gallery/gallery-5.jpeg', alt: 'יום עיון מקצועי' },
        { src: 'images/gallery/gallery-6.jpeg', alt: 'צוות ממעמקים' },
        { src: 'images/gallery/gallery-7.jpeg', alt: 'סדנת זוגיות' },
        { src: 'images/gallery/gallery-8.jpeg', alt: 'פעילות קהילתית' },
        { src: 'images/gallery/gallery-9.jpeg', alt: 'פעילות ODT בטבע' },
        { src: 'images/gallery/gallery-10.jpeg', alt: 'אירוע קהילה' },
        { src: 'images/gallery/gallery-11.jpeg', alt: 'בגובה העינים' },
        { src: 'images/gallery/gallery-12.jpeg', alt: 'משחק' }
    ];
    
    // Load gallery images
    function loadGallery() {
        if (galleryLoading) {
            galleryLoading.classList.add('hidden');
        }
        
        galleryImages.forEach((image, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item reveal reveal-delay-' + ((index % 4) + 1);
            item.setAttribute('role', 'listitem');
            
            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.alt;
            img.loading = 'lazy';
            
            // Handle image load errors
            img.onerror = function() {
                item.style.display = 'none';
            };
            
            item.appendChild(img);
            
            // Click to open lightbox
            item.addEventListener('click', function() {
                openLightbox(image.src, image.alt);
            });
            
            galleryGrid.appendChild(item);
        });
        
        // Re-initialize scroll animations for new elements
        initScrollAnimations();
    }
    
    // Lightbox functions
    function openLightbox(src, alt) {
        if (!lightbox || !lightboxImage) return;
        
        lightboxImage.src = src;
        lightboxImage.alt = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        if (!lightbox) return;
        
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Lightbox event listeners
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }
    
    // Load gallery
    loadGallery();
}

/**
 * Contact form handling
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simple validation
        if (!data.name || !data.email || !data.phone || !data.message) {
            showFormMessage('נא למלא את כל השדות', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('נא להזין כתובת מייל תקינה', 'error');
            return;
        }
        
        // Phone validation (Israeli format)
        const phoneRegex = /^0[0-9]{8,9}$/;
        const cleanPhone = data.phone.replace(/[-\s]/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            showFormMessage('נא להזין מספר טלפון תקין', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'שולח...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            showFormMessage('ההודעה נשלחה בהצלחה! נחזור אליכם בהקדם.', 'success');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    function showFormMessage(message, type) {
        // Remove existing message
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageEl = document.createElement('div');
        messageEl.className = `form-message ${type}`;
        messageEl.textContent = message;
        form.appendChild(messageEl);
        
        // Auto-remove success message
        if (type === 'success') {
            setTimeout(() => {
                messageEl.remove();
            }, 5000);
        }
    }
}

/**
 * Table of Contents (for sub-pages)
 */
function initTOC() {
    const toc = document.querySelector('.toc');
    const tocToggle = document.querySelector('.toc-toggle');
    const tocList = document.querySelector('.toc-list');
    
    if (!toc) return;
    
    // Mobile toggle
    if (tocToggle && tocList) {
        tocToggle.addEventListener('click', function() {
            toc.classList.toggle('open');
        });
    }
    
    // Active link highlighting based on scroll
    const tocLinks = document.querySelectorAll('.toc-list a');
    const sections = [];
    
    tocLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const section = document.querySelector(href);
            if (section) {
                sections.push({ link, section });
            }
        }
    });
    
    if (sections.length === 0) return;
    
    function updateActiveLink() {
        const scrollPos = window.pageYOffset + 150;
        
        let activeSection = sections[0];
        
        sections.forEach(({ link, section }) => {
            if (section.offsetTop <= scrollPos) {
                activeSection = { link, section };
            }
        });
        
        tocLinks.forEach(link => link.classList.remove('active'));
        if (activeSection) {
            activeSection.link.classList.add('active');
        }
    }
    
    let tocTicking = false;
    window.addEventListener('scroll', function() {
        if (!tocTicking) {
            requestAnimationFrame(function() {
                updateActiveLink();
                tocTicking = false;
            });
            tocTicking = true;
        }
    });
    
    // Initial check
    updateActiveLink();
}

/**
 * Testimonials Carousel - 3 Cards Per Row with Smooth Transitions
 */
function initTestimonialsCarousel() {
    const carousel = document.getElementById('testimonialsCarousel');
    const stack = document.getElementById('testimonialsStack');
    const indicatorsContainer = document.getElementById('testimonialsIndicators');
    const prevButton = document.getElementById('testimonialPrev');
    const nextButton = document.getElementById('testimonialNext');
    
    if (!carousel || !stack || !indicatorsContainer) return;
    
    const cards = Array.from(stack.querySelectorAll('.flip-card'));
    if (cards.length === 0) return;
    
    // Configuration
    const INTERVAL = 4000; // 6 seconds between auto-advance
    const TRANSITION_DURATION = 1000; // Duration of transition in ms
    const CARDS_PER_VIEW = {
        desktop: 3,
        tablet: 2,
        mobile: 1
    };
    
    let currentPage = 0;
    let autoplayInterval = null;
    let isPaused = false;
    let isAnimating = false;
    
    // Get current cards per view based on screen size
    function getCardsPerView() {
        if (window.innerWidth <= 768) return CARDS_PER_VIEW.mobile;
        if (window.innerWidth <= 1024) return CARDS_PER_VIEW.tablet;
        return CARDS_PER_VIEW.desktop;
    }
    
    // Calculate total pages
    function getTotalPages() {
        return Math.ceil(cards.length / getCardsPerView());
    }
    
    // Create indicators for each page
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        const totalPages = getTotalPages();
        
        for (let i = 0; i < totalPages; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'testimonial-indicator' + (i === currentPage ? ' active' : '');
            indicator.setAttribute('aria-label', `עמוד ${i + 1} מתוך ${totalPages}`);
            indicator.addEventListener('click', () => {
                if (i !== currentPage && !isAnimating) {
                    goToPage(i);
                }
            });
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    // Update indicators
    function updateIndicators() {
        const indicators = indicatorsContainer.querySelectorAll('.testimonial-indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentPage);
        });
    }
    
    // Get cards for a specific page
    function getCardsForPage(page) {
        const cardsPerView = getCardsPerView();
        const startIndex = page * cardsPerView;
        const endIndex = startIndex + cardsPerView;
        return cards.filter((_, index) => index >= startIndex && index < endIndex);
    }
    
    // Show specific page with 3D flip animation
    function showPage(page, animate = true, direction = 'next') {
        const cardsPerView = getCardsPerView();
        const startIndex = page * cardsPerView;
        const endIndex = startIndex + cardsPerView;
        
        if (animate) {
            isAnimating = true;
            
            // Get currently active cards
            const activeCards = cards.filter(card => card.classList.contains('active'));
            const newActiveCards = cards.filter((_, index) => index >= startIndex && index < endIndex);
            
            // Animate out current cards with staggered timing
            activeCards.forEach((card, i) => {
                setTimeout(() => {
                    card.classList.remove('active');
                    card.classList.add(direction === 'next' ? 'flip-out-next' : 'flip-out-prev');
                }, i * 100);
            });
            
            // After flip out, animate in new cards
            setTimeout(() => {
                // Remove all animation classes
                cards.forEach(card => {
                    card.classList.remove('active', 'flip-out-next', 'flip-out-prev', 'flip-in-next', 'flip-in-prev');
                });
                
                // Add flip-in class to prepare
                newActiveCards.forEach(card => {
                    card.classList.add(direction === 'next' ? 'flip-in-next' : 'flip-in-prev');
                });
                
                // Force reflow
                void newActiveCards[0]?.offsetWidth;
                
                // Animate in new cards with staggered timing
                newActiveCards.forEach((card, i) => {
                    setTimeout(() => {
                        card.classList.remove('flip-in-next', 'flip-in-prev');
                        card.classList.add('active');
                    }, i * 150);
                });
                
                // Mark animation complete after all cards are in
                setTimeout(() => {
                    updateIndicators();
                    isAnimating = false;
                }, newActiveCards.length * 150 + 400);
                
            }, TRANSITION_DURATION / 2);
        } else {
            // No animation - just show/hide
            cards.forEach((card, index) => {
                card.classList.remove('active', 'flip-out-next', 'flip-out-prev', 'flip-in-next', 'flip-in-prev');
                const shouldBeVisible = index >= startIndex && index < endIndex;
                if (shouldBeVisible) {
                    card.classList.add('active');
                }
            });
            updateIndicators();
        }
    }
    
    // Go to specific page with direction detection
    function goToPage(page, direction = null) {
        if (isAnimating) return;
        
        const totalPages = getTotalPages();
        const newPage = ((page % totalPages) + totalPages) % totalPages;
        
        // Auto-detect direction if not provided
        if (direction === null) {
            if (currentPage === totalPages - 1 && newPage === 0) {
                direction = 'next';
            } else if (currentPage === 0 && newPage === totalPages - 1) {
                direction = 'prev';
            } else {
                direction = newPage > currentPage ? 'next' : 'prev';
            }
        }
        
        currentPage = newPage;
        showPage(currentPage, true, direction);
        resetAutoplay();
    }
    
    // Next page
    function nextPage() {
        const totalPages = getTotalPages();
        const newPage = (currentPage + 1) % totalPages;
        currentPage = newPage;
        showPage(currentPage, true, 'next');
        resetAutoplay();
    }
    
    // Previous page
    function prevPage() {
        const totalPages = getTotalPages();
        const newPage = (currentPage - 1 + totalPages) % totalPages;
        currentPage = newPage;
        showPage(currentPage, true, 'prev');
        resetAutoplay();
    }
    
    // Start autoplay
    function startAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
        autoplayInterval = setInterval(() => {
            if (!isPaused && !isAnimating) {
                nextPage();
            }
        }, INTERVAL);
    }
    
    // Reset autoplay (restart timer after manual navigation)
    function resetAutoplay() {
        startAutoplay();
    }
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        isPaused = true;
    });
    
    carousel.addEventListener('mouseleave', () => {
        isPaused = false;
    });
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const totalPages = getTotalPages();
            if (currentPage >= totalPages) {
                currentPage = totalPages - 1;
            }
            createIndicators();
            showPage(currentPage, false);
        }, 250);
    });
    
    // Keyboard navigation
    carousel.addEventListener('keydown', (e) => {
        if (isAnimating) return;
        if (e.key === 'ArrowLeft') {
            // In RTL, left arrow goes to next
            nextPage();
        } else if (e.key === 'ArrowRight') {
            // In RTL, right arrow goes to previous
            prevPage();
        }
    });
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    stack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    stack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold && !isAnimating) {
            if (diff > 0) {
                // Swipe left (in RTL, go to next)
                nextPage();
            } else {
                // Swipe right (in RTL, go to previous)
                prevPage();
            }
        }
    }
    
    // Navigation button handlers
    // Prev button (on right side in RTL) goes to previous page
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            if (!isAnimating) {
                prevPage();
            }
        });
    }
    
    // Next button (on left side in RTL) goes to next page
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            if (!isAnimating) {
                nextPage();
            }
        });
    }
    
    // Initialize
    createIndicators();
    showPage(0, false);
    startAutoplay();
    
    // Make carousel focusable for keyboard navigation
    carousel.setAttribute('tabindex', '0');
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
