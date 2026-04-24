gsap.registerPlugin(ScrollTrigger);

// ================= LOADER =================
const tl = gsap.timeline();

tl.to(".loader-circle", {
    scale: 10,
    duration: 0.9,
    ease: "power4.inOut"
})
.to(".loader", {
    opacity: 0,
    duration: 0.5
}, "-=0.3")
.to(".loader", {
    display: "none"
});

// ================= HERO =================
gsap.from(".hero h1", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
});

gsap.from(".hero p", {
    y: 40,
    opacity: 0,
    delay: 0.3,
    duration: 1
});

gsap.from(".hero .btn", {
    y: 20,
    opacity: 0,
    delay: 0.6,
    duration: 0.8
});

// Texto gigante de fundo (efeito premium)
gsap.to(".hero-bg-text", {
    y: 40,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        scrub: true
    }
});

// ================= REVEAL =================
gsap.utils.toArray(".reveal").forEach(el => {
    gsap.fromTo(el,
        { opacity: 0, y: 60, filter: "blur(10px)" },
        {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%"
            }
        }
    );
});

gsap.utils.toArray(".reveal-stagger").forEach(container => {
    gsap.from(container.children, {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 0.8,
        scrollTrigger: {
            trigger: container,
            start: "top 85%"
        }
    });
});

// ================= CARDS =================
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        gsap.to(card, {
            rotateY: (x / rect.width - 0.5) * 6,
            rotateX: -(y / rect.height - 0.5) * 6,
            transformPerspective: 800,
            duration: 0.3
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.4
        });
    });
});

// ================= FORM =================
const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    gsap.to(".contact-form", {
        scale: 0.97,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });

    alert("Mensagem enviada (simulação)");
});
