// utils/gsapAnimations.js
import { gsap } from "gsap";

// Fade In Animation
export const fadeIn = (element, options = {}) => {
  gsap.fromTo(
    element,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: options.duration || 1,
      delay: options.delay || 0,
      ease: options.ease || "power3.out",
    }
  );
};

// Fade Out Animation
export const fadeOut = (element, options = {}) => {
  gsap.to(element, {
    opacity: 0,
    y: 30,
    duration: options.duration || 1,
    ease: options.ease || "power3.in",
  });
};

// Scale Up Animation
export const scaleUp = (element, options = {}) => {
  gsap.fromTo(
    element,
    { scale: 0.8, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: options.duration || 0.8,
      ease: options.ease || "back.out(1.7)",
    }
  );
};
