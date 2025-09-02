// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    initializeCookieConsent();
    initializeNavigation();
    initializeTestimonialSlider();
    initializeNewsletterForm();
    initializeContactForm();
    initializeScrollAnimations();
    checkAutoLogin();
    initializeAuth();
    initializeOrderForm();
    initializeDashboard();
    initializeChatbot();
    initializeClickHandlers();
    console.log('All initialization complete');
});

// Initialize all click handlers
function initializeClickHandlers() {
    console.log('Initializing click handlers...');
    
    // Service card click handlers
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            console.log('Service card clicked');
            // Allow order button clicks to work
            if (e.target.classList.contains('order-btn') || e.target.closest('.order-btn')) {
                return;
            }
            // Handle modal opening for service details
            const modalId = this.getAttribute('onclick')?.match(/openModal\('([^']+)'\)/)?.[1];
            if (modalId) {
                openModal(modalId);
            }
        });
    });
    
    // Order button click handlers
    const orderButtons = document.querySelectorAll('.order-btn');
    orderButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Order button clicked');
            
            const service = this.getAttribute('data-service');
            if (service) {
                handleOrder(service, e);
            }
        });
    });
    
    // Portfolio item click handlers
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('click', function(e) {
            console.log('Portfolio item clicked');
            const modalId = this.getAttribute('onclick')?.match(/openModal\('([^']+)'\)/)?.[1];
            if (modalId) {
                openModal(modalId);
            }
        });
    });
    
    // Login button handler - remove existing onclick first
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.removeAttribute('onclick');
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Login button clicked');
            if (isLoggedIn) {
                openModal('trackingModal');
                loadDashboard();
            } else {
                openModal('loginModal');
            }
        });
    }
    
    // CTA button handler - remove existing onclick first
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.removeAttribute('onclick');
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('CTA button clicked');
            scrollToSection('services');
        });
    }
    
    // Logo click handler - remove existing onclick first
    const logoLink = document.querySelector('.nav-logo a');
    if (logoLink) {
        logoLink.removeAttribute('onclick');
        logoLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Logo clicked');
            scrollToSection('home');
        });
    }
    
    // Modal close button handlers
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
                console.log('Modal closed via close button');
            }
        });
    });
    
    // Testimonial navigation handlers
    const prevBtn = document.querySelector('.testimonial-arrow.prev');
    const nextBtn = document.querySelector('.testimonial-arrow.next');
    const navDots = document.querySelectorAll('.nav-dot');
    
    if (prevBtn) {
        prevBtn.removeAttribute('onclick');
        prevBtn.addEventListener('click', previousTestimonial);
    }
    
    if (nextBtn) {
        nextBtn.removeAttribute('onclick');
        nextBtn.addEventListener('click', nextTestimonial);
    }
    
    navDots.forEach((dot, index) => {
        dot.removeAttribute('onclick');
        dot.addEventListener('click', () => showTestimonial(index));
    });
    
    // Success popup close handler
    const successCloseBtn = document.querySelector('.success-content button');
    if (successCloseBtn) {
        successCloseBtn.removeAttribute('onclick');
        successCloseBtn.addEventListener('click', closeSuccessPopup);
    }
    
    // Dashboard tab handlers
    const dashTabs = document.querySelectorAll('.dash-tab');
    dashTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const onclickAttr = this.getAttribute('onclick');
            if (onclickAttr) {
                const tabMatch = onclickAttr.match(/switchDashTab\('([^']+)'\)/);
                if (tabMatch) {
                    switchDashTab(tabMatch[1]);
                }
            }
        });
    });
    
    // Auth tab handlers
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const onclickAttr = this.getAttribute('onclick');
            if (onclickAttr) {
                const tabMatch = onclickAttr.match(/switchAuthTab\('([^']+)'\)/);
                if (tabMatch) {
                    switchAuthTab(tabMatch[1]);
                }
            }
        });
    });
    
    // Logout button handler
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.removeAttribute('onclick');
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
    
    console.log('All click handlers initialized successfully');
}

// Cookie Consent Management
function initializeCookieConsent() {
    const cookieConsent = document.getElementById('cookieConsent');
    const acceptButton = document.getElementById('acceptCookies');
    
    // Check if cookies were already accepted
    if (!localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => {
            cookieConsent.classList.add('show');
        }, 1000);
    }
    
    // Handle accept button
    if (acceptButton) {
        acceptButton.addEventListener('click', function() {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieConsent.classList.remove('show');
        });
    }
}

// Navigation Management
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Navigation link active state
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            // Close mobile menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(44, 62, 80, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(44, 62, 80, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Smooth Scrolling
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Modal Management
function openModal(modalId) {
    console.log('Opening modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('Modal opened successfully:', modalId);
    } else {
        console.error('Modal not found:', modalId);
    }
}

