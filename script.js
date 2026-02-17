// ===== Mobile Navigation Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) span.style.opacity = '0';
                if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                span.style.transform = 'none';
                span.style.opacity = '1';
            }
        });
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        });
    });
}

// ===== Smooth Scrolling =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Scroll to Top Button =====
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== Counter Animation =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Trigger counter animation when hero section is visible
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    counterObserver.observe(heroStats);
}

// ===== Tutorial Filter =====
const filterBtns = document.querySelectorAll('.filter-btn');
const tutorialCards = document.querySelectorAll('.tutorial-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        tutorialCards.forEach(card => {
            const level = card.getAttribute('data-level');
            
            if (filter === 'all') {
                card.style.display = 'flex';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else if (level === filter) {
                card.style.display = 'flex';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== Command Search =====
function searchCommands() {
    const searchInput = document.getElementById('commandSearch');
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm === '') {
        alert('Please enter a search term');
        return;
    }
    
    const commandItems = document.querySelectorAll('.command-item');
    let foundCount = 0;
    
    commandItems.forEach(item => {
        const code = item.querySelector('code').textContent.toLowerCase();
        const desc = item.querySelector('.command-desc').textContent.toLowerCase();
        
        if (code.includes(searchTerm) || desc.includes(searchTerm)) {
            item.style.display = 'block';
            item.style.backgroundColor = '#fffbcc';
            foundCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    if (foundCount === 0) {
        alert('No commands found matching "' + searchInput.value + '"');
        // Reset display
        commandItems.forEach(item => {
            item.style.display = 'block';
            item.style.backgroundColor = 'white';
        });
    } else {
        // Show result count
        setTimeout(() => {
            alert(`Found ${foundCount} command(s) matching "${searchInput.value}"`);
        }, 100);
    }
}

// Allow Enter key to search
document.getElementById('commandSearch')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCommands();
    }
});

// Reset search when input is cleared
document.getElementById('commandSearch')?.addEventListener('input', (e) => {
    if (e.target.value === '') {
        const commandItems = document.querySelectorAll('.command-item');
        commandItems.forEach(item => {
            item.style.display = 'block';
            item.style.backgroundColor = 'white';
        });
    }
});

// ===== Open Tutorial Function =====
function openTutorial(filename) {
    const tutorialUrl = '../' + filename;
    
    // Check if file exists (in real scenario, this would be a proper check)
    // For now, we'll just show a notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #2496ed, #0db7ed);
        color: white;
        padding: 20px 30px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
    `;
    notification.innerHTML = `
        <strong>📚 Opening Tutorial:</strong><br>
        ${filename}<br>
        <small>Tutorial will open in parent directory</small>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
    
    // Try to open the file
    setTimeout(() => {
        window.open(tutorialUrl, '_blank');
    }, 500);
}

// ===== Add Animation Keyframes Dynamically =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Scroll Animation for Sections =====
const sections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// ===== Active Nav Link on Scroll =====
window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== Card Hover Effects =====
const cards = document.querySelectorAll('.about-card, .tutorial-card, .contact-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== Copy Code to Clipboard =====
document.querySelectorAll('.command-item code').forEach(code => {
    code.style.cursor = 'pointer';
    code.title = 'Click to copy';
    
    code.addEventListener('click', function() {
        const text = this.textContent.replace(/</g, '<').replace(/>/g, '>');
        
        navigator.clipboard.writeText(text).then(() => {
            // Show copied feedback
            const originalText = this.textContent;
            this.textContent = '✓ Copied!';
            this.style.color = '#27ae60';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    });
});

// ===== Easter Egg: Konami Code =====
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiPattern.join('')) {
        document.body.style.animation = 'pulse 0.5s ease 3';
        alert('🐳 Docker Master Mode Activated! You\'ve found the secret!');
        
        // Add rainbow effect
        document.body.style.background = 'linear-gradient(45deg, red, orange, yellow, green, blue, indigo, violet)';
        document.body.style.backgroundSize = '400% 400%';
        document.body.style.animation = 'gradientShift 3s ease infinite';
        
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes gradientShift {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
        `;
        document.head.appendChild(rainbowStyle);
        
        setTimeout(() => {
            document.body.style.animation = '';
            document.body.style.background = '';
        }, 5000);
    }
});

// ===== Console Welcome Message =====
console.log('%c🐳 Welcome to Docker Tutorial!', 'color: #2496ed; font-size: 20px; font-weight: bold;');
console.log('%cCheck out our tutorials and become a Docker expert!', 'color: #0db7ed; font-size: 14px;');
console.log('%cTip: Try the Konami Code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'color: #27ae60; font-size: 12px;');

// ===== Page Load Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Performance: Lazy Load Images (if any added later) =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('✅ Docker Tutorial website loaded successfully!');
