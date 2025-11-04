// ============================================================================
// RINASCIMENTO OSCURO - Interactive JavaScript
// Navigation, Scroll Effects, and UI Enhancements
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    
    // === SCROLL TO TOP BUTTON ===
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // === ACTIVE NAV HIGHLIGHTING ===
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sections = document.querySelectorAll('section[id]');
    
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 150;
        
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
    
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection(); // Run on load
    
    // === SMOOTH SCROLLING FOR ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" (like scroll-to-top)
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const sidebar = document.querySelector('.sidebar');
                if (sidebar && sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                }
            }
        });
    });
    
    // === MOBILE MENU TOGGLE ===
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
            this.innerHTML = sidebar.classList.contains('open') ? '✕' : '☰';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                if (sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                    menuToggle.innerHTML = '☰';
                }
            }
        });
    }
    
    // === TABLE ENHANCEMENTS ===
    // Make tables scrollable on mobile
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        if (!table.parentElement.classList.contains('table-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper';
            wrapper.style.overflowX = 'auto';
            wrapper.style.margin = '1.5rem 0';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
    
    // === EXTERNAL LINKS ===
    // Add indicator for external links
    const links = document.querySelectorAll('a[href^="http"]');
    links.forEach(link => {
        if (!link.hostname.includes(window.location.hostname)) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
            link.innerHTML += ' ↗';
        }
    });
    
    // === PRINT PREPARATION ===
    // Add print button functionality
    const printButtons = document.querySelectorAll('.print-button');
    printButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.print();
        });
    });
    
    // === COPY CODE BLOCKS ===
    // Add copy button to code blocks
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
        const pre = block.parentElement;
        const button = document.createElement('button');
        button.className = 'copy-code-button';
        button.textContent = '📋 Copia';
        button.style.cssText = `
            position: absolute;
            top: 0.5rem;
            right: 0.5rem;
            padding: 0.3rem 0.6rem;
            background: var(--gold);
            color: var(--ink-black);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.8rem;
            font-family: var(--font-display);
            font-weight: 600;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        pre.style.position = 'relative';
        pre.appendChild(button);
        
        pre.addEventListener('mouseenter', () => button.style.opacity = '1');
        pre.addEventListener('mouseleave', () => button.style.opacity = '0');
        
        button.addEventListener('click', async function() {
            const text = block.textContent;
            try {
                await navigator.clipboard.writeText(text);
                button.textContent = '✓ Copiato!';
                setTimeout(() => {
                    button.textContent = '📋 Copia';
                }, 2000);
            } catch (err) {
                button.textContent = '✗ Errore';
                setTimeout(() => {
                    button.textContent = '📋 Copia';
                }, 2000);
            }
        });
    });
    
    // === CHECKLIST INTERACTIVITY ===
    // Make checklists interactive
    const checklistItems = document.querySelectorAll('.checklist li');
    checklistItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const checkbox = this.querySelector('::before') || this;
            if (this.classList.contains('checked')) {
                this.classList.remove('checked');
                this.style.textDecoration = 'none';
                this.style.opacity = '1';
            } else {
                this.classList.add('checked');
                this.style.textDecoration = 'line-through';
                this.style.opacity = '0.6';
            }
        });
    });
    
    // === TOOLTIP FUNCTIONALITY ===
    // Add tooltips to abbreviations
    const abbreviations = document.querySelectorAll('abbr[title]');
    abbreviations.forEach(abbr => {
        abbr.style.cursor = 'help';
        abbr.style.textDecoration = 'underline dotted';
        abbr.style.textDecorationColor = 'var(--gold)';
    });
    
    // === SEARCH FUNCTIONALITY (if search box exists) ===
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const contentSections = document.querySelectorAll('.content-wrapper section');
            
            if (searchTerm.length < 3) {
                contentSections.forEach(section => {
                    section.style.display = 'block';
                });
                return;
            }
            
            contentSections.forEach(section => {
                const text = section.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    section.style.display = 'block';
                    // Highlight matching text
                    highlightText(section, searchTerm);
                } else {
                    section.style.display = 'none';
                }
            });
        });
    }
    
    // === LAZY LOADING IMAGES (if any) ===
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // === READING PROGRESS BAR ===
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: var(--header-height);
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--gold), var(--blood-red));
        z-index: 1001;
        transition: width 0.2s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = progress + '%';
    });
    
    // === DARK MODE TOGGLE (optional feature) ===
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    if (darkModeToggle) {
        // Check for saved preference
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        darkModeToggle.addEventListener('click', function() {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
    
    // === ACCESSIBILITY ENHANCEMENTS ===
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Salta al contenuto';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--blood-red);
        color: var(--gold-light);
        padding: 8px;
        text-decoration: none;
        z-index: 2000;
        font-weight: bold;
    `;
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // === INITIALIZATION COMPLETE ===
    console.log('🏰 Rinascimento Oscuro - Site initialized successfully');
    
});

// === UTILITY FUNCTIONS ===

function highlightText(element, searchTerm) {
    // Simple text highlighting (can be enhanced)
    const innerHTML = element.innerHTML;
    const index = innerHTML.toLowerCase().indexOf(searchTerm);
    if (index >= 0) {
        const highlightedText = innerHTML.substring(index, index + searchTerm.length);
        const newHTML = innerHTML.substring(0, index) + 
                       '<mark style="background: var(--gold-light);">' + 
                       highlightedText + 
                       '</mark>' + 
                       innerHTML.substring(index + searchTerm.length);
        element.innerHTML = newHTML;
    }
}

// === PERFORMANCE MONITORING ===
window.addEventListener('load', function() {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`📊 Page loaded in ${pageLoadTime}ms`);
    }
});
