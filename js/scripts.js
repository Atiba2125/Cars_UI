document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Booking Form Simulation
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic animation feedback
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.style.opacity = '0.8';
            submitBtn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                bookingForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.style.opacity = '1';
                submitBtn.disabled = false;
                
                formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Request sent successfully! Our concierge will contact you shortly.';
                formMessage.className = 'form-message success';
                
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    // close mobile menu if open
                    navLinks.classList.remove('active');
                    
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Fleet Slider Logic
    const fleetCarousel = document.getElementById('fleetCarousel');
    if (fleetCarousel) {
        const slides = fleetCarousel.querySelectorAll('.fleet-slide');
        let currentSlide = 0;

        function showSlide(index) {
            // Remove active from all
            slides.forEach(slide => {
                slide.classList.remove('active');
            });

            // Handle bounds
            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;

            // Add active step-by-step to re-trigger CSS animations
            setTimeout(() => {
                slides[currentSlide].classList.add('active');
            }, 50);
        }

        // Attach events to all buttons
        slides.forEach((slide) => {
            const nextBtn = slide.querySelector('.next-slide');
            const prevBtn = slide.querySelector('.prev-slide');
            
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    showSlide(currentSlide + 1);
                });
            }
            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    showSlide(currentSlide - 1);
                });
            }
        });
    }

    // Featured In Carousel Logic
    const featuredTrack = document.getElementById('featuredTrack');
    const featPrev = document.getElementById('featPrev');
    const featNext = document.getElementById('featNext');

    if (featuredTrack && featPrev && featNext) {
        let scrollPos = 0;
        const cardWidth = 235; // 220px width + 15px gap
        
        featNext.addEventListener('click', () => {
            const maxScroll = featuredTrack.scrollWidth - featuredTrack.parentElement.clientWidth;
            scrollPos += cardWidth;
            if (scrollPos > maxScroll) scrollPos = maxScroll;
            featuredTrack.style.transform = `translateX(-${scrollPos}px)`;
        });

        featPrev.addEventListener('click', () => {
            scrollPos -= cardWidth;
            if (scrollPos < 0) scrollPos = 0;
            featuredTrack.style.transform = `translateX(-${scrollPos}px)`;
        });
    }

    // Client Grid Animation Logic
    const clientCards = document.querySelectorAll('.client-card');
    if (clientCards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            let delayCounter = 0;
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate-up');
                    }, delayCounter * 150); // 150ms stagger
                    delayCounter++;
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        clientCards.forEach(card => observer.observe(card));
    }

});
