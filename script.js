gsap.registerPlugin(ScrollTrigger);

// Enable GSAP force3D for better performance
gsap.config({
  force3D: true,
});

// Hide welcome text initially
gsap.set(".welcome-text", { opacity: 0, y: 30 });

// Preload images for better performance
const images = document.querySelectorAll("img");
images.forEach((img) => {
  img.setAttribute("loading", "lazy");
  if (
    img.classList.contains("background-img") ||
    img.classList.contains("img1")
  ) {
    img.setAttribute("fetchpriority", "high");
  }
});

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".dome-container",
    start: "top top",
    end: "+=140%",
    scrub: 1.6,
    pin: true,
    anticipatePin: 1,
  },
});

// Dome + hero animations
tl.to(
  ".arch",
  {
    left: 0,
    top: 0,
    x: 0,
    y: 0,
    width: "100%",
    height: "100vh",
    borderRadius: "0%",
    ease: "power3.out",
    transformOrigin: "center center",
  },
  0
)
  .to(
    ".hero-title",
    {
      opacity: 0,
      y: -50,
      ease: "power2.out",
    },
    0.1
  )
  .to(
    ".hero-copy",
    {
      opacity: 0,
      x: -30,
      ease: "power2.out",
    },
    0.1
  );

// 👇 Separate scrollTrigger for welcome-text
gsap.to(".welcome-text", {
  scrollTrigger: {
    trigger: ".dome-container", // you can also use ".content" if you uncomment that section
    start: "bottom center", // when dome ends, welcome-text fades in
    toggleActions: "play none none reverse",
  },
  opacity: 1,
  y: 0,
  duration: 1,
  ease: "power2.out",
});
gsap.to(".img3", {
  scrollTrigger: {
    trigger: ".dome-container",
    start: "bottom center",
    toggleActions: "play none none reverse",
  },
  left: "50%", // move to center
  opacity: 1,
  duration: 1,
  ease: "power2.out",
  delay: 0.5,
});
gsap.to(".img4", {
  scrollTrigger: {
    trigger: ".dome-container",
    start: "bottom center",
    toggleActions: "play none none reverse",
  },
  left: "50%", // move to center
  opacity: 1,
  duration: 1,
  ease: "power2.out",
  delay: 1.0,
});
gsap.to(".img5", {
  scrollTrigger: {
    trigger: ".dome-container",
    start: "bottom center",
    toggleActions: "play none none reverse",
  },
  left: "50%", // move to center
  opacity: 1,
  duration: 1,
  ease: "power2.out",
  delay: 2.0,
});

gsap.to(".h", {
  scrollTrigger: {
    trigger: ".h", // the element that triggers the animation
    start: "top 80%", // when the top of .h reaches 80% of viewport
    toggleActions: "play none none reverse",
  },
  y: "-110%", // move up
  opacity: 0,
  duration: 1,
  ease: "power2.out",
  rotate: 10,
  delay: 0.5, // delay to sync with other animations
});
gsap.to(".s", {
  scrollTrigger: {
    trigger: ".s", // the element that triggers the animation
    start: "top 80%", // when the top of .h reaches 80% of viewport
    toggleActions: "play none none reverse",
  },
  y: "-110%", // move up
  opacity: 0,
  duration: 1,
  rotate: -10,
  ease: "power2.out",
  delay: 2.0, // delay to sync with other animations
});
gsap.to(".i", {
  scrollTrigger: {
    trigger: ".i", // the element that triggers the animation
    start: "top 80%", // when the top of .h reaches 80% of viewport
    toggleActions: "play none none reverse",
  },
  y: "-110%", // move up
  opacity: 0,
  duration: 1,
  rotate: 10,
  ease: "power2.out",
  delay: 4.0, // delay to sync with other animations
});

