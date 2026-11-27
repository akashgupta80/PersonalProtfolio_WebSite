const RESUME_URL = "resume.pdf"; 
const CREDLY_URL = ""; 

const certificates = [
    {
        logo: "image/ibm.png",
        image: "image/certificate/ibm.jpg",
        brand: "#0f62fe",
        type: "DIGITAL BADGE",
        title: "AI Fundamentals",
        fullTitle: "AI Fundamentals: Foundations for Understanding AI",
        issuer: "IBM SkillsBuild",
        date: "Nov 2026",
        detail: "",
        url: "https://www.credly.com/go/rOopa05j"
    },
    {
        logo: "image/oracle.png",
        image: "image/certificate/oracle.jpg",
        brand: "#c74634",
        type: "AWARD OF COMPLETION",
        title: "Database Programming with SQL",
        fullTitle: "Database Programming with SQL",
        issuer: "Oracle Academy",
        date: "Dec 2025",
        detail: "Completed all coursework",
        url: ""
    },
    {
        logo: "image/nice.png",
        image: "image/certificate/java.jpg",
        brand: "#9b1b30",
        type: "COURSE CERTIFICATE",
        title: "Programming in Java",
        fullTitle: "Programming in Java",
        issuer: "NICE Computer, Muzaffarpur",
        date: "Sep 2024",
        detail: "Grade A · 83%",
        url: ""
    },
    {
        logo: "image/guvi.png",
        image: "image/certificate/guvi.jpg",
        brand: "#1fb86a",
        type: "CERTIFICATE OF COMPLETION",
        title: "Mastering MySQL",
        fullTitle: "Mastering MySQL",
        issuer: "HCL GUVI",
        date: "Dec 2025",
        detail: "ID M5119g6uq61K117EY7",
        url: "https://www.guvi.in/certificate?id=M5119g6uq61K117EY7"
    },
    {
        logo: "image/redhat.png",
        image: "image/certificate/redhat.jpg",
        brand: "#ee0000",
        type: "CERTIFICATE OF ATTENDANCE",
        title: "System Administration I (RH124)",
        fullTitle: "Red Hat System Administration I (RH124 - RHA) - Ver. 10",
        issuer: "Red Hat",
        date: "May 2026",
        detail: "40 credit hours",
        url: "https://www.credly.com/badges/a49323bd-caa1-4da2-a129-a96332451ee7"
    }
];

const skills = [
    {
        icon: "fa-solid fa-code",
        group: "Programming",
        desc: "Strong foundation in core programming and object-oriented design.",
        items: [
            ["Java", "fa-brands fa-java"],
            ["Python", "fa-brands fa-python"],
            ["C", "fa-brands fa-cuttlefish"],
            ["OOP", "fa-solid fa-cubes"],
            ["Collections", "fa-solid fa-layer-group"],
            ["SQL", "fa-solid fa-database"]
        ]
    },
    {
        icon: "fa-solid fa-puzzle-piece",
        group: "DSA & Problem Solving",
        desc: "Practising data structures and algorithms regularly on LeetCode.",
        items: [
            ["Arrays & Strings", "fa-solid fa-list"],
            ["Searching & Sorting", "fa-solid fa-arrow-down-1-9"],
            ["Recursion", "fa-solid fa-rotate"]
        ]
    },
    {
        icon: "fa-solid fa-server",
        group: "Backend",
        desc: "Building application logic, APIs and database connectivity.",
        items: [
            ["Spring Boot", "fa-solid fa-leaf"],
            ["REST APIs", "fa-solid fa-plug"],
            ["JDBC", "fa-solid fa-link"]
        ]
    },
    {
        icon: "fa-solid fa-database",
        group: "Database",
        desc: "Designing relational schemas and writing queries.",
        items: [
            ["MySQL", "fa-solid fa-database"],
            ["Database Design", "fa-solid fa-table-cells"],
            ["Joins & Queries", "fa-solid fa-diagram-project"]
        ]
    },
    {
        icon: "fa-solid fa-globe",
        group: "Web Development",
        desc: "Responsive, accessible interfaces that talk to REST APIs.",
        items: [
            ["HTML5", "fa-brands fa-html5"],
            ["CSS3", "fa-brands fa-css3-alt"],
            ["JavaScript", "fa-brands fa-js"],
            ["Fetch API", "fa-solid fa-satellite-dish"]
        ]
    },
    {
        icon: "fa-solid fa-brain",
        group: "AI & Tools",
        desc: "Exploring machine learning concepts and everyday dev tools.",
        items: [
            ["Machine Learning", "fa-solid fa-brain"],
            ["Git & GitHub", "fa-brands fa-git-alt"]
        ]
    }
];

