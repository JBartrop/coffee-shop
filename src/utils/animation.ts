import gsap from "gsap";

export function fadeUp(target:HTMLElement) {
  return gsap.from(target, {
    scrollTrigger: {
      trigger: target,
      start: "top 90%",  
      toggleActions: "play reverse play reverse",
    },
    y: 50,   
    opacity: 0,
    duration: 0.6,
    ease: "power1.out",
    clearProps: "transform",
    });
}

export function PopUp(target: HTMLElement) {
  return gsap.from(target, {
    scrollTrigger: {
      trigger: target,
      start: "top 90%",
      toggleActions: "play none none none",
      once: true, 
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    clearProps: "transform",
  });
}