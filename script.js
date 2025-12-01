// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when clicking on menu links
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && !e.target.closest('.nav-menu')) {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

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
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // On mobile, show everything immediately without animation
        brandLogos.style.opacity = 1;
        const items = brandLogos.querySelectorAll('.brand-logo-item');
        items.forEach(item => {
            item.classList.add('animate');
        });
    } else {
        // Desktop animation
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
            const scrollDistance = windowHeight * 0.5;
            const scrollProgress = Math.max(0, Math.min(1, (triggerPoint - sectionTop) / scrollDistance));
            
            // Move title words to the sides (curtain effect)
            if (scrollProgress > 0 && titleWords.length >= 2) {
                const moveDistance = scrollProgress * 250;
                const opacity = Math.max(0, 1 - scrollProgress * 2);
                
                titleWords[0].style.transform = `translateX(-${moveDistance}px)`;
                titleWords[0].style.opacity = opacity;
                
                titleWords[1].style.transform = `translateX(${moveDistance}px)`;
                titleWords[1].style.opacity = opacity;
            } else if (scrollProgress === 0) {
                titleWords[0].style.transform = 'translateX(0)';
                titleWords[0].style.opacity = '1';
                titleWords[1].style.transform = 'translateX(0)';
                titleWords[1].style.opacity = '1';
            }
            
            // Fade in and animate brand logos
            if (scrollProgress > 0.2 && !hasAnimated) {
                hasAnimated = true;
                const items = brandLogos.querySelectorAll('.brand-logo-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 60);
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
            
            // Show logos container
            if (scrollProgress > 0.15) {
                brandLogos.style.opacity = Math.min(1, (scrollProgress - 0.15) * 2.5);
            } else {
                brandLogos.style.opacity = 0;
            }
        });
    }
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

// Scroll-based animation for geographical cards
function initGeoScrollAnimation(gridId) {
    const geoGrid = document.getElementById(gridId);
    if (!geoGrid) return;
    
    // Disable animation on mobile devices
    const isMobile = window.innerWidth <= 768;
    if (isMobile) return;
    
    const geoCards = geoGrid.querySelectorAll('.geo-card');
    
    // Store positions with velocity for smooth motion
    const cardData = new Map();
    geoCards.forEach((card, index) => {
        cardData.set(card, {
            currentY: 0,
            velocityY: 0,
            currentX: 0,
            direction: index % 2 === 0 ? 1 : -1
        });
    });
    
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let animationId;
    
    // Continuous animation loop for ultra-smooth motion
    function animate() {
        const gridRect = geoGrid.getBoundingClientRect();
        
        // Only animate when grid is in viewport
        if (gridRect.top < window.innerHeight && gridRect.bottom > 0) {
            // Gradually reduce scroll velocity for smooth deceleration
            scrollVelocity *= 0.92;
            
            geoCards.forEach(card => {
                const data = cardData.get(card);
                
                // Apply scroll velocity to card movement
                data.velocityY += scrollVelocity * data.direction * 0.08;
                
                // Apply friction to velocity
                data.velocityY *= 0.88;
                
                // Update position
                data.currentY += data.velocityY;
                
                // Soft spring back to center
                const springForce = -data.currentY * 0.03;
                data.velocityY += springForce;
                
                // Limit maximum displacement
                const maxMove = 25;
                if (Math.abs(data.currentY) > maxMove) {
                    data.currentY = Math.sign(data.currentY) * maxMove;
                    data.velocityY *= 0.5;
                }
                
                // Apply transform
                card.style.transform = `translate(${data.currentX}px, ${data.currentY}px)`;
            });
        }
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Track scroll velocity
    function updateScrollVelocity() {
        const currentScrollY = window.scrollY;
        scrollVelocity = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;
    }
    
    window.addEventListener('scroll', updateScrollVelocity, { passive: true });
    
    // Start animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768 && animationId) {
            cancelAnimationFrame(animationId);
            // Reset transforms on mobile
            geoCards.forEach(card => {
                card.style.transform = 'translate(0, 0)';
            });
        }
    });
}

// Initialize scroll animation for both grids
initGeoScrollAnimation('geoGrid');
initGeoScrollAnimation('geoGridHome');

// Footer collapsible menu for mobile
const footerToggles = document.querySelectorAll('.footer-toggle');

footerToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const footerColumn = toggle.closest('.footer-collapsible');
        const isActive = footerColumn.classList.contains('active');
        
        // Close all other open sections
        document.querySelectorAll('.footer-collapsible.active').forEach(col => {
            if (col !== footerColumn) {
                col.classList.remove('active');
            }
        });
        
        // Toggle current section
        footerColumn.classList.toggle('active');
    });
});

// Also allow clicking on the header to toggle
const footerHeaders = document.querySelectorAll('.footer-column-header');

footerHeaders.forEach(header => {
    header.addEventListener('click', (e) => {
        if (e.target.closest('.footer-toggle')) return; // Skip if clicking the button itself
        
        const footerColumn = header.closest('.footer-collapsible');
        const isActive = footerColumn.classList.contains('active');
        
        // Close all other open sections
        document.querySelectorAll('.footer-collapsible.active').forEach(col => {
            if (col !== footerColumn) {
                col.classList.remove('active');
            }
        });
        
        // Toggle current section
        footerColumn.classList.toggle('active');
    });
});