function closeModal(modalId) {
    console.log('Closing modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('Modal closed successfully:', modalId);
    } else {
        console.error('Modal not found:', modalId);
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Testimonial Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
const testimonialDots = document.querySelectorAll('.nav-dot');

function initializeTestimonialSlider() {
    if (testimonials.length > 0) {
        // Auto-rotate testimonials
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    }
}

function showTestimonial(index) {
    // Hide all testimonials
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Remove active class from all dots
    testimonialDots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show selected testimonial
    if (testimonials[index]) {
        testimonials[index].classList.add('active');
        testimonialDots[index].classList.add('active');
    }
    
    currentTestimonial = index;
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function previousTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Newsletter Form
function initializeNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('newsletterEmail').value;
            
            // Check if already submitted
            if (localStorage.getItem('newsletterSubmitted')) {
                showSuccessPopup('You have already subscribed to our newsletter!');
                return;
            }
            
            // Validate email
            if (validateEmail(email)) {
                // Save submission state
                localStorage.setItem('newsletterSubmitted', 'true');
                localStorage.setItem('newsletterEmail', email);
                
                // Reset form
                newsletterForm.reset();
                
                // Show success message
                showSuccessPopup('Thank you for subscribing to our newsletter!');
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Check if already submitted
            if (localStorage.getItem('contactFormSubmitted')) {
                showSuccessPopup('You have already submitted a contact form. We will get back to you soon!');
                return;
            }
            
            // Validate form
            if (name && validateEmail(email) && message) {
                // Save submission state
                localStorage.setItem('contactFormSubmitted', 'true');
                localStorage.setItem('contactFormData', JSON.stringify({
                    name: name,
                    email: email,
                    message: message,
                    timestamp: new Date().toISOString()
                }));
                
                // Disable form
                const submitBtn = contactForm.querySelector('.submit-btn');
                submitBtn.disabled = true;
                submitBtn.textContent = 'Message Sent!';
                
                // Reset form
                contactForm.reset();
                
                // Show success message
                showSuccessPopup('Thank you for your message! We will get back to you soon.');
            } else {
                alert('Please fill in all fields with valid information.');
            }
        });
        
        // Check if form was already submitted
        if (localStorage.getItem('contactFormSubmitted')) {
            const submitBtn = contactForm.querySelector('.submit-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Message Already Sent';
            }
        }
    }
}

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Success Popup
function showSuccessPopup(message) {
    const popup = document.getElementById('successPopup');
    const messageElement = document.getElementById('successMessage');
    
    if (popup && messageElement) {
        messageElement.textContent = message;
        popup.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeSuccessPopup() {
    const popup = document.getElementById('successPopup');
    if (popup) {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
    // Observe portfolio items
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
}

// Utility Functions
function clearLocalStorage() {
    // Function to clear all stored data (for testing purposes)
    localStorage.removeItem('cookiesAccepted');
    localStorage.removeItem('newsletterSubmitted');
    localStorage.removeItem('newsletterEmail');
    localStorage.removeItem('contactFormSubmitted');
    localStorage.removeItem('contactFormData');
    location.reload();
}

// Add some interactive effects
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        card.style.transform = `translate(${x * 0.01}px, ${y * 0.01}px)`;
    });
});

// Keyboard navigation for modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals
        document.querySelectorAll('.modal').forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Close success popup
        const successPopup = document.getElementById('successPopup');
        if (successPopup && successPopup.style.display === 'block') {
            closeSuccessPopup();
        }
    }
});

// Performance optimization - lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Authentication Management
let isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
let currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

// Auto-login check on page load
function checkAutoLogin() {
    if (isLoggedIn && currentUser.email) {
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.onclick = () => {
                openModal('trackingModal');
                loadDashboard();
            };
        }
    }
}

function switchAuthTab(tab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(t => t.classList.remove('active'));
    forms.forEach(f => f.classList.remove('active'));
    
    document.querySelector(`[onclick="switchAuthTab('${tab}')"]`).classList.add('active');
    document.getElementById(tab + 'Form').classList.add('active');
}

function initializeAuth() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.querySelector('.login-btn');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            // Simple validation (in real app, this would be server-side)
            if (email && password) {
                isLoggedIn = true;
                currentUser = { email: email, name: email.split('@')[0] };
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                closeModal('loginModal');
                if (loginBtn) {
                    loginBtn.textContent = 'Dashboard';
                    loginBtn.onclick = () => {
                        openModal('trackingModal');
                        loadDashboard();
                    };
                }
                showSuccessPopup('Welcome back! You are now logged in.');
            }
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            if (name && email && password) {
                isLoggedIn = true;
                currentUser = { email: email, name: name };
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                closeModal('loginModal');
                if (loginBtn) {
                    loginBtn.textContent = 'Dashboard';
                    loginBtn.onclick = () => {
                        openModal('trackingModal');
                        loadDashboard();
                    };
                }
                showSuccessPopup('Account created successfully! Welcome to Rokies Agency.');
            }
        });
    }
}

