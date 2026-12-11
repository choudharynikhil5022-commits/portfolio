/* =========================================================
   NIKHIL PREMIUM PORTFOLIO — MAIN JS
   1. Lenis smooth scroll
   2. GSAP + ScrollTrigger
   3. Custom cursor
   4. Magnetic links
   5. Header scroll state
   6. Mobile menu
   7. Active navigation
   8. Form demo handling
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  /* ---------- 1. YEAR ---------- */
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* ---------- 2. PAGE READY ---------- */
  requestAnimationFrame(() => {
    document.body.classList.add("page-ready");
  });


  /* ---------- 3. LENIS SMOOTH SCROLL ---------- */
  let lenis = null;

  if (!prefersReducedMotion && window.Lenis) {
    lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 0.9,
      touchMultiplier: 1
    });

    window.__banshLenis = lenis;

    /* Keep internal anchor links smooth */
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetSelector = link.getAttribute("href");

        if (!targetSelector || targetSelector === "#") return;

        const target = document.querySelector(targetSelector);
        if (!target) return;

        event.preventDefault();

        lenis.scrollTo(target, {
          offset: -25,
          duration: 1.15
        });
      });
    });
  }


  /* ---------- 4. GSAP + SCROLLTRIGGER ---------- */
  const canAnimate =
    !prefersReducedMotion &&
    window.gsap &&
    window.ScrollTrigger;

  if (canAnimate) {
    gsap.registerPlugin(ScrollTrigger);

    /* Reveal sections */
    gsap.utils.toArray(".reveal").forEach((element) => {
      gsap.fromTo(
        element,
        {
          y: 40,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true
          }
        }
      );
    });

    /* Project image parallax */
    gsap.utils.toArray(".project-media img").forEach((image) => {
      gsap.fromTo(
        image,
        {
          yPercent: -4,
          scale: 1.08
        },
        {
          yPercent: 4,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: image.closest(".project-media"),
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    /* HERO IMAGE — HORIZONTAL MOUSE MOVEMENT */
    const heroVisual = document.querySelector(".hero-visual");
    const heroSection = document.querySelector(".hero");

    if (heroVisual && heroSection && !isTouchDevice) {

      const moveX = gsap.quickTo(heroVisual, "x", {
        duration: 1,
        ease: "power2.out"
      });

      heroSection.addEventListener("mousemove", (event) => {

        const rect = heroSection.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const centerX = rect.width / 2;

        const movement = ((mouseX - centerX) / centerX) * 20;

        moveX(movement);

      });

      heroSection.addEventListener("mouseleave", () => {
        moveX(0);
      });

    }

    /* Hero glow */
    gsap.to(".hero-glow", {
      x: -80,
      y: 120,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    /* Refresh after images settle */
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 700);
  }


  /* ---------- 5. CUSTOM CURSOR ---------- */
  if (!isTouchDevice && !prefersReducedMotion) {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    let cursorVisible = false;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!cursorVisible) {
        cursorVisible = true;
        document.body.classList.add("cursor-ready");
      }

      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      cursorRing.style.transform =
        `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

      requestAnimationFrame(renderCursor);
    };

    renderCursor();

    const updateCursorMode = (mode) => {
      document.body.classList.remove(
        "cursor-view",
        "cursor-button",
        "cursor-link"
      );

      if (mode) {
        document.body.classList.add(`cursor-${mode}`);
      }
    };

    document.addEventListener("mouseover", (event) => {
      const target = event.target.closest("[data-cursor]");

      if (!target) {
        updateCursorMode(null);
        return;
      }

      updateCursorMode(target.dataset.cursor);
    });

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-ready");
    });

    window.addEventListener("mouseenter", () => {
      if (cursorVisible) {
        document.body.classList.add("cursor-ready");
      }
    });
  }


  /* ---------- 6. MAGNETIC LINKS ---------- */
  if (!isTouchDevice && !prefersReducedMotion) {
    const magneticItems = document.querySelectorAll(".magnetic-link");

    magneticItems.forEach((item) => {
      item.addEventListener("mousemove", (event) => {
        const rect = item.getBoundingClientRect();

        const x =
          ((event.clientX - rect.left) / rect.width - 0.5) * 8;

        const y =
          ((event.clientY - rect.top) / rect.height - 0.5) * 8;

        item.style.transform = `translate(${x}px, ${y}px)`;
      });

      item.addEventListener("mouseleave", () => {
        item.style.transform = "";
      });
    });
  }


  /* ---------- 7. HEADER SCROLL STATE ---------- */
  const header = document.getElementById("siteHeader");

  const updateHeader = () => {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });


  /* ---------- 8. ACTIVE NAVIGATION ---------- */
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const updateActiveNav = () => {
    let current = "home";

    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top;

      if (top <= window.innerHeight * 0.38) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${current}`);
    });
  };

  updateActiveNav();
  window.addEventListener("scroll", updateActiveNav, { passive: true });


  /* ---------- 9. MOBILE MENU ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");

    document.body.classList.remove("menu-open");
  };

  const openMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");

    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");

    document.body.classList.add("menu-open");
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.classList.contains("active");

      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetSelector = link.getAttribute("href");
      const target = document.querySelector(targetSelector);

      closeMobileMenu();

      if (target && lenis) {
        event.preventDefault();
        lenis.scrollTo(target, {
          offset: -25,
          duration: 1.1
        });
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });


  /* ---------- 10. CONTACT FORM DEMO ---------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (form && formStatus) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      formStatus.textContent =
        "Demo mode: connect this form to your email/form service before launch.";

      form.reset();
    });
  }


  /* ---------- 11. PARALLAX SAFETY ---------- */
  window.addEventListener("resize", () => {
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  });
});
