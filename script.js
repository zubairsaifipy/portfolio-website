// GSAP Initialization
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Text Animation
    const heroTl = gsap.timeline();
    heroTl.from("nav", { y: -100, opacity: 0, duration: 1, ease: "power4.out" })
          .from("#hero h1", { y: 100, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.5")
          .from("#hero h2", { y: 50, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.8")
          .from("#hero p", { y: 30, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.8")
          .from("#hero .flex", { y: 20, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.8");

    // 2. Anti-Gravity Floating Elements
    // These move slightly with the mouse to create depth
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to(".floating-shape", {
            x: xPos,
            y: yPos,
            duration: 2,
            ease: "power2.out",
            stagger: 0.1
        });
    });

    // 3. Scroll Reveal Animations
    const sections = ['#about', '#skills', '#projects', '#experience', '#contact'];
    
    sections.forEach(section => {
        gsap.from(`${section} > div`, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // 4. Skills Card Hover (Optional enhance)
    const cards = document.querySelectorAll('.glass');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { y: -10, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)', duration: 0.3 });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { y: 0, boxShadow: 'none', duration: 0.3 });
        });
    });

    // 5. Impact Counters Animation
    const animateCounters = () => {
        const counters = [
            { id: 'count-experience', target: 2, suffix: '+' },
            { id: 'count-projects', target: 15, suffix: '+' },
            { id: 'count-impact', target: 60, suffix: '%' }
        ];

        counters.forEach(counter => {
            const el = document.getElementById(counter.id);
            if (el) {
                let current = 0;
                const update = () => {
                    const step = counter.target / 100;
                    if (current < counter.target) {
                        current += step;
                        el.innerText = Math.ceil(current) + counter.suffix;
                        requestAnimationFrame(update);
                    } else {
                        el.innerText = counter.target + counter.suffix;
                    }
                };
                
                ScrollTrigger.create({
                    trigger: el,
                    onEnter: update,
                    once: true
                });
            }
        });
    };
    animateCounters();

    // 6. Form Submission Simulation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'Sent Successfully!';
                btn.classList.add('bg-green-500');
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.remove('bg-green-500');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 7. Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
