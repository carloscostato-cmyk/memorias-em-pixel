/**
 * MEMÓRIAS EM PIXELS - Main JavaScript
 * 
 * Features:
 * - Mobile navigation toggle
 * - Header scroll effect
 * - FAQ accordion
 * - Smooth scroll
 * - Active link highlighting
 */

document.addEventListener('DOMContentLoaded', function () {

    // ============================================================
    // HEADER SCROLL EFFECT
    // ============================================================
    const header = document.getElementById('header');
    
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // Initial check

    // ============================================================
    // MOBILE NAVIGATION TOGGLE
    // ============================================================
    const navToggle = document.getElementById('navToggle');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', function () {
            this.classList.toggle('active');
            navList.classList.toggle('open');
            document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
        });
    }

    // Close mobile nav when clicking a link
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navList.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', function (e) {
        if (navList && navList.classList.contains('open')) {
            const isNav = e.target.closest('.nav');
            const isToggle = e.target.closest('.nav-toggle');
            if (!isNav && !isToggle) {
                navToggle.classList.remove('active');
                navList.classList.remove('open');
                document.body.style.overflow = '';
            }
        }
    });

    // ============================================================
    // FAQ ACCORDION
    // ============================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            // Close all FAQ items
            faqItems.forEach(function (otherItem) {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ============================================================
    // ACTIVE NAV LINK HIGHLIGHTING (Scroll Spy)
    // ============================================================
    const sections = document.querySelectorAll('section[id]');

    function handleActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 120; // Offset for header height

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleActiveLink, { passive: true });
    handleActiveLink(); // Initial check

    // ============================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS (Fallback)
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================================
    // INTERSECTION OBSERVER - FADE IN ANIMATIONS
    // ============================================================
    const animateElements = document.querySelectorAll(
        '.about-card, .service-card, .step, .pricing-card, ' +
        '.coverage-item, .equipment-card, .testimonial-card, ' +
        '.social-card'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    } else {
        // Fallback: show all elements immediately
        animateElements.forEach(function (el) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

    // ============================================================
    // WHATSAPP FLOATING BUTTON - TRACK VISIBILITY
    // ============================================================
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', function () {
            // Button remains visible always, but we ensure it doesn't overlap
            // with the footer on extreme bottom
            const scrollY = window.scrollY;
            lastScrollY = scrollY;
        }, { passive: true });
    }

}); // End DOMContentLoaded