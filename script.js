document.addEventListener("DOMContentLoaded", () => {
    
    // Smooth entrance animation for all elements
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".navbar, .content-wrapper > *", { opacity: 0, y: -30, stagger: 0.15, duration: 1.2 });
    tl.from(".side-planet", { opacity: 0, scale: 0.3, duration: 1.2 }, "-=1.2");
    tl.from("#earth", { opacity: 0, y: 250, duration: 1.8 }, "-=1.4");

    // --- CONTINUOUS ANIMATIONS ---

    // 1. Earth's majestic rotation on its fixed axis.
    gsap.to("#earth img", {
        rotation: 360,
        repeat: -1,
        duration: 150, // A slow, epic rotation
        ease: "none"
    });

    // 2. Venus's own rotation
    gsap.to("#venus img", { rotation: 360, repeat: -1, duration: 25, ease: "none" });

    // 3. Mars's own rotation
    gsap.to("#mars img", { rotation: 360, repeat: -1, duration: 30, ease: "none" });

    // 4. Subtle parallax effect on mouse move for depth
    const scene = document.querySelector(".hero-section");
    scene.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

        // Move background layers for a 3D effect
        gsap.to(".background-container", {
            x: -x * 40,
            y: -y * 30,
            duration: 2,
            ease: "power2.out"
        });
        
        // Move the giant Earth slightly for a heavy, impressive feel
        gsap.to("#earth", {
            xPercent: -50 - x * 5, // xPercent is required for the transform: translateX
            y: -y * 15,
            duration: 1.2,
            ease: "power2.out"
        });
    });
});