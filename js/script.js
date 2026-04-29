// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--bg-white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Demo Phone Controls
const demoSteps = document.querySelectorAll('.demo-step');
const demoDots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.demo-btn.prev');
const nextBtn = document.querySelector('.demo-btn.next');
let currentStep = 1;

function showStep(step) {
    demoSteps.forEach(s => {
        s.classList.remove('active');
        if (parseInt(s.dataset.step) === step) {
            s.classList.add('active');
        }
    });
    
    demoDots.forEach(d => {
        d.classList.remove('active');
        if (parseInt(d.dataset.step) === step) {
            d.classList.add('active');
        }
    });
    
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === demoSteps.length;
    
    currentStep = step;
}

prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
        showStep(currentStep - 1);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentStep < demoSteps.length) {
        showStep(currentStep + 1);
    }
});

demoDots.forEach(dot => {
    dot.addEventListener('click', () => {
        showStep(parseInt(dot.dataset.step));
    });
});

// Auto-advance demo
setInterval(() => {
    if (currentStep < demoSteps.length) {
        showStep(currentStep + 1);
    } else {
        showStep(1);
    }
}, 4000);

// Animated Counter
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.dataset.target === '85' || element.dataset.target === '92') {
            element.textContent = Math.floor(current) + '%';
        } else if (element.dataset.target === '50000') {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Animate counters when in view
            if (entry.target.classList.contains('impact-stat')) {
                const counter = entry.target.querySelector('.stat-number');
                if (counter && !counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    animateCounter(counter, parseInt(counter.dataset.target));
                }
            }
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.problem-card, .feature, .sdg-card, .partner-card, .impact-stat').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Form Validation and Submission
const contactForm = document.querySelector('.form');
const successMessage = document.querySelector('.success-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.email || !data.message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        if (!isValidEmail(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual endpoint)
        try {
            await simulateFormSubmission(data);
            
            // Show success message
            successMessage.classList.add('show');
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
            
        } catch (error) {
            alert('There was an error sending your message. Please try again.');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

async function simulateFormSubmission(data) {
    // Simulate API call delay
    return new Promise((resolve) => {
        setTimeout(resolve, 1500);
    });
}

// Map Marker Interactions
const mapMarkers = document.querySelectorAll('.map-marker');

mapMarkers.forEach(marker => {
    marker.addEventListener('click', () => {
        const district = marker.dataset.district;
        showDistrictInfo(district);
    });
});

function showDistrictInfo(district) {
    const districtInfo = {
        'Freetown': {
            users: '15,000+',
            healthWorkers: '45',
            facilities: '12'
        },
        'Bo': {
            users: '8,000+',
            healthWorkers: '28',
            facilities: '8'
        },
        'Kenema': {
            users: '6,000+',
            healthWorkers: '22',
            facilities: '6'
        },
        'Makeni': {
            users: '5,000+',
            healthWorkers: '18',
            facilities: '5'
        },
        'Koidu': {
            users: '2,000+',
            healthWorkers: '8',
            facilities: '3'
        }
    };
    
    const info = districtInfo[district];
    if (info) {
        console.log(`${district} District: ${info.users} users, ${info.healthWorkers} health workers, ${info.facilities} facilities`);
    }
}

// Add hover effects to cards
document.querySelectorAll('.problem-card, .feature, .sdg-card, .partner-logo').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Add smooth reveal animation for sections
const sections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease';
    sectionObserver.observe(section);
});

// Add interactive hover states to navigation
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.color = 'var(--primary-color)';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.color = 'var(--text-dark)';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-secondary {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Navigate demo with arrow keys
    if (e.key === 'ArrowLeft' && currentStep > 1) {
        showStep(currentStep - 1);
    } else if (e.key === 'ArrowRight' && currentStep < demoSteps.length) {
        showStep(currentStep + 1);
    }
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', () => {
        img.classList.add('loaded');
    });
});

// Performance optimization - Debounce scroll events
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

// Apply debounce to scroll events
const debouncedScroll = debounce(() => {
    // Scroll-related animations
}, 100);

window.addEventListener('scroll', debouncedScroll);

// Add accessibility features
document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = '2px solid var(--primary-color)';
        element.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', () => {
        element.style.outline = 'none';
    });
});

// Console welcome message
console.log('%c🤱 MamaConnect - Saving Mothers, One Connection at a Time', 'color: #e91e63; font-size: 20px; font-weight: bold;');
console.log('%c🇸🇱 A Digital Public Good for Sierra Leone', 'color: #2196f3; font-size: 14px;');
