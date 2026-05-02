/**
 * Scroll Reveal Animations using Intersection Observer
 */
const initScrollReveal = () => {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade');
  
  if (!revealElements.length) return;

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optional: unobserve after reveal
        // observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => revealObserver.observe(el));
};

/**
 * Parallax effect for blobs and hero image
 */
const initParallax = () => {
  const heroSection = document.querySelector('.hero-section');
  const blobs = document.querySelectorAll('.bg-blobs .blob');
  
  if (!heroSection || !blobs.length || window.innerWidth < 768) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Only animate if hero is visible to save performance
    if (scrollY <= window.innerHeight) {
      blobs.forEach((blob, index) => {
        const speed = (index + 1) * 0.1;
        blob.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }
  });
};

export { initScrollReveal, initParallax };
