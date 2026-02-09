function openSleeve() {
    const tl = gsap.timeline();

    // 1. THE STRUGGLE: A small shake before opening
    tl.to("#sleeve", { x: 5, repeat: 5, yoyo: true, duration: 0.05 });
    
    // 2. THE TEAR: Sleeve slides up and rotates away
    tl.to("#sleeve", {
        y: "-115%",
        rotate: -8,
        duration: 1.5,
        ease: "power4.inOut"
    }, "+=0.2");

    // 3. THE ANTICIPATION: The foil flashes and expands
    tl.to("#foil", {
        filter: "brightness(2)",
        scale: 1.05,
        duration: 0.1,
        repeat: 3,
        yoyo: true
    });

    tl.to("#foil", {
        opacity: 0,
        scale: 1.5,
        duration: 1,
        ease: "power2.in"
    });

    // 4. THE REVEAL: Smooth zoom and blur-in of content
    tl.from(".media-frame", {
        scale: 0.5,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.5,
        ease: "power2.out"
    }, "-=0.5");

    tl.from(".message-area > *", {
        y: 40,
        opacity: 0,
        stagger: 0.3,
        duration: 1.2,
        ease: "power3.out"
    }, "-=1.2");
}