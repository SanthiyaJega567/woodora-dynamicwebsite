// services section 
// experience section 
// Counter animation
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  let triggered = false;

  const runCounter = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const updateCount = () => {
        const current = +counter.innerText;
        const increment = target / 100; // speed control
        if (current < target) {
          counter.innerText = Math.ceil(current + increment);
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = target; // finish clean
        }
      };
      updateCount();
    });
  };

  // Trigger only when section is visible
  window.addEventListener("scroll", () => {
    const section = document.getElementById("experience");
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;

    if (sectionTop < triggerPoint && !triggered) {
      runCounter();
      triggered = true;
    }
  });
});