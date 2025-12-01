// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navMenu.classList.remove('active');
        }
    });
});

// Duplicate ticker content for seamless loop
const tickerContent = document.querySelector('.ticker-content');
if (tickerContent) {
    const clone = tickerContent.cloneNode(true);
    tickerContent.parentElement.appendChild(clone);
}

// Animate brand partners section on scroll with curtain effect
const brandPartnersSection = document.querySelector('.brand-partners-section');
const brandPartnersHeader = document.getElementById('brandPartnersHeader');
const brandLogos = document.getElementById('brandLogos');

if (brandPartnersSection && brandPartnersHeader && brandLogos) {
    let hasAnimated = false;
    const titleWords = brandPartnersHeader.querySelectorAll('.title-word');
    
    window.addEventListener('scroll', () => {
        const sectionRect = brandPartnersSection.getBoundingClientRect();
        const sectionTop = sectionRect.top;
        const sectionBottom = sectionRect.bottom;
        const windowHeight = window.innerHeight;
        
        // Only start animation when section is in view
        if (sectionTop > windowHeight || sectionBottom < 0) {
            return;
        }
        
        // Calculate scroll progress - faster progression for one scroll
        const triggerPoint = windowHeight * 0.7;
        const scrollDistance = windowHeight * 0.5; // Reduced for faster animation
        const scrollProgress = Math.max(0, Math.min(1, (triggerPoint - sectionTop) / scrollDistance));
        
        // Move title words to the sides (curtain effect) - faster movement
        if (scrollProgress > 0 && titleWords.length >= 2) {
            const moveDistance = scrollProgress * 250;
            const opacity = Math.max(0, 1 - scrollProgress * 2);
            
            titleWords[0].style.transform = `translateX(-${moveDistance}px)`;
            titleWords[0].style.opacity = opacity;
            
            titleWords[1].style.transform = `translateX(${moveDistance}px)`;
            titleWords[1].style.opacity = opacity;
        } else if (scrollProgress === 0) {
            // Reset when scrolling back up
            titleWords[0].style.transform = 'translateX(0)';
            titleWords[0].style.opacity = '1';
            titleWords[1].style.transform = 'translateX(0)';
            titleWords[1].style.opacity = '1';
        }
        
        // Fade in and animate brand logos - earlier start
        if (scrollProgress > 0.2 && !hasAnimated) {
            hasAnimated = true;
            const items = brandLogos.querySelectorAll('.brand-logo-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('animate');
                }, index * 60); // Faster stagger
            });
        }
        
        // Reset animation flag when scrolling back up
        if (scrollProgress < 0.1 && hasAnimated) {
            hasAnimated = false;
            const items = brandLogos.querySelectorAll('.brand-logo-item');
            items.forEach(item => {
                item.classList.remove('animate');
            });
        }
        
        // Show logos container - faster fade
        if (scrollProgress > 0.15) {
            brandLogos.style.opacity = Math.min(1, (scrollProgress - 0.15) * 2.5);
        } else {
            brandLogos.style.opacity = 0;
        }
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            inquiry: document.getElementById('inquiry').value
        };
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', formData);
        
        // Show success message
        alert('Thank you for your message! We will get back to you shortly.');
        
        // Reset form
        contactForm.reset();
    });
}

// Geographical scope parallax effect
function initGeoParallax(gridId) {
    const geoGrid = document.getElementById(gridId);
    if (geoGrid) {
        const geoCards = geoGrid.querySelectorAll('.geo-card');
        
        geoGrid.addEventListener('mousemove', (e) => {
            const rect = geoGrid.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            geoCards.forEach(card => {
                const cardRect = card.getBoundingClientRect();
                const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
                const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;
                
                const deltaX = (mouseX - cardCenterX) / centerX;
                const deltaY = (mouseY - cardCenterY) / centerY;
                
                const parallaxSpeed = parseFloat(card.dataset.parallax) || 0.05;
                const moveX = deltaX * 20 * parallaxSpeed;
                const moveY = deltaY * 20 * parallaxSpeed;
                
                card.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
        
        geoGrid.addEventListener('mouseleave', () => {
            geoCards.forEach(card => {
                card.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// Initialize parallax for both grids
initGeoParallax('geoGrid');
initGeoParallax('geoGridHome');