gsap.to(".n", {
  scrollTrigger: {
    trigger: ".n", // the element that triggers the animation
    start: "top 80%", // when the top of .h reaches 80% of viewport
    toggleActions: "play none none reverse",
  },
  y: "-110%", // move up
  opacity: 0,
  duration: 1,
  rotate: -10,
  ease: "power2.out",
  delay: 6.0, // delay to sync with other animations
});
gsap.to(".a", {
  scrollTrigger: {
    trigger: ".a", // the element that triggers the animation
    start: "top 80%", // when the top of .h reaches 80% of viewport
    toggleActions: "play none none reverse",
  },
  y: "-110%", // move up
  opacity: 0,
  duration: 1,
  rotate: 10,
  ease: "power2.out",
  delay: 8.0, // delay to sync with other animations
});
gsap.to(".d", {
  scrollTrigger: {
    trigger: ".d", // the element that triggers the animation
    start: "top 80%", // when the top of .h reaches 80% of viewport
    toggleActions: "play none none reverse",
  },
  y: "-110%", // move up
  opacity: 0,
  duration: 1,
  rotate: 10,
  ease: "power2.out",
  delay: 10.0, // delay to sync with other animations
});
gsap.registerPlugin(ScrollTrigger);

// Get elements
const sections = document.getElementById("sections");
const progressBar = document.getElementById("progressBar");
const currentYear = document.getElementById("currentYear");
const sectionElements = document.querySelectorAll(".section");

// Calculate total width
const totalWidth = sectionElements.length * window.innerWidth;

// Set up horizontal scroll
let tp = gsap.timeline({
  scrollTrigger: {
    trigger: ".container",
    pin: true,
    scrub: 1,
    start: "top top",
    snap: 1 / (sectionElements.length - 1),
    end: () => `+=${totalWidth}`,
    onEnter: () => {
      gsap.to(window, {
        scrollTo: sections,
        duration: 1,
        ease: "power2.inOut",
      });
    },
    onUpdate: (self) => {
      // Update progress bar
      const progress = self.progress * 100;
      progressBar.style.width = `${progress}%`;

      // Update year display
      const currentSection = Math.floor(self.progress * sectionElements.length);
      const yearTexts = ["Ancient", "1st-10th", "11th-15th", "Modern"];
      if (yearTexts[currentSection]) {
        currentYear.textContent = yearTexts[currentSection];
      }
    },
  },
});

// Animate horizontal movement
tp.to(sections, {
  x: () => -(totalWidth - window.innerWidth),
  ease: "none",
});

// Function to update active section
function updateActiveSection(index) {
  sectionElements.forEach((section, i) => {
    if (i === index) {
      section.classList.add("active");
    } else {
      section.classList.remove("active");
    }
  });
}

// Update active section on scroll
ScrollTrigger.create({
  trigger: ".container",
  start: "top top",
  end: () => `+=${totalWidth}`,
  onUpdate: (self) => {
    const currentSection = Math.floor(self.progress * sectionElements.length);
    updateActiveSection(currentSection);
  },
});

// Animate section content on scroll
sectionElements.forEach((section, index) => {
  const content = section.querySelector(".section-content");
  const images = section.querySelectorAll(".main-image, .side-image");
  const title = section.querySelector(".section-title");
  const subtitle = section.querySelector(".section-subtitle");
  const features = section.querySelectorAll(".features li");

  // Set initial state
  gsap.set([title, subtitle], { opacity: 0, y: 20 });
  gsap.set(features, { opacity: 0, x: -20 });
  gsap.set(images, { opacity: 0, scale: 0.98 });

  ScrollTrigger.create({
    trigger: section,
    start: "left center",
    end: "right center",
    horizontal: true,
    toggleActions: "play reverse play reverse",
    onEnter: () => {
      const tl = gsap.timeline({
        defaults: { duration: 0.8, ease: "power2.out" },
      });

      tl.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.6,
      })
        .to(
          subtitle,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          "-=0.4"
        )
        .to(
          features,
          {
            opacity: 1,
            x: 0,
            stagger: 0.1,
          },
          "-=0.4"
        )
        .to(
          images,
          {
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            duration: 0.8,
          },
          "-=0.6"
        );
    },
    onLeave: () => {
      gsap.to([title, subtitle], { opacity: 0, y: 20, duration: 0.4 });
      gsap.to(features, { opacity: 0, x: -20, duration: 0.4 });
      gsap.to(images, { opacity: 0, scale: 0.98, duration: 0.4 });
    },
    onEnterBack: () => {
      const tl = gsap.timeline({
        defaults: { duration: 0.8, ease: "power2.out" },
      });

      tl.to([title, subtitle], { opacity: 1, y: 0, duration: 0.6 })
        .to(features, { opacity: 1, x: 0, stagger: 0.1 }, "-=0.4")
        .to(images, { opacity: 1, scale: 1, stagger: 0.1 }, "-=0.6");
    },
    onLeaveBack: () => {
      gsap.to([title, subtitle], { opacity: 0, y: 20, duration: 0.4 });
      gsap.to(features, { opacity: 0, x: -20, duration: 0.4 });
      gsap.to(images, { opacity: 0, scale: 0.98, duration: 0.4 });
    },
  });
});