// Order Management
function handleOrder(service, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    console.log('handleOrder called with service:', service);
    
    if (!isLoggedIn) {
        showSuccessPopup('Please login first to place an order.');
        setTimeout(() => {
            closeSuccessPopup();
            openModal('loginModal');
        }, 2000);
        return;
    }
    
    // Format service name properly
    const serviceName = service.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    const orderServiceInput = document.getElementById('orderService');
    if (orderServiceInput) {
        orderServiceInput.value = serviceName;
    }
    openModal('orderModal');
}

function initializeOrderForm() {
    const orderForm = document.getElementById('orderForm');
    
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const orderData = {
                service: document.getElementById('orderService').value,
                title: this.querySelector('input[type="text"]').value,
                budget: this.querySelector('select').value,
                description: this.querySelector('textarea').value,
                timeline: this.querySelectorAll('select')[1].value,
                user: currentUser.email,
                date: new Date().toISOString(),
                status: 'received',
                id: 'ORD-' + Date.now()
            };
            
            // Save order to localStorage
            let orders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            orders.push(orderData);
            localStorage.setItem('userOrders', JSON.stringify(orders));
            
            closeModal('orderModal');
            showSuccessPopup('Order submitted successfully! You can track your order from the dashboard.');
            
            // Reset form
            this.reset();
        });
    }
}

// Dashboard Management
function switchDashTab(tab) {
    const tabs = document.querySelectorAll('.dash-tab');
    const contents = document.querySelectorAll('.dash-content');
    
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    
    document.querySelector(`[onclick="switchDashTab('${tab}')"]`).classList.add('active');
    document.getElementById(tab + 'Tab').classList.add('active');
}

