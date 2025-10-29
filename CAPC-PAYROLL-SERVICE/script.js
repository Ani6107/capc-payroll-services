// Loader + page-card fade-in (works for all pages)
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const typingTextElement = document.getElementById("typing-text");
  const hero = document.querySelector(".hero-content");

  const text = `At CAPC Payroll, we specialize in delivering end-to-end payroll solutions designed to help businesses operate seamlessly across borders. Our expertise covers everything from payroll processing, compliance management, and statutory reporting to benefits administration and employee lifecycle management.

Whether you’re a growing startup or a global enterprise, we ensure your payroll runs accurately, on time, and fully compliant with local labor laws.`;

  let index = 0;
  const speed = 20;

  function typeWriter() {
    if (index < text.length) {
      typingTextElement.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeWriter, speed);
    }
  }

  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";

      const cardSelectors = [
        ".service-card",
        ".client-card",
        ".news-card",
        ".pricing-card"
      ];

      cardSelectors.forEach(selector => {
        const nodes = document.querySelectorAll(selector);
        nodes.forEach((el, i) => {
          setTimeout(() => el.classList.add("fade-in"), i * 120);
        });
      });

      if (hero) {
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
      }

      if (typingTextElement) {
        setTimeout(typeWriter, 400);
      }
    }, 600);
  }
});

// ========================
// 🍔 Mobile Hamburger Toggle
// ========================
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    hamburger.classList.toggle("active");

    // if menu opens, move toggle inside menu for mobile UX
    const themeToggle = document.querySelector(".theme-toggle");
    if (window.innerWidth <= 768 && themeToggle) {
      if (navLinks.classList.contains("open")) {
        navLinks.appendChild(themeToggle);
      } else {
        document.querySelector(".navbar").insertBefore(themeToggle, hamburger);
      }
    }
  });
}

// ========================
// 🌗 Theme Toggle Logic
// ========================
const themeSwitch = document.getElementById("theme-switch");

// Apply saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeSwitch.checked = true;
}

themeSwitch.addEventListener("change", () => {
  if (themeSwitch.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
});

// reposition toggle dynamically on resize
window.addEventListener("resize", () => {
  const themeToggle = document.querySelector(".theme-toggle");
  if (window.innerWidth > 768) {
    document.querySelector(".navbar").insertBefore(themeToggle, document.querySelector("nav"));
  } else {
    if (!navLinks.contains(themeToggle)) {
      document.querySelector(".navbar").insertBefore(themeToggle, hamburger);
    }
  }
});
// Responsive Intro Video (desktop + mobile)
// ===== Intro video (desktop vs mobile) - always plays on refresh =====
window.addEventListener("DOMContentLoaded", () => {
  const introContainer = document.getElementById("intro-video-container");
  const introVideo = document.getElementById("intro-video");

  if (!introContainer || !introVideo) return;

  // Choose file based on viewport width
  const mobileBreakpoint = 1700; // px
  const isMobile = window.innerWidth <= mobileBreakpoint;

  // filenames — change if your files have different names
  const desktopSrc = "assets/images/Logo-3-[remix].mp4";
  const mobileSrc  = "assets/images/mobile-intro.mp4";

  const chosenSrc = isMobile ? mobileSrc : desktopSrc;

  // set source and load
  introVideo.src = chosenSrc;
  introVideo.setAttribute("preload", "auto");
  introVideo.muted = true;
  introVideo.playsInline = true;
  introVideo.webkitPlaysInline = true;

  // attempt to play
  const tryPlay = () => {
    introVideo.play().catch(() => {
      // if autoplay blocked, wait for first touch / click
      const playOnFirstUser = () => {
        introVideo.play().catch(()=>{/* ignore */});
        document.body.removeEventListener("touchstart", playOnFirstUser);
        document.body.removeEventListener("click", playOnFirstUser);
      };
      document.body.addEventListener("touchstart", playOnFirstUser, { once: true });
      document.body.addEventListener("click", playOnFirstUser, { once: true });
    });
  };

  tryPlay();

  // If you want to wait for the actual video 'ended' event instead of timeout, use ended listener.
  // But you said video is 2s. We'll fade out after 2s + small buffer.
  const videoDurationMs = 3000; // change if your mobile/desktop lengths differ

  setTimeout(() => {
    introContainer.classList.add("fade-out");
    setTimeout(() => {
      // hide the container entirely so page content is interactable
      introContainer.style.display = "none";
    }, 800); // must match CSS transition
  }, videoDurationMs);
  
  // Optional: handle orientation change or resized viewport during the intro:
  // If user rotates device before the intro ends, swap source to mobile/desktop accordingly.
  const onResizeOrOrient = () => {
    const nowMobile = window.innerWidth <= mobileBreakpoint;
    if (nowMobile !== isMobile) {
      // only swap if video still playing and different file available
      const newSrc = nowMobile ? mobileSrc : desktopSrc;
      if (introVideo.src && introVideo.src.indexOf(newSrc) === -1) {
        // swap source while preserving current time 0
        introVideo.pause();
        introVideo.src = newSrc;
        introVideo.load();
        tryPlay();
      }
    }
  };

  window.addEventListener("orientationchange", onResizeOrOrient);
  window.addEventListener("resize", onResizeOrOrient);
});

