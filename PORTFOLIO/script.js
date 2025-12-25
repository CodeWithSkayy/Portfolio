gsap.registerPlugin(ScrollTrigger);

/* ===============================
   HERO TEXT (NORMAL REVEAL)
   =============================== */
gsap.from(".reveal", {
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

/* ===============================
   HERO IMAGE
   =============================== */
gsap.from(".hero-right img", {
  x: 80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

/* ===============================
   ABOUT
   =============================== */
gsap.from(".about p", {
  scrollTrigger: ".about",
  y: 40,
  opacity: 0,
  duration: 1
});

/* ===============================
   SKILLS
   =============================== */
gsap.fromTo(
  ".skill",
  { y: 40, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    stagger: 0.2,
    duration: 0.8,
    scrollTrigger: {
      trigger: ".skills",
      start: "top 80%"
    }
  }
);


/* ===============================
   PROJECTS
   =============================== */
gsap.utils.toArray(".project-card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%", // card thoda viewport me aate hi
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: i * 0.2 // stagger effect manually
  });
});



/* ===============================
   TYPING EFFECT (LOOPING)
   =============================== */

const text = "Frontend Developer";
const typingText = document.getElementById("typing-text");

let index = 0;
let isDeleting = false;

function typeLoop() {
  if (!isDeleting) {
    // TYPING
    if (index < text.length) {
      typingText.textContent += text.charAt(index);
      index++;
      setTimeout(typeLoop, 100); // typing speed
    } else {
      // pause after typing
      setTimeout(() => {
        isDeleting = true;
        typeLoop();
      }, 1200);
    }
  } else {
    // DELETING
    if (index > 0) {
      typingText.textContent = text.substring(0, index - 1);
      index--;
      setTimeout(typeLoop, 60); // deleting speed
    } else {
      isDeleting = false;
      setTimeout(typeLoop, 400);
    }
  }
}

// start typing AFTER hero animation
gsap.delayedCall(1.2, typeLoop);

// Hero Image wave animation
gsap.to(".hero-right img", {
  y: 20,                // move 20px down
  duration: 2,           // 2 seconds for one cycle
  repeat: -1,            // infinite loop
  yoyo: true,            // up and down
  ease: "power1.inOut"   // smooth wave
});
