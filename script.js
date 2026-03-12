document.addEventListener("DOMContentLoaded", () => {

  // ==========================
  // Page fade-in
  // ==========================
  document.body.classList.add("loaded");

  // ==========================
  // Surprise Popup + Confetti
  // ==========================
  if (document.title.includes("HAPPY 20 YEARS SHIYO")) {
    const popup = document.getElementById("surprise-popup");
    const closeBtn = document.getElementById("close-popup");

    // Show popup after 1 second
    setTimeout(() => {
      popup.style.display = "flex";
      launchConfetti();
    }, 1000);

    // Close popup
    closeBtn.addEventListener("click", () => {
      popup.style.display = "none";
    });

    // Confetti function
    function launchConfetti() {
      const duration = 3 * 1000; // 3 seconds
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
      }

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 5 * (timeLeft / duration);
        // eslint-disable-next-line no-undef
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0, 1), y: Math.random() - 0.2 } }));
      }, 250);
    }
  }

  // ==========================
  // Twemoji Parsing
  // ==========================
  if (typeof twemoji !== "undefined") {
    twemoji.parse(document.body, {
      folder: 'svg',
      ext: '.svg'
    });
  }

  // ==========================
  // Timeline Fade-In
  // ==========================
  const items = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
  
});

