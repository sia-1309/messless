/**
 * Animated Counters
 */

const initCounters = () => {
  const counters = document.querySelectorAll('.counter-value');
  if (!counters.length) return;

  const counterOptions = {
    threshold: 0.5,
  };

  const startCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const duration = 2500; // 2.5s
    const start = 0;
    const isDecimal = target % 1 !== 0;
    let startTime = null;

    const easeOutExpo = (t) => {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    };

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;
      const percent = Math.min(progress / duration, 1);
      
      const currentVal = start + (target - start) * easeOutExpo(percent);
      
      el.textContent = isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal).toLocaleString();

      if (progress < duration) {
        window.requestAnimationFrame(animate);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
      }
    };

    window.requestAnimationFrame(animate);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, counterOptions);

  counters.forEach(counter => counterObserver.observe(counter));
};

export { initCounters };