// For each project you can add: github (code link), live (demo link), image (screenshot path)
const projects = [
    {
        id: "seat",
        num: "01",
        icon: "fa-solid fa-chair",
        type: "WEB APPLICATION",
        year: "2026",
        title: "Exam Seat Finder",
        intro: "A web portal where students enter an admission number and instantly see their exam room, seat, shift and timing.",
        details: "Students search by admission number to get room, seat, shift and timing, with upcoming and past exams organised separately, a live visitor counter and an in-app feedback form.",
        features: [
            ["fa-solid fa-magnifying-glass", "Instant seat lookup"],
            ["fa-solid fa-calendar-days", "Upcoming & past exams"],
            ["fa-solid fa-users", "Live students online"],
            ["fa-solid fa-comment-dots", "Feedback system"]
        ],
        more: [
            "Sorts exams by date and shift automatically",
            "Program badge for regular, back-paper and debarred exams",
            "Safe DOM rendering, responsive and accessible UI"
        ],
        tech: ["HTML", "CSS", "JavaScript", "Fetch API", "REST API"],
        flow: ["Browser UI", "Fetch API", "REST API /exam-seats", "Database"],
        github: "",
        live: "",
        image: ""
    },
    {
        id: "ums",
        num: "02",
        icon: "fa-solid fa-building-columns",
        type: "JAVA APPLICATION",
        year: "UNIVERSITY PROJECT",
        title: "University Management System",
        intro: "A dashboard-based desktop application that organizes academic and administrative operations in one place.",
        details: "A centralized system to manage students, courses, attendance and reports through a Java Swing interface connected to MySQL via JDBC.",
        features: [
            ["fa-solid fa-user-graduate", "Student management"],
            ["fa-solid fa-book", "Course management"],
            ["fa-solid fa-calendar-check", "Attendance"],
            ["fa-solid fa-chart-column", "Reports"]
        ],
        more: [
            "Manage student and course records",
            "Track attendance",
            "Generate academic reports"
        ],
        tech: ["Java", "Java Swing", "AWT", "JDBC", "MySQL"],
        flow: ["Swing / AWT UI", "Java logic", "JDBC", "MySQL"],
        github: "",
        live: "",
        image: ""
    }
];

const codingProfiles = [
    {
        logo: "LC",
        name: "LeetCode",
        text: "Practising data structures, algorithms and problem solving.",
        url: "https://leetcode.com/u/AkashGuptaxa/",
        label: "CODING PLATFORM"
    },
    {
        logo: '<i class="fa-brands fa-github"></i>',
        name: "GitHub",
        text: "Explore my projects, code and development journey.",
        url: "https://github.com/akashgupta80",
        label: "CODE & PROJECTS"
    }
];


// ---------- small helpers ----------

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;


// ---------- build the sections from the data ----------

function renderSkills() {
    $("#skillsGrid").innerHTML = skills.map(group => `
        <article class="skill-card reveal">
            <div class="skill-icon"><i class="${group.icon}"></i></div>
            <h3>${group.group}</h3>
            <p>${group.desc}</p>
            <div class="chips">
                ${group.items.map(item => `<span><i class="${item[1]}"></i>${item[0]}</span>`).join("")}
            </div>
        </article>
    `).join("");
}

