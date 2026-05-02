/**
 * Form Validation and Submission
 */

const initForm = () => {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  const formContainer = document.querySelector('.form-container');
  const successMessage = document.querySelector('.success-message');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation
    let isValid = true;
    const requiredInputs = form.querySelectorAll('[required]');
    
    requiredInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--hot-pink)';
      } else {
        input.style.borderColor = 'var(--border)';
      }
    });

    if (isValid) {
      // Simulate API call
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        if(successMessage) {
          successMessage.style.display = 'block';
          successMessage.classList.add('reveal-up', 'active');
        }
      }, 1500);
    }
  });
  
  // Clear error on input
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      input.style.borderColor = 'var(--border)';
    });
  });
};

export { initForm };
