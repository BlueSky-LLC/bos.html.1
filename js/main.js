// ========================================
// NAVIGATION & SCROLL FUNCTIONALITY
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    // Phase Cards
    const phaseCards = document.querySelectorAll('.phase-card');
    
    // ========================================
    // Navbar Scroll Effect
    // ========================================
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class for styling
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Show/hide scroll to top button
        if (currentScroll > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
        
        lastScroll = currentScroll;
    });
    
    // ========================================
    // Mobile Menu Toggle
    // ========================================
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // ========================================
    // Smooth Scroll for Navigation Links
    // ========================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // Active Navigation Link on Scroll
    // ========================================
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.section');
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // ========================================
    // Phase Card Expand/Collapse
    // ========================================
    
    phaseCards.forEach(card => {
        const header = card.querySelector('.phase-header');
        const content = card.querySelector('.phase-content');
        
        header.addEventListener('click', () => {
            const isActive = card.classList.contains('active');
            
            // Close all phase cards
            phaseCards.forEach(c => {
                c.classList.remove('active');
            });
            
            // Open clicked card if it wasn't active
            if (!isActive) {
                card.classList.add('active');
                
                // Scroll to card after a short delay for animation
                setTimeout(() => {
                    const cardTop = card.offsetTop - 100;
                    window.scrollTo({
                        top: cardTop,
                        behavior: 'smooth'
                    });
                }, 300);
            }
        });
    });
    
    // ========================================
    // Scroll to Top Button
    // ========================================
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ========================================
    // Intersection Observer for Animations
    // ========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    const animatedElements = document.querySelectorAll('.overview-card, .phase-card, .showcase-card, .metric-category');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ========================================
    // Timeline Item Animations
    // ========================================
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, observerOptions);
    
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        timelineObserver.observe(item);
    });
    
    // ========================================
    // Dynamic Stats Counter Animation
    // ========================================
    
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // Observe hero stats for counter animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const statValue = entry.target.querySelector('.stat-value');
                if (statValue) {
                    const text = statValue.textContent;
                    // Only animate if it's a number
                    const number = parseInt(text.replace(/\D/g, ''));
                    if (!isNaN(number) && number > 0) {
                        statValue.textContent = '0';
                        setTimeout(() => {
                            animateCounter(statValue, number, 1500);
                        }, 200);
                    }
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // ========================================
    // Highlight Code Blocks (Basic)
    // ========================================
    
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
        // Add line numbers
        const lines = block.innerHTML.split('\n');
        const numberedLines = lines.map((line, index) => {
            return `<span class="line-number">${index + 1}</span>${line}`;
        }).join('\n');
        block.innerHTML = numberedLines;
        
        // Basic syntax highlighting
        block.innerHTML = block.innerHTML
            .replace(/\b(class|def|from|import|return|if|else|for|while|async|await)\b/g, '<span style="color: #c678dd;">$1</span>')
            .replace(/\b(self|True|False|None)\b/g, '<span style="color: #d19a66;">$1</span>')
            .replace(/"([^"]*)"/g, '<span style="color: #98c379;">"$1"</span>')
            .replace(/'([^']*)'/g, '<span style="color: #98c379;">\'$1\'</span>')
            .replace(/#.*/g, '<span style="color: #5c6370;">$&</span>');
    });
    
    // ========================================
    // Checklist Functionality
    // ========================================
    
    const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        // Load saved state from localStorage
        const checklistId = checkbox.parentElement.textContent.trim();
        const savedState = localStorage.getItem(`checklist-${checklistId}`);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
        
        // Save state on change
        checkbox.addEventListener('change', () => {
            localStorage.setItem(`checklist-${checklistId}`, checkbox.checked);
        });
    });
    
    // ========================================
    // Search Functionality (if needed in future)
    // ========================================
    
    function searchContent(query) {
        const sections = document.querySelectorAll('.phase-section, .phase-content');
        query = query.toLowerCase();
        
        sections.forEach(section => {
            const text = section.textContent.toLowerCase();
            if (text.includes(query)) {
                section.style.display = 'block';
                // Highlight the phase card
                const phaseCard = section.closest('.phase-card');
                if (phaseCard) {
                    phaseCard.classList.add('active');
                }
            } else {
                section.style.display = 'none';
            }
        });
    }
    
    // ========================================
    // Parallax Effect for Hero Background
    // ========================================
    
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            heroBackground.style.transform = `translateY(${parallax}px)`;
        });
    }
    
    // ========================================
    // Print Functionality
    // ========================================
    
    function printPage() {
        window.print();
    }
    
    // Add print button if needed
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', printPage);
    }
    
    // ========================================
    // Copy Code to Clipboard
    // ========================================
    
    const codeExamples = document.querySelectorAll('.code-example');
    codeExamples.forEach(example => {
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        copyBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 0.5rem 1rem;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 0.5rem;
            cursor: pointer;
            font-size: 0.875rem;
            transition: all 0.2s;
        `;
        
        const codeHeader = example.querySelector('.code-header');
        if (codeHeader) {
            codeHeader.style.position = 'relative';
            codeHeader.appendChild(copyBtn);
            
            copyBtn.addEventListener('click', () => {
                const code = example.querySelector('code');
                const text = code.textContent;
                
                navigator.clipboard.writeText(text).then(() => {
                    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
                    }, 2000);
                });
            });
        }
    });
    
    // ========================================
    // Keyboard Navigation
    // ========================================
    
    document.addEventListener('keydown', (e) => {
        // Press 'Escape' to close mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
        
        // Press 'Home' to scroll to top
        if (e.key === 'Home' && e.ctrlKey) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Press 'End' to scroll to bottom
        if (e.key === 'End' && e.ctrlKey) {
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
    });
    
    // ========================================
    // Progress Bar (Reading Progress)
    // ========================================
    
    function createProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'reading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 60px;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            z-index: 1001;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.pageYOffset;
            const progress = (scrolled / documentHeight) * 100;
            progressBar.style.width = `${progress}%`;
        });
    }
    
    createProgressBar();
    
    // ========================================
    // Dark Mode Toggle (Optional - already dark by default)
    // ========================================
    
    function toggleDarkMode() {
        document.body.classList.toggle('light-mode');
        const isDark = !document.body.classList.contains('light-mode');
        localStorage.setItem('darkMode', isDark);
    }
    
    // Load dark mode preference
    const darkModePreference = localStorage.getItem('darkMode');
    if (darkModePreference === 'false') {
        document.body.classList.add('light-mode');
    }
    
    // ========================================
    // Table of Contents Generator (Optional)
    // ========================================
    
    function generateTableOfContents() {
        const toc = document.getElementById('table-of-contents');
        if (!toc) return;
        
        const phases = document.querySelectorAll('.phase-card');
        const tocList = document.createElement('ul');
        tocList.className = 'toc-list';
        
        phases.forEach((phase, index) => {
            const phaseTitle = phase.querySelector('.phase-info h3').textContent;
            const li = document.createElement('li');
            const link = document.createElement('a');
            link.href = `#phase-${index + 1}`;
            link.textContent = phaseTitle;
            li.appendChild(link);
            tocList.appendChild(li);
        });
        
        toc.appendChild(tocList);
    }
    
    // ========================================
    // Initialize All Features
    // ========================================
    
    console.log('🚀 AI Real Estate Platform Guide - Initialized');
    console.log('📊 Phase cards: ' + phaseCards.length);
    console.log('🔗 Navigation links: ' + navLinks.length);
    
    // Add smooth reveal to page on load
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // ========================================
    // Performance Monitoring (Optional)
    // ========================================
    
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
        });
    }
    
    // ========================================
    // Analytics Event Tracking (Placeholder)
    // ========================================
    
    function trackEvent(eventName, eventData) {
        // Integration with Google Analytics, Mixpanel, etc.
        console.log('📊 Event tracked:', eventName, eventData);
        
        // Example: Google Analytics
        // gtag('event', eventName, eventData);
    }
    
    // Track phase card interactions
    phaseCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            trackEvent('phase_card_clicked', {
                phase_number: index + 1,
                phase_title: card.querySelector('.phase-info h3').textContent
            });
        });
    });
    
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.btn');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('cta_clicked', {
                button_text: btn.textContent.trim(),
                button_href: btn.getAttribute('href')
            });
        });
    });
    
});

// ========================================
// Utility Functions
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Smooth scroll to element
function scrollToElement(elementId, offset = 80) {
    const element = document.getElementById(elementId);
    if (element) {
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}