function renderProjects() {
    $("#projectsList").innerHTML = projects.map((project, index) => {
        // show the screenshot if there is one, otherwise the big icon
        const visual = project.image
            ? `<div class="project-visual has-img">
                   <img src="${project.image}" alt="${project.title} screenshot" loading="lazy">
               </div>`
            : `<div class="project-visual" aria-hidden="true">
                   <i class="${project.icon}"></i><b>${project.num}</b>
               </div>`;

        const liveButton = project.live
            ? `<a class="project-btn live" href="${project.live}" target="_blank" rel="noopener noreferrer">
                   <i class="fa-solid fa-rocket"></i> Live Demo
               </a>`
            : "";

        const codeButton = project.github
            ? `<a class="project-btn ghost" href="${project.github}" target="_blank" rel="noopener noreferrer">
                   <i class="fa-brands fa-github"></i> Code
               </a>`
            : "";

        return `
            <article class="project-card reveal${index % 2 ? " reverse" : ""}">
                <div class="project-content">
                    <div class="project-meta"><span>${project.type}</span><span>${project.year}</span></div>
                    <h3>${project.title}</h3>
                    <p class="project-intro">${project.intro}</p>
                    <div class="project-features">
                        ${project.features.map(f => `<div><i class="${f[0]}"></i><span>${f[1]}</span></div>`).join("")}
                    </div>
                    <div class="chips">${project.tech.map(t => `<span>${t}</span>`).join("")}</div>
                    <div class="project-actions">
                        <button type="button" class="project-btn" data-project="${project.id}">
                            Explore Project <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </button>
                        ${liveButton}
                        ${codeButton}
                    </div>
                </div>
                ${visual}
            </article>
        `;
    }).join("");
}

function renderCertificates() {
    $("#certGrid").innerHTML = certificates.map((cert, index) => `
        <article class="cert-card reveal" style="--brand: ${cert.brand}">
            <div class="cert-logo"><img src="${cert.logo}" alt="${cert.issuer} logo"></div>
            <h3>${cert.title}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
            <button type="button" class="cert-show" data-cert="${index}">
                <i class="fa-regular fa-eye"></i> Show
            </button>
        </article>
    `).join("");

    if (CREDLY_URL) {
        $("#certMore").innerHTML = `
            <a class="project-btn" href="${CREDLY_URL}" target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-medal"></i> View all on Credly
            </a>`;
    }
}

function renderCoding() {
    $("#codingGrid").innerHTML = codingProfiles.map(item => `
        <a class="coding-card reveal" href="${item.url}" target="_blank" rel="noopener noreferrer">
            <div class="coding-logo">${item.logo}</div>
            <span>${item.label}</span>
            <h3>${item.name}</h3>
            <p>${item.text}</p>
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
    `).join("");
}

function addResumeButton() {
    const buttons = $(".hero-buttons");
    if (!RESUME_URL || !buttons) return;

    buttons.insertAdjacentHTML("beforeend", `
        <a class="btn secondary-btn" href="${RESUME_URL}" download="Akash_Kumar_Resume.pdf">
            Resume <i class="fa-solid fa-download"></i>
        </a>
    `);
}

renderSkills();
renderProjects();
renderCertificates();
renderCoding();
addResumeButton();
$("#year").textContent = new Date().getFullYear();


// ---------- dark / light theme ----------

const themeBtn = $("#themeBtn");

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeBtn.innerHTML = `<i class="fa-solid fa-${theme === "dark" ? "sun" : "moon"}"></i>`;
    themeBtn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);

    // browser bar colour on phones
    $('meta[name="theme-color"]').content = theme === "dark" ? "#0b1020" : "#f5f7fb";

    try {
        localStorage.setItem("theme", theme);
    } catch (error) {
        // storage blocked, ignore
    }
}

let savedTheme = null;
try {
    savedTheme = localStorage.getItem("theme");
} catch (error) {
    // storage blocked, ignore
}

const systemTheme = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
setTheme(savedTheme || systemTheme);

themeBtn.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});


// ---------- mobile menu ----------

const navMenu = $("#navMenu");
const menuBtn = $("#menuBtn");

function setMenu(open) {
    navMenu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = `<i class="fa-solid fa-${open ? "xmark" : "bars"}"></i>`;
}

menuBtn.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
$$(".nav-link").forEach(link => link.addEventListener("click", () => setMenu(false)));


// ---------- navbar, back to top, progress bar ----------

const navbar = $("#navbar");
const backTop = $("#backTop");

