 document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearErrors();
            
            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let hasErrors = false;
            
            // Validate form
            if (!name) {
                showError('name', 'nameError', 'Please enter your name');
                hasErrors = true;
            }
            
            if (!email) {
                showError('email', 'emailError', 'Please enter your email');
                hasErrors = true;
            } else if (!isValidEmail(email)) {
                showError('email', 'emailError', 'Please enter a valid email address');
                hasErrors = true;
            }
            
            if (!message) {
                showError('message', 'messageError', 'Please enter your message');
                hasErrors = true;
            }
            
            if (!hasErrors) {
                // Simulate form submission
                const submitBtn = document.querySelector('.submit-btn');
                const btnText = document.getElementById('btnText');
                const successMessage = document.getElementById('successMessage');
                
                // Show loading state
                btnText.textContent = 'Sending...';
                submitBtn.style.opacity = '0.7';
                submitBtn.disabled = true;
                
                // Simulate API call delay
                setTimeout(() => {
                    // Reset form
                    this.reset();
                    
                    // Show success message
                    successMessage.style.display = 'block';
                    
                    // Reset button
                    btnText.textContent = 'Send Message';
                    submitBtn.style.opacity = '1';
                    submitBtn.disabled = false;
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
        
        function showError(inputId, errorId, message) {
            const input = document.getElementById(inputId);
            const error = document.getElementById(errorId);
            input.classList.add('error');
            error.textContent = message;
            error.style.display = 'block';
        }
        
        function clearErrors() {
            const inputs = document.querySelectorAll('input, textarea');
            const errors = document.querySelectorAll('.error-message');
            
            inputs.forEach(input => input.classList.remove('error'));
            errors.forEach(error => error.style.display = 'none');
        }
        
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        // Add input event listeners to clear errors on typing
        document.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    this.classList.remove('error');
                    const errorId = this.id + 'Error';
                    const errorElement = document.getElementById(errorId);
                    if (errorElement) {
                        errorElement.style.display = 'none';
                    }
                }
            });
        });
        
        // Add floating animation to social icons
        document.querySelectorAll('.social-icon').forEach((icon, index) => {
            icon.style.animationDelay = `${index * 0.2}s`;
            icon.style.animation = 'float 3s ease-in-out infinite';
        });
        
        // Add CSS for floating animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
            }
        `;
        document.head.appendChild(style);
    