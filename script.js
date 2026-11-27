(() => {
    "use strict";
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const make = (cls, tag = "div") => { const el = document.createElement(tag); el.className = cls; return el; };

    /* 1. scroll progress bar */
    const bar = make("progress");
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);
    const onScroll = () => {
        const h = document.documentElement;
        bar.style.transform = `scaleX(${h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)})`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* 2. hero grid, orbit rings, floating card depth */
    const hero = $("#home");
    const art = $(".hero-art");
    if (hero) hero.prepend(make("hero-grid"));
    if (art) {
        art.prepend(make("orbit o2"), make("orbit o1"));
        const depths = [26, -20, 32];
        $$(".floating-card", art).forEach((card, i) => card.style.setProperty("--d", `${depths[i] || 24}px`));
    }

    /* 3. tech marquee after hero */
    if (hero) {
        const words = ["Java", "Spring Boot", "MySQL", "Python", "DSA", "REST APIs", "JDBC", "AI/ML", "Git & GitHub", "JavaScript"];
        const group = `<div>${words.map(w => `<span>${w}</span>`).join("")}</div>`;
        const strip = make("marquee");
        strip.setAttribute("aria-hidden", "true");
        strip.innerHTML = `<div class="marquee-track">${group}${group}</div>`;
        hero.after(strip);
    }

    /* 4. stagger reveals inside grids */
    ["#skillsGrid", "#certGrid", "#codingGrid"].forEach(sel => {
        $$(`${sel} .reveal`).forEach((el, i) => { el.style.transitionDelay = `${i * 90}ms`; });
    });

    if (reduce || !fine) return;

    /* 5. mouse glow that follows the cursor smoothly */
    const glow = make("cursor-glow");
    glow.setAttribute("aria-hidden", "true");
    document.body.append(glow);
    let tx = innerWidth / 2, ty = innerHeight / 2, gx = tx, gy = ty;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
        gx += (tx - gx) * 0.12;
        gy += (ty - gy) * 0.12;
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        requestAnimationFrame(loop);
    })();

    /* 6. hero 3D tilt + parallax */
    if (hero && art) {
        hero.addEventListener("pointermove", e => {
            const r = hero.getBoundingClientRect();
            art.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
            art.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
        hero.addEventListener("pointerleave", () => {
            art.style.setProperty("--px", 0);
            art.style.setProperty("--py", 0);
        });
    }

    /* 7. card spotlight (works for cards created by script.js too) */
    const CARDS = ".skill-card,.project-card,.timeline-content,.stat-box,.coding-card,.cert-card,.contact-links a";
    document.addEventListener("pointermove", e => {
        const card = e.target.closest && e.target.closest(CARDS);
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    /* 8. magnetic buttons */
    document.addEventListener("pointermove", e => {
        const btn = e.target.closest && e.target.closest(".btn,.project-btn,.hero-socials a");
        $$(".is-magnet").forEach(el => { if (el !== btn) { el.style.translate = ""; el.classList.remove("is-magnet"); } });
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        btn.classList.add("is-magnet");
        btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    }, { passive: true });
})();