function loadDashboard() {
    // Update user name
    document.getElementById('userName').textContent = `Welcome, ${currentUser.name || 'User'}!`;
    
    // Load orders
    const orders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    document.getElementById('totalOrders').textContent = orders.length;
    document.getElementById('activeOrders').textContent = orders.filter(o => o.status !== 'completed').length;
    document.getElementById('completedOrders').textContent = orders.filter(o => o.status === 'completed').length;
    
    // Display orders
    const ordersList = document.getElementById('ordersList');
    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="no-orders">No orders found. Place your first order!</p>';
    } else {
        ordersList.innerHTML = orders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <h4>${order.title}</h4>
                    <span class="order-status status-${order.status}">${order.status.toUpperCase()}</span>
                </div>
                <p><strong>Service:</strong> ${order.service}</p>
                <p><strong>Budget:</strong> $${order.budget}</p>
                <p><strong>Timeline:</strong> ${order.timeline}</p>
                <p><strong>Order ID:</strong> ${order.id}</p>
                <p><strong>Date:</strong> ${new Date(order.date).toLocaleDateString()}</p>
            </div>
        `).join('');
    }
    
    // Load profile
    document.getElementById('profileName').value = currentUser.name || '';
    document.getElementById('profileEmail').value = currentUser.email || '';
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileCompany').value = currentUser.company || '';
}

function logout() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('currentUser');
    isLoggedIn = false;
    currentUser = {};
    
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.textContent = 'Login';
    loginBtn.onclick = () => openModal('loginModal');
    
    closeModal('trackingModal');
    showSuccessPopup('You have been logged out successfully.');
}

function initializeDashboard() {
    const profileForm = document.getElementById('profileForm');
    const supportForm = document.getElementById('supportForm');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            currentUser.name = document.getElementById('profileName').value;
            currentUser.phone = document.getElementById('profilePhone').value;
            currentUser.company = document.getElementById('profileCompany').value;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showSuccessPopup('Profile updated successfully!');
        });
    }
    
    if (supportForm) {
        supportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showSuccessPopup('Support request sent! We will get back to you soon.');
            this.reset();
        });
    }
}



// AI Chatbot Functionality
let chatbotOpen = false;
let isTyping = false;

const chatResponses = {
    pricing: {
        message: "Here are our service pricing ranges:",
        details: [
            "🎨 Web Design: Starting at $2,999",
            "🎯 Branding: Starting at $1,999", 
            "📈 Digital Marketing: $1,499/month",
            "💻 Development: Starting at $4,999",
            "🔍 SEO: $899/month",
            "💡 Consulting: $199/hour"
        ],
        followUp: "Would you like a custom quote for your project?"
    },
    services: {
        message: "We offer comprehensive digital solutions:",
        details: [
            "🎨 Web Design & Development",
            "🎯 Brand Identity & Strategy",
            "📈 Digital Marketing Campaigns", 
            "🔍 SEO Optimization",
            "💡 Business Consulting",
            "🎭 UI/UX Design",
            "📝 Content Creation"
        ],
        followUp: "Which service interests you most?"
    },
    quote: {
        message: "I'd be happy to help you get a personalized quote! Please tell me:",
        details: [
            "📋 What type of project do you have?",
            "💰 What's your budget range?",
            "⏰ What's your timeline?",
            "🎯 What are your main goals?"
        ],
        followUp: "Or would you prefer to fill out our quick quote form?"
    }
};

const smartResponses = {
    greetings: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    pricing: ["price", "cost", "pricing", "how much", "budget", "expensive", "cheap", "affordable"],
    services: ["service", "what do you do", "offerings", "solutions", "help with"],
    contact: ["contact", "phone", "email", "reach", "talk", "speak"],
    quote: ["quote", "estimate", "proposal", "custom", "project"]
};

function initializeChatbot() {
    // Auto-open chatbot after 5 seconds
    setTimeout(() => {
        if (!chatbotOpen) {
            showChatbotNotification();
        }
    }, 5000);
}

function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbotOpen = !chatbotOpen;
    
    if (chatbotOpen) {
        chatbot.classList.add('open');
        document.getElementById('chatInput').focus();
    } else {
        chatbot.classList.remove('open');
    }
}

function showChatbotNotification() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.add('notification');
    
    setTimeout(() => {
        chatbot.classList.remove('notification');
    }, 3000);
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addUserMessage(message);
        input.value = '';
        processMessage(message);
    }
}

function sendQuickMessage(type) {
    addUserMessage(getQuickMessageText(type));
    processMessage(type);
}

function getQuickMessageText(type) {
    const texts = {
        pricing: "I'd like to know about your pricing",
        services: "What services do you offer?",
        quote: "I need a custom quote"
    };
    return texts[type] || type;
}

function addUserMessage(message) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
    `;
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function addBotMessage(message, details = [], followUp = '') {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    
    let detailsHtml = '';
    if (details.length > 0) {
        detailsHtml = '<ul>' + details.map(detail => `<li>${detail}</li>`).join('') + '</ul>';
    }
    
    let followUpHtml = '';
    if (followUp) {
        followUpHtml = `<p class="follow-up">${followUp}</p>`;
    }
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p>${message}</p>
            ${detailsHtml}
            ${followUpHtml}
        </div>
    `;
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    indicator.style.display = 'flex';
    isTyping = true;
    scrollToBottom();
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    indicator.style.display = 'none';
    isTyping = false;
}

function processMessage(message) {
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateResponse(message.toLowerCase());
        
        if (response.type === 'structured') {
            addBotMessage(response.message, response.details, response.followUp);
        } else {
            addBotMessage(response.message);
        }
        
        // Lead qualification
        if (response.leadQualification) {
            setTimeout(() => {
                addBotMessage("Would you like me to connect you with one of our specialists for a free consultation?", [], "Just click 'Yes' and I'll set that up for you!");
            }, 1500);
        }
    }, 1500 + Math.random() * 1000); // Random delay for realism
}

function generateResponse(message) {
    // Check for structured responses
    if (chatResponses[message]) {
        return {
            type: 'structured',
            message: chatResponses[message].message,
            details: chatResponses[message].details,
            followUp: chatResponses[message].followUp,
            leadQualification: message === 'quote'
        };
    }
    
    // Smart keyword matching
    for (const [category, keywords] of Object.entries(smartResponses)) {
        if (keywords.some(keyword => message.includes(keyword))) {
            if (category === 'greetings') {
                return {
                    type: 'simple',
                    message: "Hello! Welcome to Rokies Agency. I'm here to help you with any questions about our services. What can I assist you with today?"
                };
            }
            
            if (chatResponses[category]) {
                return {
                    type: 'structured',
                    message: chatResponses[category].message,
                    details: chatResponses[category].details,
                    followUp: chatResponses[category].followUp,
                    leadQualification: category === 'quote'
                };
            }
        }
    }
    
    // Default responses with lead qualification
    const defaultResponses = [
        "That's a great question! Let me help you with that. Could you tell me more about what you're looking for?",
        "I'd be happy to assist you! Can you provide more details about your project or needs?",
        "Interesting! To give you the best answer, could you share more about your specific requirements?"
    ];
    
    return {
        type: 'simple',
        message: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
        leadQualification: true
    };
}

function scrollToBottom() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}