const progressBar = document.createElement("div");
progressBar.className = "progress";
progressBar.setAttribute("aria-hidden", "true");
document.body.prepend(progressBar);

function onScroll() {
    navbar.classList.toggle("scrolled", scrollY > 20);
    backTop.classList.toggle("show", scrollY > 600);

    const page = document.documentElement;
    const scrollable = page.scrollHeight - page.clientHeight;
    progressBar.style.transform = `scaleX(${scrollable > 0 ? page.scrollTop / scrollable : 0})`;
}

addEventListener("scroll", onScroll, { passive: true });
onScroll();

backTop.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

// highlight the nav link of the section we are looking at
const navLinks = $$(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-45% 0px -50% 0px" });

$$("main section[id]").forEach(section => sectionObserver.observe(section));


// ---------- typing text in the hero ----------

const typingText = $("#typingText");
const typingWords = ["Java", "Spring Boot", "DSA", "AI/ML"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
    const word = typingWords[wordIndex];
    typingText.textContent = word.slice(0, charIndex);

    // finished typing the word, wait a bit and start deleting
    if (!deleting && charIndex === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
    }

    // finished deleting, go to the next word
    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
    }

    charIndex += deleting ? -1 : 1;
    setTimeout(typeLoop, deleting ? 50 : 90);
}

if (!reduceMotion) typeLoop();


// ---------- number counters ----------

