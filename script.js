document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader Fade Out ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600); // matches the CSS transition time
        });

        // Backup: Hide preloader if load event takes too long (e.g. slow network assets)
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 600);
            }
        }, 3000);
    }

    // --- Dark / Light Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check localStorage or system prefers-color-scheme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // --- Sticky Header Scroll Styling ---
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load

    // --- Mobile Hamburger Menu Drawer ---
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-menu-close');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const openMobileMenu = () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent scrolling behind menu
    };

    const closeMobileMenu = () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing after reveal to improve scroll performance
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    // --- Active Link Highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const activeLinkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '-80px 0px -50% 0px'
    });
    sections.forEach(sec => {
        activeLinkObserver.observe(sec);
    });

    // --- Stats Counter Animation ---
    const statsSection = document.querySelector('.stats-container');
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            let count = 0;
            const duration = 1800; // Total duration in ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const timer = setInterval(() => {
                // If it's a large target, increment faster
                if (target > 1000) {
                    count += Math.ceil(target / 80);
                } else if (target > 100) {
                    count += Math.ceil(target / 40);
                } else {
                    count += 1;
                }

                if (count >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    stat.textContent = count.toLocaleString();
                }
            }, stepTime);
        });
    };

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });

        statsObserver.observe(statsSection);
    }

    // --- Volunteer Form Validation & Success Overlay ---
    const volunteerForm = document.getElementById('volunteer-form');
    const successOverlay = document.getElementById('form-success');
    const successClose = document.getElementById('success-close');

    // Email regex check helper
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    if (volunteerForm) {
        volunteerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clear current errors
            const formGroups = volunteerForm.querySelectorAll('.form-group');
            formGroups.forEach(grp => grp.classList.remove('invalid'));

            let isValid = true;

            const fullname = document.getElementById('fullname');
            const email = document.getElementById('email');
            const interest = document.getElementById('interest');

            if (!fullname.value.trim()) {
                fullname.closest('.form-group').classList.add('invalid');
                isValid = false;
            }

            if (!email.value.trim() || !isValidEmail(email.value.trim())) {
                email.closest('.form-group').classList.add('invalid');
                isValid = false;
            }

            if (!interest.value) {
                interest.closest('.form-group').classList.add('invalid');
                isValid = false;
            }

            if (isValid) {
                // Show modal overlay
                if (successOverlay) {
                    successOverlay.classList.add('active');
                }
                volunteerForm.reset();
            }
        });
    }

    if (successClose && successOverlay) {
        successClose.addEventListener('click', () => {
            successOverlay.classList.remove('active');
        });
    }

    // --- Newsletter Form Validation ---
    const newsletterForm = document.getElementById('newsletter-form');
    const nlEmail = document.getElementById('nl-email');
    const nlError = document.getElementById('nl-error');
    const nlSuccess = document.getElementById('nl-success');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            nlError.style.display = 'none';
            nlSuccess.style.display = 'none';

            if (!nlEmail.value.trim() || !isValidEmail(nlEmail.value.trim())) {
                nlError.style.display = 'block';
            } else {
                nlSuccess.style.display = 'block';
                newsletterForm.reset();
                setTimeout(() => {
                    nlSuccess.style.display = 'none';
                }, 5000);
            }
        });
    }

    // --- Back-to-Top Button Behavior ---
    const backToTopBtn = document.getElementById('back-to-top');

    const handleBackToTopVisibility = () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    if (backToTopBtn) {
        window.addEventListener('scroll', handleBackToTopVisibility);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
