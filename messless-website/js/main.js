import { initScrollReveal, initParallax } from './animations.js';
import { initInteractions } from './interactions.js';
import { initCounters } from './counters.js';
import { initForm } from './form.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  initInteractions();
  initScrollReveal();
  initCounters();
  initForm();
  
  // Parallax is initialized separately to ensure layout is ready
  setTimeout(initParallax, 100);
});
