
// JavaScript for Premium Travel Website

document.addEventListener('DOMContentLoaded', function () {
    // ========== Header Scroll Effect ==========
    const header = document.getElementById('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ========== Hero Slider ==========
    const heroCards = document.querySelectorAll('.hero .card');
    const heroDots = document.querySelectorAll('.hero .dot');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const pageNumber = document.querySelector('.page-number');

    let currentSlide = 0;
    const totalSlides = heroCards.length;

    // Initialize hero slider
    function initHeroSlider() {
        updateHeroSlider();

        // Auto slide every 5 seconds
        setInterval(() => {
            nextHeroSlide();
        }, 5000);
    }

    // Update hero slider based on current slide
    function updateHeroSlider() {
        // Remove active class from all cards and dots
        heroCards.forEach(card => card.classList.remove('active'));
        heroDots.forEach(dot => dot.classList.remove('active'));

        // Add active class to current slide
        heroCards[currentSlide].classList.add('active');
        heroDots[currentSlide].classList.add('active');

        // Update page number (with leading zero)
        pageNumber.textContent = (currentSlide + 1).toString().padStart(2, '0');
    }

    // Go to specific slide in hero
    function goToHeroSlide(slideIndex) {
        currentSlide = slideIndex;
        if (currentSlide >= totalSlides) currentSlide = 0;
        if (currentSlide < 0) currentSlide = totalSlides - 1;

        updateHeroSlider();
    }

    // Next slide in hero
    function nextHeroSlide() {
        currentSlide++;
        if (currentSlide >= totalSlides) currentSlide = 0;
        updateHeroSlider();
    }

    // Previous slide in hero
    function prevHeroSlide() {
        currentSlide--;
        if (currentSlide < 0) currentSlide = totalSlides - 1;
        updateHeroSlider();
    }

    // Event Listeners for hero slider
    prevArrow.addEventListener('click', prevHeroSlide);
    nextArrow.addEventListener('click', nextHeroSlide);

    // Dot click events for hero slider
    heroDots.forEach(dot => {
        dot.addEventListener('click', function () {
            const slideIndex = parseInt(this.getAttribute('data-index'));
            goToHeroSlide(slideIndex);
        });
    });

    // Card click events for hero slider
    heroCards.forEach(card => {
        card.addEventListener('click', function () {
            const slideIndex = parseInt(this.getAttribute('data-index'));
            goToHeroSlide(slideIndex);
        });
    });

    // Initialize the hero slider
    initHeroSlider();

   
    

    

    // ========== Smooth Scrolling for Navigation Links ==========
    document.querySelectorAll('nav a, .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Only handle internal links
            if (href.startsWith('#')) {
                e.preventDefault();

                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========== Search Functionality ==========
    const searchIcon = document.querySelector('.search-icon');
    searchIcon.addEventListener('click', function () {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search destinations...';
        searchInput.style.cssText = `
                    position: absolute;
                    top: 100%;
                    right: 0;
                    padding: 0.5rem 1rem;
                    border: 1px solid #ddd;
                    border-radius: 20px;
                    outline: none;
                    width: 200px;
                    transition: all 0.3s ease;
                `;

        this.parentElement.style.position = 'relative';
        this.parentElement.appendChild(searchInput);

        searchInput.focus();

        searchInput.addEventListener('blur', function () {
            this.remove();
        });

        searchInput.addEventListener('keyup', function (e) {
            if (e.key === 'Enter') {
                alert('Search functionality would be implemented here. Searching for: ' + this.value);
                this.remove();
            }
        });
    });

    // ========== Destination Card Hover Effects ==========
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });