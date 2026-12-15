
// Coverflow Class
class PhotoCoverflow {
    constructor() {
        this.container = document.getElementById('coverflowContainer');
        this.items = document.querySelectorAll('.coverflow-item');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.playPauseBtn = document.getElementById('playPauseBtn');

        this.currentIndex = 4;
        this.totalItems = this.items.length;
        this.isPlaying = false;
        this.autoPlayInterval = null;
        this.autoPlaySpeed = 4000;

        // Only initialize if portfolio exists
        if (!this.container || this.totalItems === 0) return;

        // Keep starting index within available items
        this.currentIndex = Math.min(this.currentIndex, this.totalItems - 1);

        this.init();
    }

    init() {
        this.updateCoverflow();
        this.bindEvents();
    }

    bindEvents() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }

        if (this.playPauseBtn) {
            this.playPauseBtn.addEventListener('click', () => this.toggleAutoPlay());
        }

        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goTo(index));
        });

        this.items.forEach((item, index) => {
            item.addEventListener('click', () => {
                if (index !== this.currentIndex) {
                    this.goTo(index);
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (!this.container.isConnected) return;

            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
            if (e.key === ' ' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
                e.preventDefault();
                this.toggleAutoPlay();
            }
        });

        let startX = 0;
        let startY = 0;

        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        this.container.addEventListener('touchend', (e) => {
            if (!startX) return;

            const diffX = startX - e.changedTouches[0].clientX;
            const diffY = startY - e.changedTouches[0].clientY;

            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                diffX > 0 ? this.next() : this.prev();
            }

            startX = 0;
            startY = 0;
        }, { passive: true });

        window.addEventListener('resize', () => {
            this.updateCoverflow();
        });
    }

    updateCoverflow() {
        if (!this.totalItems) return;

        const isMobile = window.innerWidth <= 768;
        const isSmallMobile = window.innerWidth <= 480;
        const viewportHeight = window.innerHeight;

        let baseSpacing = 220;

        if (viewportHeight > 900) {
            baseSpacing = 250;
        } else if (viewportHeight < 768) {
            baseSpacing = 180;
        }

        if (isSmallMobile) {
            baseSpacing = Math.min(baseSpacing * 0.7, 140);
        } else if (isMobile) {
            baseSpacing = Math.min(baseSpacing * 0.8, 170);
        }

        this.items.forEach((item, index) => {
            let offset = index - this.currentIndex;

            if (offset > this.totalItems / 2) {
                offset -= this.totalItems;
            } else if (offset < -this.totalItems / 2) {
                offset += this.totalItems;
            }

            let translateZ = 0;
            let rotateY = 0;
            let scale = 1;
            let opacity = 1;

            const translateX = offset * baseSpacing;

            if (offset === 0) {
                translateZ = 100;
                scale = 1.1;
            } else if (Math.abs(offset) === 1) {
                rotateY = offset * -40;
                scale = 0.85;
                opacity = 0.7;
            } else if (Math.abs(offset) === 2) {
                translateZ = -100;
                rotateY = offset * -50;
                scale = 0.7;
                opacity = 0.5;
            } else if (Math.abs(offset) === 3) {
                translateZ = -150;
                rotateY = offset * -60;
                scale = 0.6;
                opacity = 0.3;
            } else {
                translateZ = -200;
                rotateY = offset * -70;
                scale = 0.5;
                opacity = 0.2;
            }

            item.style.transform = `
                translate(-50%, -50%)
                translateX(${translateX}px)
                translateZ(${translateZ}px)
                rotateY(${rotateY}deg)
                scale(${scale})
            `;

            item.style.opacity = opacity;
            item.style.zIndex = this.totalItems - Math.abs(offset);
        });

        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });
    }

    toggleAutoPlay() {
        if (!this.playPauseBtn) return;

        if (this.isPlaying) {
            this.stopAutoPlay();
            this.playPauseBtn.innerHTML = '▶';
            this.playPauseBtn.classList.remove('playing');
        } else {
            this.startAutoPlay();
            this.playPauseBtn.innerHTML = '❚❚';
            this.playPauseBtn.classList.add('playing');
        }
    }

    startAutoPlay() {
        this.isPlaying = true;
        this.autoPlayInterval = setInterval(() => this.next(), this.autoPlaySpeed);
    }

    stopAutoPlay() {
        this.isPlaying = false;
        clearInterval(this.autoPlayInterval);
        this.autoPlayInterval = null;
    }

    prev() {
        if (!this.totalItems) return;
        this.currentIndex = (this.currentIndex - 1 + this.totalItems) % this.totalItems;
        this.updateCoverflow();
    }

    next() {
        if (!this.totalItems) return;
        this.currentIndex = (this.currentIndex + 1) % this.totalItems;
        this.updateCoverflow();
    }

    goTo(index) {
        if (index < 0 || index >= this.totalItems) return;
        this.currentIndex = index;
        this.updateCoverflow();
    }
}


// Initialize Website
document.addEventListener('DOMContentLoaded', () => {

    // Initialize Portfolio ONLY if it exists
    if (document.getElementById('coverflowContainer')) {
        new PhotoCoverflow();
    }

    // Hide Loading Screen
    const loadingScreen = document.getElementById('loadingScreen');

    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 500);
    }

    // Header Scroll Effect
    const header = document.getElementById('header');

    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active Navigation Highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            if (window.pageYOffset >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');

            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < window.innerHeight - 150) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

});

document.querySelectorAll('.contact-hero-video').forEach(video => {
    video.defaultPlaybackRate = 0.5;
    video.playbackRate = 0.5;

    video.addEventListener('loadeddata', () => {
        video.playbackRate = 0.5;
    });
});