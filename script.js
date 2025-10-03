function createLoadingAnimation() {
  const loadingScreen = document.getElementById("loadingScreen");
  const particlesContainer = document.getElementById("loadingParticles");
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("loading-particle");

    const angle = (i / particleCount) * Math.PI * 2;
    const distance = 100 + Math.random() * 50;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    particle.style.setProperty("--x", `${x}px`);
    particle.style.setProperty("--y", `${y}px`);

    const colors = ["#8a2be2", "#00bfff", "#00ff7f", "#ff00ff", "#ffff00"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.backgroundColor = color;
    particle.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;

    const size = 5 + Math.random() * 10;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.animationDelay = `${Math.random() * 0.5}s`;

    particlesContainer.appendChild(particle);
  }

  setTimeout(() => {
    loadingScreen.classList.add("hidden");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  }, 3000);
}

function createStars() {
  const starsContainer = document.getElementById("stars");
  for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${Math.random() * 3}px`;
    star.style.height = star.style.width;
    star.style.opacity = 0.2 + Math.random() * 0.8;
    star.style.setProperty("--duration", `${2 + Math.random() * 8}s`);
    starsContainer.appendChild(star);
  }
}

function setupCopyButtons() {
  document.querySelectorAll(".btn-copy").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.stopPropagation();
      const text = button.getAttribute("data-text");
      if (text) {
        navigator.clipboard.writeText(text).then(() => {
          const originalText = button.innerHTML;
          button.innerHTML = '<i class="fas fa-check"></i> Copied!';
          setTimeout(() => {
            button.innerHTML = originalText;
          }, 2000);
        });
      }
    });
  });
}

function setupMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const buyButton = document.getElementById("buy");

  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("active");
    mobileMenuBtn.innerHTML = navLinks.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });

  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && e.target !== mobileMenuBtn) {
      navLinks.classList.remove("active");
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });

  buyButton.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Presale opening soon! Follow our socials for updates.");
  });
}

function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createLoadingAnimation();
  createStars();
  setupCopyButtons();
  setupMobileMenu();
  setupNavbarScroll();
});

document.addEventListener("DOMContentLoaded", function () {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes particleExplode {
      0% {
        transform: translate(var(--x), var(--y));
        opacity: 0;
      }
      20% {
        opacity: 1;
      }
      80% {
        opacity: 1;
      }
      100% {
        transform: translate(0, 0);
        opacity: 0;
      }
    }
    
    .loading-particle {
      position: absolute;
      top: 50%;
      left: 50%;
      border-radius: 50%;
      animation: particleExplode 1.5s ease-out forwards;
      transform: translate(-50%, -50%);
    }
  `;
  document.head.appendChild(style);
});
