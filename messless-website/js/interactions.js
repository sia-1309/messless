/**
 * Interactions: Navbar, Mobile Menu, Hover Effects
 */

const initInteractions = () => {
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  // Navbar scroll effect
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Mobile Menu Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('nav-active');
      const icon = menuToggle.querySelector('i');
      if(icon) {
        if(navLinks.classList.contains('nav-active')){
          icon.textContent = '✕';
        } else {
          icon.textContent = '☰';
        }
      }
    });
    
    // Close menu when link is clicked
    const links = navLinks.querySelectorAll('.nav-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        const icon = menuToggle.querySelector('i');
        if(icon) icon.textContent = '☰';
      });
    });
  }
};

export { initInteractions };