// Enhanced cursor following
const cursor = document.createElement("div");
const cursorInner = document.createElement("div");
cursor.className = "cursor-outer";
cursorInner.className = "cursor-inner";

cursor.style.cssText = `
  position: fixed;
  width: 20px;
  height: 20px;
  background: rgba(212, 175, 55, 0.3);
  border: 1px solid rgba(212, 175, 55, 0.8);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: transform 0.1s ease;
`;

cursorInner.style.cssText = `
  position: fixed;
  width: 6px;
  height: 6px;
  background: rgba(212, 175, 55, 1);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: transform 0.1s ease;
`;

document.body.appendChild(cursor);
document.body.appendChild(cursorInner);

document.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX - 10,
    y: e.clientY - 10,
    duration: 0.3,
    ease: "power2.out",
  });
  gsap.to(cursorInner, {
    x: e.clientX - 3,
    y: e.clientY - 3,
    duration: 0.1,
    ease: "power2.out",
  });
});

// Hide cursor when mouse leaves window
document.addEventListener("mouseleave", () => {
  gsap.to([cursor, cursorInner], {
    opacity: 0,
    duration: 0.3,
  });
});

document.addEventListener("mouseenter", () => {
  gsap.to([cursor, cursorInner], {
    opacity: 1,
    duration: 0.3,
  });
});

// Add hover effects for interactive elements
const interactiveElements = document.querySelectorAll(
  "a, .timeline-dot, button, input, .arch, .hero-copy"
);
interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    gsap.to(cursor, {
      scale: 1.5,
      duration: 0.3,
      backgroundColor: "rgba(212, 175, 55, 0.15)",
    });
    gsap.to(cursorInner, {
      scale: 0.5,
      duration: 0.3,
    });
    if (el.tagName.toLowerCase() === "a") {
      el.style.transition = "color 0.3s ease";
      el.style.color = "#d6b77a";
    }
  });

  el.addEventListener("mouseleave", () => {
    gsap.to(cursor, {
      scale: 1,
      duration: 0.3,
      backgroundColor: "rgba(212, 175, 55, 0.3)",
    });
    gsap.to(cursorInner, {
      scale: 1,
      duration: 0.3,
    });
    if (el.tagName.toLowerCase() === "a") {
      el.style.color = "";
    }
  });
});

// Preload animations
gsap.set(".section-title", { opacity: 0, y: 100 });
gsap.set(".section-subtitle", { opacity: 0, x: -50 });
gsap.set(".features li", { opacity: 0, x: -30 });

// Initial animation
gsap.to(".section-title", {
  opacity: 1,
  y: 0,
  duration: 1.5,
  ease: "power3.out",
  delay: 0.5,
});
gsap.to(".section-subtitle", {
  opacity: 1,
  x: 0,
  duration: 1,
  ease: "power2.out",
  delay: 0.7,
});
gsap.to(".features li", {
  opacity: 1,
  x: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out",
  delay: 1,
});
// (Removed duplicate year animation; consolidated lower in file to target `.num h1`)
gsap.registerPlugin(ScrollTrigger);

gsap.to(".num h1", {
  scrollTrigger: {
    trigger: ".num",
    start: "bottom bottom", // start when bottom of .num enters viewport
    end: "bottom top", // end when bottom of .num reaches top
    scrub: true, // tie animation to scroll
  },
  scale: 35, // final scale
  ease: "power1.out",
  opacity: 0,
});
gsap.registerPlugin(ScrollTrigger);

const obj = { value: 2016 }; // starting number

gsap.to(obj, {
  value: 2024, // ending number
  scrollTrigger: {
    trigger: ".num",
    start: "top bottom", // when .num enters viewport
    end: "bottom top", // when .num leaves viewport
    scrub: true, // tie to scroll
  },
  ease: "none",
  onUpdate: () => {
    document.querySelector(".num h1").textContent = Math.floor(obj.value);
  },
});
