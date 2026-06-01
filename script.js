document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.testimonial-track');
    const slides = Array.from(track.children);
    const dotsContainer = document.querySelector('.slider-dots');

    // Configuration
    const autoSlideInterval = 4000; // 4 seconds
    let currentIndex = 0;
    let slidesPerView = getSlidesPerView();
    let autoSlideTimer;

    // Determine how many slides are visible based on window width
    function getSlidesPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    // Calculate total pages (dots) needed
    // Example: 5 slides, 3 per view -> we can show index 0, 1, 2. 
    // Actually simpler logic: just scroll one by one, but limit max index.
    // Max index = total slides - slides per view
    function getMaxIndex() {
        return slides.length - slidesPerView;
    }

    // Initialize Dots
    function createDots() {
        dotsContainer.innerHTML = '';
        const dotCount = slides.length - slidesPerView + 1; // Number of valid starting positions

        // If we have fewer slides than view count, no scroll needed
        if (dotCount <= 0) return;

        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(i);
                resetAutoSlide();
            });
            dotsContainer.appendChild(dot);
        }
    }
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Update Dots
    function updateDots(index) {
        const dots = document.querySelectorAll('.dot');
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }

    // Move Slide
    function goToSlide(index) {
        const maxIndex = getMaxIndex();

        // Loop logic
        if (index > maxIndex) {
            index = 0;
        } else if (index < 0) {
            index = maxIndex;
        }

        currentIndex = index;

        // Calculate percentage to move
        // Each slide is 100% / slidesPerView width
        // We move by index * (100 / slidesPerView)%
        const movePercentage = currentIndex * (100 / slidesPerView);
        track.style.transform = `translateX(-${movePercentage}%)`;

        updateDots(currentIndex);
    }

    // Auto Slide
    function startAutoSlide() {
        autoSlideTimer = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, autoSlideInterval);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        startAutoSlide();
    }

    // Handle Resize
    window.addEventListener('resize', () => {
        const newSlidesPerView = getSlidesPerView();
        if (newSlidesPerView !== slidesPerView) {
            slidesPerView = newSlidesPerView;
            createDots();
            goToSlide(0); // Reset to start to avoid layout bugs
        }
    });

    // Pause on Hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    track.addEventListener('mouseleave', startAutoSlide);

    // Initialize
    createDots();
    startAutoSlide();

    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
    // FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;

            console.log('FAQ clicked:', header.innerText, 'Currently active:', header.classList.contains('active'));

            // Toggle active class
            const isActive = header.classList.contains('active');

            if (isActive) {
                header.classList.remove('active');
                content.style.maxHeight = null;
                content.style.opacity = 0;
            } else {
                header.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
                content.style.opacity = 1;
            }

            // Optional: Close other open accordion items
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = 0;
                }
            });
        });
    });
});
