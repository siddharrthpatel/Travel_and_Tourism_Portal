// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSmoothScrolling();
    initAnimations();
    initFormHandling();
    initFloatingElements();
    initScrollEffects();
    initPackageCards();
    initDestinationCards();

    initLoadingAnimations();
});

// Mobile Navigation
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .destination-card, .package-card, .stat');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Floating Elements Animation
function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach(element => {
        const speed = element.getAttribute('data-speed') || 1;
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5 * speed;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Scroll Effects
function initScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            const rate = scrolled * -0.5;
            heroContent.style.transform = `translateY(${rate}px)`;
        }
    });

    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
}

// Form Handling
function initFormHandling() {
    initBookingForm();
}

// Booking Form Functionality
function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    const packageSelect = document.getElementById('package');
    const travelersSelect = document.getElementById('travelers');
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const bookingSummary = document.getElementById('bookingSummary');

    if (bookingForm) {
        // Package prices mapping
        const packagePrices = {
            'golden-triangle': 25000,
            'kerala-backwaters': 35000,
            'spiritual-journey': 20000,
            'goa-beach': 28000,
            'rajasthan-heritage': 32000
        };

        const packageNames = {
            'golden-triangle': 'Golden Triangle',
            'kerala-backwaters': 'Kerala Backwaters',
            'spiritual-journey': 'Spiritual Journey',
            'goa-beach': 'Goa Beach Holiday',
            'rajasthan-heritage': 'Rajasthan Heritage'
        };

        // Update booking summary when form changes
        function updateBookingSummary() {
            const selectedPackage = packageSelect.value;
            const travelers = travelersSelect.value;
            const startDate = startDateInput.value;
            const endDate = endDateInput.value;

            if (selectedPackage && travelers && startDate && endDate) {
                const basePrice = packagePrices[selectedPackage];
                const totalAmount = basePrice * parseInt(travelers);
                const start = new Date(startDate);
                const end = new Date(endDate);
                const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

                document.getElementById('summaryPackage').textContent = packageNames[selectedPackage];
                document.getElementById('summaryDuration').textContent = `${duration} Days`;
                document.getElementById('summaryTravelers').textContent = `${travelers} ${parseInt(travelers) === 1 ? 'Person' : 'People'}`;
                document.getElementById('summaryAmount').textContent = `₹${totalAmount.toLocaleString()}`;

                bookingSummary.style.display = 'block';
            } else {
                bookingSummary.style.display = 'none';
            }
        }

        // Add event listeners for form changes
        packageSelect.addEventListener('change', updateBookingSummary);
        travelersSelect.addEventListener('change', updateBookingSummary);
        startDateInput.addEventListener('change', updateBookingSummary);
        endDateInput.addEventListener('change', updateBookingSummary);

        // Set minimum date for start date
        const today = new Date().toISOString().split('T')[0];
        startDateInput.min = today;

        // Update end date minimum when start date changes
        startDateInput.addEventListener('change', function() {
            endDateInput.min = this.value;
            if (endDateInput.value && endDateInput.value < this.value) {
                endDateInput.value = this.value;
            }
            updateBookingSummary();
        });

        // Form submission
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (validateBookingForm(data)) {
                // Show success message
                showNotification('Thank you! Your booking request has been submitted successfully. We will contact you within 24 hours.', 'success');
                
                // Reset form
                this.reset();
                bookingSummary.style.display = 'none';
                
                // Add booking to admin panel (in a real app, this would go to backend)
                addBookingToAdmin(data);
            } else {
                showNotification('Please fill in all required fields correctly.', 'error');
            }
        });
    }
}

// Booking Form Validation
function validateBookingForm(data) {
    const requiredFields = ['package', 'travelers', 'startDate', 'endDate', 'fullName', 'email', 'phone', 'nationality', 'terms'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            return false;
        }
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return false;
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
        return false;
    }
    
    // Date validation
    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (startDate < today || endDate <= startDate) {
        return false;
    }
    
    return true;
}

