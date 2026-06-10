// contact.js - Form handling for contact page
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('messageForm');
    
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
          showAlert('Please fill in all required fields', 'error');
          return;
        }
        
        // Validate email format
        if (!isValidEmail(email)) {
          showAlert('Please enter a valid email address', 'error');
          return;
        }
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', { name, email, subject, message });
        
        // Show success message
        showAlert('Your message has been sent successfully! We will get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
      });
    }
    
    // Helper function to validate email
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    // Helper function to show alerts
    function showAlert(message, type) {
      // Remove any existing alerts
      const existingAlert = document.querySelector('.form-alert');
      if (existingAlert) {
        existingAlert.remove();
      }
      
      // Create alert element
      const alert = document.createElement('div');
      alert.className = `form-alert ${type}`;
      alert.textContent = message;
      
      // Style based on type
      alert.style.padding = '1rem';
      alert.style.margin = '1rem 0';
      alert.style.borderRadius = '0.5rem';
      alert.style.color = 'white';
      alert.style.backgroundColor = type === 'success' ? 'var(--success)' : 'var(--error)';
      
      // Insert before form
      contactForm.insertBefore(alert, contactForm.firstChild);
      
      // Remove after 5 seconds
      setTimeout(() => {
        alert.remove();
      }, 5000);
    }
  });