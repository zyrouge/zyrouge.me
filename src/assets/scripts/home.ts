import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const animateSplash = () => {
    const splashElement = document.querySelector("#splash")! as HTMLElement;
    if (document.documentElement.scrollTop !== 0) {
        splashElement.style.display = "none";
        document.body.classList.remove("overflow-hidden");
        return;
    }
    const titleElement = splashElement.querySelector("#splash-title")!;
    const hiElement = splashElement.querySelector("#splash-hi")!;
    document.body.classList.add("overflow-hidden");
    const timeline = gsap.timeline({
        defaults: {
            duration: 0.3,
        },
        onComplete: () => {
            splashElement.style.display = "none";
            document.body.classList.remove("overflow-hidden");
        },
    });
    timeline.fromTo(
        titleElement,
        {
            scale: 1.25,
            opacity: 0,
            letterSpacing: "1.5rem",
        },
        {
            scale: 1,
            opacity: 1,
            letterSpacing: "0.25rem",
            ease: "power1.out",
            duration: 0.75,
        },
    );
    timeline.to(titleElement, {
        scale: 0.9,
        opacity: 0,
    });
    timeline.fromTo(
        hiElement,
        {
            scale: 1.1,
        },
        {
            scale: 1,
            opacity: 1,
            rotation: -10,
            transformOrigin: "bottom right",
        },
    );
    timeline.to(hiElement, {
        rotation: 10,
        transformOrigin: "bottom right",
    });
    timeline.to(hiElement, {
        rotation: 0,
        transformOrigin: "bottom right",
    });
    timeline.to(splashElement, {
        translateY: "-100%",
        ease: "power1.inOut",
    });
};

const animateHero = () => {
    const particleRotation = gsap.to("#hero #hero-particle", {
        rotation: 360,
        repeat: -1,
        duration: 10,
        ease: "linear",
    });
    gsap.to("#hero #hero-particle", {
        opacity: 0.75,
        scale: 0.95,
        duration: 0.3,
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "center top",
            scrub: true,
            onEnter: () => particleRotation.timeScale(0.5),
            onLeave: () => particleRotation.timeScale(1),
            onEnterBack: () => particleRotation.timeScale(0.5),
            onLeaveBack: () => particleRotation.timeScale(1),
        },
    });
};

gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    animateSplash();
    animateHero();
});

export {};
