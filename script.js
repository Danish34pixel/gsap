gsap.registerPlugin(ScrollTrigger);

// Hide welcome text initially
gsap.set(".welcome-text", { opacity: 0, y: 30 });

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
