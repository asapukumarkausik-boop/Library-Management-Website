document.addEventListener('DOMContentLoaded', function () {
    initTestimonialCarousel();
    setupNewsletterForm();
    initAnimations();
});

// Testimonial Carousel
function initTestimonialCarousel() {
    const testimonials = [
        {
            quote: "This digital library has transformed my reading habits. The collection is thoughtfully curated and the interface makes discovery effortless.",
            name: "Sarah Johnson",
            role: "Avid Reader",
            avatar: "https://randomuser.me/api/portraits/women/45.jpg"
        },
        {
            quote: "As a student, having access to both academic resources and leisure reading in one place has been invaluable.",
            name: "Michael Chen",
            role: "University Student",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            quote: "The recommendation system helped me discover new favorites I wouldn't have found otherwise.",
            name: "Emma Williams",
            role: "Book Club Organizer",
            avatar: "https://randomuser.me/api/portraits/women/68.jpg"
        }
    ];

    let currentTestimonial = 0;
    const testimonialElement = document.querySelector('.testimonial');

    function showTestimonial(index) {
        if (!testimonialElement) return;
        const testimonial = testimonials[index];
        testimonialElement.innerHTML = `
            <div class="quote">
                <i class="fas fa-quote-left"></i>
                <p>${testimonial.quote}</p>
            </div>
            <div class="user">
                <img src="${testimonial.avatar}" alt="${testimonial.name}">
                <div class="user-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
        `;
    }

    showTestimonial(currentTestimonial);
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// Newsletter Form Handling
function setupNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();

        if (isValidEmail(email)) {
            showMessage(newsletterForm, 'Thank you for subscribing!', 'success');
            emailInput.value = '';
        } else {
            showMessage(newsletterForm, 'Please enter a valid email address', 'error');
        }
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showMessage(form, message, type) {
    const existingMessage = form.querySelector('.success-message, .error-message');
    if (existingMessage) existingMessage.remove();

    const msgElement = document.createElement('p');
    msgElement.className = type === 'success' ? 'success-message' : 'error-message';
    msgElement.textContent = message;
    msgElement.style.color = type === 'success' ? 'var(--success)' : 'var(--error)';
    msgElement.style.marginTop = '1rem';

    form.appendChild(msgElement);
    setTimeout(() => msgElement.remove(), 3000);
}

// Animations
function initAnimations() {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.featured-section, .categories-section, .testimonial-section')
        .forEach(section => observer.observe(section));
}