// Add booking to admin panel (simulation)
function addBookingToAdmin(data) {
    // In a real application, this would send data to the backend
    // For now, we'll just log it to console
    console.log('New booking submitted:', data);
    
    // You could also store in localStorage for demo purposes
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
        id: Date.now(),
        bookingNumber: `BK${String(bookings.length + 1).padStart(3, '0')}`,
        customer: data.fullName,
        package: data.package,
        startDate: data.startDate,
        endDate: data.endDate,
        amount: calculateAmount(data.package, data.travelers),
        status: 'pending',
        email: data.email,
        phone: data.phone,
        travelers: data.travelers,
        nationality: data.nationality,
        accommodation: data.accommodation,
        transportation: data.transportation,
        specialRequests: data.specialRequests,
        submittedAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Calculate booking amount
function calculateAmount(package, travelers) {
    const packagePrices = {
        'golden-triangle': 25000,
        'kerala-backwaters': 35000,
        'spiritual-journey': 20000,
        'goa-beach': 28000,
        'rajasthan-heritage': 32000
    };
    
    return packagePrices[package] * parseInt(travelers);
}

// Scroll to booking section
function scrollToBooking() {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        const offsetTop = bookingSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Scroll to any section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Package Cards Interaction
function initPackageCards() {
    const packageCards = document.querySelectorAll('.package-card');
    
    packageCards.forEach(card => {
        const bookButton = card.querySelector('.btn-primary');
        
        if (bookButton) {
            bookButton.addEventListener('click', function(e) {
                e.preventDefault();
                const packageName = card.querySelector('h3').textContent;
                const packagePrice = card.querySelector('.price').textContent;
                
                showBookingModal(packageName, packagePrice);
            });
        }
    });
}

// Booking Modal
function showBookingModal(packageName, packagePrice) {
    // Remove existing modal
    const existingModal = document.querySelector('.booking-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'booking-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Book ${packageName}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Package Price: <strong>${packagePrice}</strong></p>
                    <form class="booking-form">
                        <div class="form-group">
                            <input type="text" placeholder="Full Name" required>
                        </div>
                        <div class="form-group">
                            <input type="email" placeholder="Email" required>
                        </div>
                        <div class="form-group">
                            <input type="tel" placeholder="Phone Number" required>
                        </div>
                        <div class="form-group">
                            <input type="date" placeholder="Preferred Date" required>
                        </div>
                        <div class="form-group">
                            <select required>
                                <option value="">Number of Travelers</option>
                                <option value="1">1 Person</option>
                                <option value="2">2 People</option>
                                <option value="3">3 People</option>
                                <option value="4">4 People</option>
                                <option value="5+">5+ People</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <textarea placeholder="Special Requirements" rows="3"></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Confirm Booking</button>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const overlay = modal.querySelector('.modal-overlay');
    overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;
    
    const content = modal.querySelector('.modal-content');
    content.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        transform: scale(0.7);
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        content.style.transform = 'scale(1)';
        content.style.opacity = '1';
    }, 100);
    
    // Close functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        content.style.transform = 'scale(0.7)';
        content.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);
    });
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            content.style.transform = 'scale(0.7)';
            content.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        }
    });
    
    // Form submission
    const bookingForm = modal.querySelector('.booking-form');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Booking request submitted successfully! We will contact you soon.', 'success');
        modal.remove();
    });
}

// Destination Cards Interaction
function initDestinationCards() {
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.btn-outline');
        
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const destinationName = card.querySelector('h3').textContent;
                const destinationLocation = card.querySelector('p').textContent;
                
                showDestinationModal(destinationName, destinationLocation);
            });
        }
    });
}

// Destination Modal
function showDestinationModal(destinationName, destinationLocation) {
    const modal = document.createElement('div');
    modal.className = 'destination-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${destinationName}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p><strong>Location:</strong> ${destinationLocation}</p>
                    <p>Discover the beauty and culture of ${destinationName}. This destination offers a unique blend of history, culture, and natural beauty that will leave you mesmerized.</p>
                    <div class="destination-highlights">
                        <h4>Highlights:</h4>
                        <ul>
                            <li>Rich cultural heritage</li>
                            <li>Breathtaking architecture</li>
                            <li>Local cuisine experience</li>
                            <li>Guided tours available</li>
                            <li>Photography opportunities</li>
                        </ul>
                    </div>
                    <button class="btn btn-primary">Book This Destination</button>
                </div>
            </div>
        </div>
    `;
    
    // Apply same modal styles as booking modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const overlay = modal.querySelector('.modal-overlay');
    overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;
    
    const content = modal.querySelector('.modal-content');
    content.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        transform: scale(0.7);
        opacity: 0;
        transition: all 0.3s ease;
        padding: 2rem;
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        content.style.transform = 'scale(1)';
        content.style.opacity = '1';
    }, 100);
    
    // Close functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        content.style.transform = 'scale(0.7)';
        content.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            content.style.transform = 'scale(0.7)';
            content.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        }
    });
}

// Loading Animations
function initLoadingAnimations() {
    // Add loading class to elements
    const loadingElements = document.querySelectorAll('.feature-card, .destination-card, .package-card');
    
    loadingElements.forEach((el, index) => {
        el.classList.add('loading');
        
        setTimeout(() => {
            el.classList.add('loaded');
        }, index * 100);
    });
}

// Counter Animation for Stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + '+';
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// Initialize counter animation when stats section is visible
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #eee;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
        transition: color 0.3s ease;
    }
    
    .modal-close:hover {
        color: #333;
    }
    
    .destination-highlights {
        margin: 1.5rem 0;
    }
    
    .destination-highlights ul {
        list-style: none;
        padding: 0;
    }
    
    .destination-highlights li {
        padding: 0.5rem 0;
        position: relative;
        padding-left: 1.5rem;
    }
    
    .destination-highlights li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #28a745;
        font-weight: bold;
    }
`;

document.head.appendChild(style);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.booking-modal, .destination-modal');
        modals.forEach(modal => {
            const content = modal.querySelector('.modal-content');
            content.style.transform = 'scale(0.7)';
            content.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        });
    }
});

// Performance optimization - Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}
