/* =====================================================
   ASLAN WONG - Swiss Portfolio Interactions
   Minimal JavaScript for Swiss International Style
   ===================================================== */

(function() {
    'use strict';

    // =====================================================
    // SMOOTH SCROLL NAVIGATION
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 20;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =====================================================
    // STAT COUNTER ANIMATION
    // =====================================================
    function animateCounter(element) {
        const target = parseInt(element.dataset.target, 10);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;
        
        function update() {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }
        
        update();
    }
    
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => counterObserver.observe(num));

    // =====================================================
    // LOADING SEQUENCE
    // =====================================================
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease-out';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 50);
    });

    // =====================================================
    // ACTIVE LINK HIGHLIGHTING
    // =====================================================
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveSection() {
        const scrollPos = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Could be used for navigation highlighting if needed
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveSection, { passive: true });

    // =====================================================
    // CARD HOVER EFFECTS
    // =====================================================
    const hoverCards = document.querySelectorAll('.research-card, .project-card, .award-item, .edu-item, .patent-item');
    
    hoverCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // =====================================================
    // PUBLICATIONS FILTER
    // =====================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const pubRows = document.querySelectorAll('.pub-row');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            // Filter publications with animation
            pubRows.forEach((row, index) => {
                const rowType = row.dataset.type;
                const shouldShow = filter === 'all' || rowType === filter;
                
                if (shouldShow) {
                    row.classList.remove('hidden');
                    row.style.opacity = '0';
                    row.style.transform = 'translateY(10px)';
                    
                    setTimeout(() => {
                        row.style.transition = 'all 0.3s ease-out';
                        row.style.opacity = '1';
                        row.style.transform = 'translateY(0)';
                    }, index * 30);
                } else {
                    row.classList.add('hidden');
                }
            });
        });
    });

    // =====================================================
    // RESIZE HANDLER
    // =====================================================
    let resizeTimeout;
    
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Recalculate any layout-dependent elements
        }, 250);
    });

})();
