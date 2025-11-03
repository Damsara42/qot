// main.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 600,
        once: true,
        offset: 100
    });

    // Mobile navigation toggle
    const hamburger = document.querySelector('.nav__hamburger');
    const navMenu = document.querySelector('.nav__menu');

    // Mobile dropdown handling
    const dropdownToggle = document.querySelector('.nav__link--dropdown');
    const dropdownMenu = document.querySelector('.nav__dropdown');

    if (dropdownToggle && dropdownMenu) {
        // Close dropdown when clicking elsewhere
        document.addEventListener('click', function(e) {
            if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.pointerEvents = 'none';
            }
        });

        // Mobile touch handling
        dropdownToggle.addEventListener('touchstart', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const isActive = dropdownMenu.style.display === 'block';
                dropdownMenu.style.display = isActive ? 'none' : 'block';
            }
        });
    }
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Theme toggle
    const themeToggle = document.querySelector('.nav__theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('light-theme');
            // Save preference to localStorage
            const isLight = document.body.classList.contains('light-theme');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
        }
    }

    // Search functionality
    const searchBtn = document.querySelector('.nav__search');
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.querySelector('.search__input');
    
    if (searchBtn && searchModal) {
        searchBtn.addEventListener('click', function() {
            searchModal.classList.add('active');
            searchInput.focus();
        });
    }

    // Modal functionality
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal__close');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
        });
    });
    
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this || e.target.classList.contains('modal__overlay')) {
                this.classList.remove('active');
            }
        });
    });

    // Video modal
    const videoCta = document.querySelector('.hero__cta');
    const videoModal = document.getElementById('video-modal');
    
    if (videoCta && videoModal) {
        videoCta.addEventListener('click', function() {
            videoModal.classList.add('active');
            // Initialize player if not already initialized
            if (window.player) {
                window.player.play();
            }
        });
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            const resultsContainer = document.querySelector('.search__results');
            
            if (query.length < 2) {
                resultsContainer.innerHTML = '<p class="search__placeholder">Type at least 2 characters to search</p>';
                return;
            }
            
            // Simulate search results (in a real implementation, this would be an API call)
            const results = performSearch(query);
            displaySearchResults(results, resultsContainer);
        });
    }

    // Initialize GLightbox for galleries
    if (typeof GLightbox !== 'undefined') {
        const lightbox = GLightbox({
            touchNavigation: true,
            loop: true,
            autoplayVideos: true
        });
    }

    // Filter functionality for clips page
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterType = this.dataset.filterType;
            const filterValue = this.dataset.filterValue;
            
            // Remove active class from all buttons in this group
            this.parentElement.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter clips
            filterClips(filterType, filterValue);
        });
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav__menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// Search function (simulated - would connect to real data in production)
function performSearch(query) {
    // This is a simplified example - in a real implementation, 
    // you would search through your actual content
    const sampleResults = [
        { 
            type: 'actor', 
            title: 'Kim Soo-hyun', 
            description: 'Plays Baek Hyun-woo', 
            url: '/actors/#kim-soo-hyun' 
        },
        { 
            type: 'actor', 
            title: 'Kim Ji-won', 
            description: 'Plays Hong Hae-in', 
            url: '/actors/#kim-ji-won' 
        },
        { 
            type: 'clip', 
            title: 'Emotional Reunion', 
            description: 'Episode 5 - Tearful moment', 
            url: '/clips/#ep5-reunion' 
        },
        { 
            type: 'edit', 
            title: 'Hae-in Fashion Edit', 
            description: 'Fan edit showcasing outfits', 
            url: '/edits/#hae-in-fashion' 
        },
        { 
            type: 'character', 
            title: 'Hong Hae-in', 
            description: 'Chaebol heiress of Queens Group', 
            url: '/characters/hae-in.html' 
        },
        { 
            type: 'character', 
            title: 'Baek Hyun-woo', 
            description: 'Legal director at Queens Group', 
            url: '/characters/hyun-woo.html' 
        }
    ];
    
    return sampleResults.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
    );
}

function displaySearchResults(results, container) {
    if (results.length === 0) {
        container.innerHTML = '<p class="search__no-results">No results found</p>';
        return;
    }
    
    container.innerHTML = results.map(result => `
        <a href="${result.url}" class="search__result">
            <div class="search__result-type">${result.type}</div>
            <div class="search__result-content">
                <h4 class="search__result-title">${result.title}</h4>
                <p class="search__result-description">${result.description}</p>
            </div>
        </a>
    `).join('');
}

// Filter clips function
function filterClips(type, value) {
    const clipCards = document.querySelectorAll('.clip-card');
    
    clipCards.forEach(card => {
        if (value === 'all') {
            card.style.display = 'block';
        } else {
            const cardValue = card.dataset[type];
            if (cardValue && cardValue.includes(value)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Initialize Swiper for carousels
function initSwiper() {
    if (typeof Swiper !== 'undefined') {
        const swiperElements = document.querySelectorAll('.swiper');
        swiperElements.forEach(element => {
            new Swiper(element, {
                loop: true,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    },
                },
            });
        });
    }
}

// Call initSwiper when DOM is loaded
document.addEventListener('DOMContentLoaded', initSwiper);