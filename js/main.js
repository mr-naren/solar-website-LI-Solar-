gsap.from("h1", {
  opacity: 0,
  y: 50,
  duration: 1,
});

gsap.registerPlugin(ScrollTrigger);

const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

heroTimeline
  .from(".logo", {
    opacity: 0,
    y: -20,
    duration: 0.6,
  })
  .from(
    ".nav-links li",
    {
      opacity: 0,
      y: -20,
      duration: 0.5,
      stagger: 0.1,
    },
    "-=0.4",
  )
  .from(
    ".hero h1",
    {
      opacity: 0,
      y: 60,
      duration: 1,
    },
    "-=0.2",
  )
  .from(
    ".hero p",
    {
      opacity: 0,
      y: 30,
      duration: 0.8,
    },
    "-=0.6",
  )
  .from(
    ".hero-actions .btn",
    {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      stagger: 0.15,
    },
    "-=0.5",
  )
  .from(
    ".sun-circle",
    {
      opacity: 0,
      scale: 0.6,
      duration: 1.2,
    },
    "-=1",
  );

gsap.from(".section-header", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".services",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".service-card", {
  opacity: 0,
  y: 60,
  duration: 0.8,
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".services-grid",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".process .section-header", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".process",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".process-step", {
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".process-flow",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".process-flow::before", {});

gsap.from(".impact .section-header", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".impact",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".impact-card", {
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".impact-grid",
    start: "top 80%",
    once: true,
  },
});

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 100;

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  ScrollTrigger.create({
    trigger: counter,
    start: "top 85%",
    once: true,
    onEnter: updateCounter,
  });
});

gsap.from(".why-us .section-header", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".why-us",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".why-card", {
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".why-grid",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".clients .section-header", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".clients",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".client-logo", {
  opacity: 0,
  scale: 0.8,
  duration: 0.6,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".clients-grid",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".contact-text", {
  opacity: 0,
  x: -60,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".contact",
    start: "top 80%",
    once: true,
  },
});

gsap.from(".contact-form", {
  opacity: 0,
  x: 60,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".contact",
    start: "top 80%",
    once: true,
  },
});

const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll <= 0) {
    navbar.style.transform = "translateY(0)";
    return;
  }

  if (currentScroll > lastScroll && currentScroll > 100) {
    // scrolling down
    navbar.style.transform = "translateY(-100%)";
  } else {
    // scrolling up
    navbar.style.transform = "translateY(0)";
  }

  lastScroll = currentScroll;
});

let lastScroll = 0;

window.addEventListener("scroll", () => {
  if (menuOpen) return;
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 120) {
    gsap.to(".navbar", { y: "-100%", duration: 0.4, ease: "power2.out" });
  } else {
    gsap.to(".navbar", { y: "0%", duration: 0.4, ease: "power2.out" });
  }

  lastScroll = currentScroll;
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

let menuOpen = false;

menuToggle.addEventListener("click", () => {
  if (!menuOpen) {
    gsap.to(navLinks, {
      y: "0%",
      opacity: 1,
      duration: 0.4,
      ease: "power2.out",
      pointerEvents: "auto",
    });
    menuOpen = true;
  } else {
    closeMenu();
  }
});

function closeMenu() {
  gsap.to(navLinks, {
    y: "-120%",
    opacity: 0,
    duration: 0.4,
    ease: "power2.in",
    pointerEvents: "none",
  });
  menuOpen = false;
}

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 900) {
      closeMenu();
    }
  });
});

gsap.to(".hero", {
  backgroundPosition: "50% 60%",
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});