function countUp(element) {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || "";

    if (reduceMotion) {
        element.textContent = target + suffix;
        return;
    }

    const startTime = performance.now();

    function step(now) {
        const progress = Math.min((now - startTime) / 1000, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // slows down at the end
        element.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}


// ---------- fade in when scrolled into view ----------

// small delay between cards in the same grid so they appear one by one
["#skillsGrid", "#certGrid", "#codingGrid"].forEach(selector => {
    $$(`${selector} .reveal`).forEach((card, i) => {
        card.style.transitionDelay = `${i * 90}ms`;
    });
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        $$("[data-count]", entry.target).forEach(countUp);
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.12 });

$$(".reveal").forEach(element => revealObserver.observe(element));


// ---------- project popup ----------

const projectModal = $("#projectModal");
let projectFocus = null; // remember what was focused so we can go back to it

function openProject(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;

    projectFocus = document.activeElement;

    $("#modalLabel").textContent = project.type;
    $("#modalTitle").textContent = project.title;
    $("#modalDescription").textContent = project.details;
    $("#modalTech").innerHTML = project.tech.map(t => `<span>${t}</span>`).join("");
    $("#modalFeatures").innerHTML = project.more.map(f => `<li>${f}</li>`).join("");
    $("#modalArchitecture").innerHTML = project.flow
        .map(step => `<span>${step}</span>`)
        .join('<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>');

    projectModal.classList.add("open");
    document.body.classList.add("lock");
    $(".modal-close", projectModal).focus();
}

function closeProject() {
    projectModal.classList.remove("open");
    document.body.classList.remove("lock");
    if (projectFocus) projectFocus.focus();
}


// ---------- certificate popup ----------

const certModal = $("#certModal");
let certFocus = null;

function openCert(index) {
    const cert = certificates[index];
    if (!cert) return;

    certFocus = document.activeElement;

    $("#certModalType").textContent = cert.type;
    $("#certModalTitle").textContent = cert.fullTitle || cert.title;
    $("#certModalMeta").textContent = [cert.issuer, cert.date, cert.detail].filter(Boolean).join(" · ");
    $("#certModalImage").src = cert.image;
    $("#certModalImage").alt = `${cert.fullTitle || cert.title} certificate`;

    const verifyLink = cert.url
        ? `<a class="project-btn" href="${cert.url}" target="_blank" rel="noopener noreferrer">
               Verify credential <i class="fa-solid fa-arrow-up-right-from-square"></i>
           </a>`
        : "";

    $("#certModalActions").innerHTML = `
        ${verifyLink}
        <a class="project-btn ghost" href="${cert.image}" target="_blank" rel="noopener noreferrer">
            Open full size <i class="fa-solid fa-expand"></i>
        </a>
    `;

    certModal.classList.add("open");
    document.body.classList.add("lock");
    $(".modal-close", certModal).focus();
}

function closeCert() {
    certModal.classList.remove("open");
    document.body.classList.remove("lock");
    if (certFocus) certFocus.focus();
}


// ---------- clicks and keyboard for both popups ----------

document.addEventListener("click", event => {
    const projectBtn = event.target.closest("[data-project]");
    if (projectBtn) openProject(projectBtn.dataset.project);
    if (event.target.closest("[data-close]")) closeProject();

    const certBtn = event.target.closest("[data-cert]");
    if (certBtn) openCert(Number(certBtn.dataset.cert));
    if (event.target.closest("[data-close-cert]")) closeCert();
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (projectModal.classList.contains("open")) closeProject();
    if (certModal.classList.contains("open")) closeCert();
});


// ---------- extra effects (decorations in the hero) ----------

const hero = $("#home");
const heroArt = $(".hero-art");

function makeDiv(className) {
    const div = document.createElement("div");
    div.className = className;
    div.setAttribute("aria-hidden", "true");
    return div;
}

// background grid
hero.prepend(makeDiv("hero-grid"));

// two rotating rings behind the AK card
if (heroArt) {
    heroArt.prepend(makeDiv("orbit o2"), makeDiv("orbit o1"));

    // each floating card moves a different amount with the mouse
    const depths = [26, -20, 32];
    $$(".floating-card", heroArt).forEach((card, i) => {
        card.style.setProperty("--d", `${depths[i]}px`);
    });
}

// scrolling technology strip under the hero
const marqueeWords = ["Java", "Spring Boot", "MySQL", "Python", "DSA", "REST APIs", "JDBC", "AI/ML", "Git & GitHub", "JavaScript"];
const marqueeGroup = `<div>${marqueeWords.map(word => `<span>${word}</span>`).join("")}</div>`;

const marquee = makeDiv("marquee");
// the group is repeated twice so the loop has no gap
marquee.innerHTML = `<div class="marquee-track">${marqueeGroup}${marqueeGroup}</div>`;
hero.after(marquee);


// ---------- mouse effects (desktop only) ----------

if (!reduceMotion && hasMouse) {

    // soft glow that follows the cursor
    const glow = makeDiv("cursor-glow");
    document.body.append(glow);

    let mouseX = innerWidth / 2;
    let mouseY = innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    addEventListener("pointermove", event => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    }, { passive: true });

    function moveGlow() {
        // move 12% of the distance each frame, so it follows smoothly
        glowX += (mouseX - glowX) * 0.12;
        glowY += (mouseY - glowY) * 0.12;
        glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
        requestAnimationFrame(moveGlow);
    }
    moveGlow();

    // tilt the AK card towards the mouse
    if (heroArt) {
        hero.addEventListener("pointermove", event => {
            const box = hero.getBoundingClientRect();
            heroArt.style.setProperty("--px", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
            heroArt.style.setProperty("--py", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
        });

        hero.addEventListener("pointerleave", () => {
            heroArt.style.setProperty("--px", 0);
            heroArt.style.setProperty("--py", 0);
        });
    }
    const spotlightCards = ".skill-card, .project-card, .timeline-content, .stat-box, .coding-card, .cert-card, .contact-links a";
    const magneticItems = ".btn, .project-btn, .hero-socials a";
    let activeMagnet = null;

    document.addEventListener("pointermove", event => {
        const card = event.target.closest(spotlightCards);
        if (card) {
            const box = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${event.clientX - box.left}px`);
            card.style.setProperty("--my", `${event.clientY - box.top}px`);
        }

        
        const magnet = event.target.closest(magneticItems);
        if (activeMagnet && activeMagnet !== magnet) {
            activeMagnet.style.translate = "";
        }
        activeMagnet = magnet;

        if (magnet) {
            const box = magnet.getBoundingClientRect();
            const moveX = (event.clientX - box.left - box.width / 2) * 0.22;
            const moveY = (event.clientY - box.top - box.height / 2) * 0.3;
            magnet.style.translate = `${moveX}px ${moveY}px`;
        }
    }, { passive: true });
}