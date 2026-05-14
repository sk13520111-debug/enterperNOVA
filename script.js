// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Form message display helper
function showFormMessage(formId, message, type = 'success') {
    const messageEl = document.getElementById('formMessage');
    if (messageEl) {
        messageEl.textContent = message;
        messageEl.className = `form-message ${type}`;
        messageEl.style.display = 'block';
        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 5000);
    }
}

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', hamburger.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });

    // Handle keyboard navigation for hamburger
    hamburger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            hamburger.click();
        }
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    });
});

// Contact Form Submission with proper validation
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form values
        const fullname = contactForm.querySelector('input[name="fullname"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const company = contactForm.querySelector('input[name="company"]').value.trim();
        const message = contactForm.querySelector('textarea[name="message"]').value.trim();

        // Validation
        if (!fullname || fullname.length < 2) {
            showFormMessage(contactForm, 'Please enter a valid name', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage(contactForm, 'Please enter a valid email address', 'error');
            return;
        }

        if (!company || company.length < 2) {
            showFormMessage(contactForm, 'Please enter a valid company name', 'error');
            return;
        }

        if (!message || message.length < 10) {
            showFormMessage(contactForm, 'Please enter at least 10 characters in your message', 'error');
            return;
        }

        // Disable button and show loading state
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }

        try {
            // Prepare form data
            const formData = {
                fullname,
                email,
                company,
                message,
                timestamp: new Date().toISOString()
            };

            // Log form submission (In production, send to backend)
            console.log('Form submitted:', formData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Success message
            showFormMessage(contactForm, 'Thank you! We will contact you soon.', 'success');
            contactForm.reset();
        } catch (error) {
            showFormMessage(contactForm, 'Error sending message. Please try again.', 'error');
            console.error('Form submission error:', error);
        } finally {
            // Re-enable button
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            }
        }
    });
}

// Smooth Scroll for Navigation Links and data-scroll-to buttons
document.querySelectorAll('a[href^="#"], button[data-scroll-to]').forEach(element => {
    element.addEventListener('click', function (e) {
        const href = this.getAttribute('href') || this.getAttribute('data-scroll-to');
        const target = document.querySelector(href);
        
        if (target && href !== '#') {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Navigation Link Highlight
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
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

// Dynamic Navbar Shadow on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (window.pageYOffset > 100) {
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// Intersection Observer for Scroll Animations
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

// Observe service cards, testimonials, and other elements
const elementsToObserve = document.querySelectorAll('.service-card, .testimonial-card, .team-card, .pricing-card, .feature-item');
elementsToObserve.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input[name="newsletter_email"]');
        
        if (!input) return;

        const email = input.value.trim();

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }

        const submitBtn = newsletterForm.querySelector('button');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Subscribing...';
        }

        try {
            // Log newsletter subscription (In production, send to backend)
            console.log('Newsletter subscription:', { email, timestamp: new Date().toISOString() });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));

            alert('Thank you for subscribing to our newsletter!');
            input.value = '';
        } catch (error) {
            alert('Error subscribing. Please try again.');
            console.error('Newsletter subscription error:', error);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Subscribe';
            }
        }
    });
}

// Counter Animation for Features
function animateCounters() {
    const featureNumbers = document.querySelectorAll('.feature-number');
    featureNumbers.forEach(number => {
        const textContent = number.textContent.trim();
        const target = parseInt(textContent) || 0;

        if (isNaN(target) || target === 0) return;

        const increment = target / 20;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                number.textContent = Math.ceil(current).toString().padStart(2, '0');
                setTimeout(updateCounter, 50);
            } else {
                number.textContent = target.toString().padStart(2, '0');
            }
        };

        observer.observe(number);
    });
}

// Initialize counter animation after page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateCounters);
} else {
    animateCounters();
}
