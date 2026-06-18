// ===========================================================
// PORTFOLIO SCRIPT — Cloud & Cyber Security Premium Portfolio
// (Adapted for Aswin R - Dark Blue Theme)
// ===========================================================
gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// -----------------------------------------------------------
// 1. CINEMATIC BOOT LOADER
// -----------------------------------------------------------
function initLoader() {
    const loader      = document.getElementById('loader');
    const termText    = document.getElementById('terminal-text');
    const bar         = document.querySelector('.progress-bar');
    const pct         = document.querySelector('.progress-text');
    const skip        = document.getElementById('skip-loader');
    const main        = document.getElementById('main-content');

    const launch = () => {
        loader.style.display = 'none';
        document.body.classList.remove('loading');
        gsap.to(main, { autoAlpha: 1, duration: 0.6 });
        initGSAP();
    };

    if (prefersReducedMotion) { launch(); return; }

    const lines = [
        "Initializing Secure Environment...",
        "Loading Network Defense nodes...",
        "Establishing Zero Trust Architecture...",
        "Bypassing proxy firewalls........[OK]",
        "Security Validation Complete ✓",
        "Welcome, Aswin R."
    ];

    const tl = gsap.timeline({ onComplete: () => {
        gsap.to(loader, { yPercent: -100, duration: 1.2, ease: "power4.inOut", onComplete: launch });
    }});

    let t = 0;
    lines.forEach(line => {
        tl.call(() => {
            const p = document.createElement('div');
            p.className = 'terminal-line';
            p.textContent = `> ${line}`;
            termText.appendChild(p);
            termText.scrollTop = termText.scrollHeight;
        }, null, t);
        t += 0.5;
    });

    tl.to(bar,  { width: "100%", duration: lines.length * 0.5, ease: "power2.inOut" }, 0);
    tl.to({ v: 0 }, { v: 100, duration: lines.length * 0.5, ease: "power2.inOut",
        onUpdate: function () { pct.textContent = Math.round(this.targets()[0].v) + '%'; }
    }, 0);

    const doSkip = () => { tl.kill(); launch(); };
    skip.addEventListener('click', doSkip);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && document.body.classList.contains('loading')) doSkip();
    });

    initCanvas();
    initCursor();
}

// -----------------------------------------------------------
// 2. CUSTOM CURSOR + MAGNETIC BUTTONS
// -----------------------------------------------------------
function initCursor() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const ring = document.querySelector('.cursor-ring');
    const dot  = document.querySelector('.cursor-dot');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        gsap.set(dot, { x: mx, y: my });
    });
    gsap.ticker.add(() => {
        rx += (mx - rx) * 0.14;
        ry += (my - ry) * 0.14;
        gsap.set(ring, { x: rx, y: ry });
    });

    document.querySelectorAll('a, button, .hover-glow').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });

    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const r = btn.getBoundingClientRect();
            const s = +btn.dataset.strength || 20;
            gsap.to(btn, { x: (e.clientX - r.left - r.width/2) / r.width * s,
                           y: (e.clientY - r.top - r.height/2) / r.height * s,
                           duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener('mouseleave', () =>
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.3)" }));
    });

    document.querySelectorAll('.hover-glow').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
        });
    });
}

// -----------------------------------------------------------
// 3. CANVAS PARTICLE BACKGROUND (Updated to Blue Theme)
// -----------------------------------------------------------
function initCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    const resize = () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; };
    window.addEventListener('resize', resize); resize();

    class P {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W; this.y = Math.random() * H;
            this.vx = (Math.random() - .5) * .4; this.vy = (Math.random() - .5) * .4;
            this.r = Math.random() * 1.5 + .5;
        }
        tick() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > W) this.vx *= -1;
            if (this.y < 0 || this.y > H) this.vy *= -1;
            ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(56, 189, 248, 0.45)'; // Sky Blue
            ctx.fill();
        }
    }

    for (let i = 0; i < 70; i++) particles.push(new P());

    const draw = () => {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => p.tick());
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const d  = Math.sqrt(dx*dx + dy*dy);
                if (d < 140) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(14, 165, 233,${.18 - d/900})`; // Cyan
                    ctx.lineWidth = .5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    };
    if (!prefersReducedMotion) draw();
}

// -----------------------------------------------------------
// 4.  MAIN GSAP ANIMATIONS
// -----------------------------------------------------------
function initGSAP() {
    if (prefersReducedMotion) return;

    // Navbar
    gsap.from('.navbar', { y: -100, opacity: 0, duration: 1, ease: 'power3.out' });

    // Hero stagger
    gsap.from('.hero-content .greeting, .hero-content .name, .hero-content .role, .hero-content .tagline, .hero-content .cta-buttons, .hero-content .social-icons', {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.2, ease: 'power3.out'
    });
    gsap.from('.avatar-placeholder', { scale: 0.5, opacity: 0, rotationY: 180, duration: 1.5, ease: 'back.out(1.5)' });
    gsap.from('.orbiting-ring',       { opacity: 0, scale: 0, stagger: 0.2, duration: 1 });
    gsap.to('.avatar-container',      { y: -15, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 });

    // Hero mouse parallax
    document.addEventListener('mousemove', e => {
        const x = (innerWidth / 2 - e.pageX) / 40;
        const y = (innerHeight / 2 - e.pageY) / 40;
        gsap.to('.hero-image', { x, y, duration: 1, ease: 'power2.out' });
    });

    // 3D tilt for all 3d-wrap containers
    document.querySelectorAll('.3d-wrap').forEach(wrap => {
        const el = wrap.querySelector('.3d-element') || wrap;
        wrap.addEventListener('mousemove', e => {
            const r = wrap.getBoundingClientRect();
            const rx = ((e.clientY - r.top  - r.height/2) / r.height) * -12;
            const ry = ((e.clientX - r.left - r.width /2) / r.width ) * 12;
            gsap.to(el, { rotateX: rx, rotateY: ry, duration: 0.35, ease: 'power2.out' });
        });
        wrap.addEventListener('mouseleave', () =>
            gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' }));
    });

    // Section reveals
    const reveals = [
        { id: '#about',    el: '.about-content',   y: 50 },
        { id: '#skills',   el: '.skill-category',  y: 50, stagger: 0.15 },
        { id: '#projects', el: '.project-card',    y: 80, stagger: 0.2  },
    ];
    reveals.forEach(s => gsap.from(s.el, {
        scrollTrigger: { trigger: s.id, start: 'top 80%', once: true },
        y: s.y, opacity: 0, duration: 0.8, stagger: s.stagger || 0, ease: 'power3.out'
    }));

    // Contact
    const cTl = gsap.timeline({ scrollTrigger: { trigger: '#contact', start: 'top 80%', once: true } });
    cTl.from('.contact-desc',          { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' })
       .from('.contact-item',          { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
       .from('.contact-container .btn',{ scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.2');

    gsap.from('footer', { scrollTrigger: { trigger: 'footer', start: 'top 95%', once: true }, opacity: 0, duration: 1 });

    initEducationTimeline();
    initCertRoadmap();
}

// -----------------------------------------------------------
// 5.  EDUCATION — SCROLL-DRIVEN WAYPOINT TIMELINE
// -----------------------------------------------------------
function initEducationTimeline() {
    const section   = document.getElementById('education');
    const pathGlow  = document.getElementById('edu-path-glow');
    const waypoint  = document.getElementById('edu-waypoint');
    const totalDash = 560;

    if (!section || !pathGlow || !waypoint) return;

    // Adjusted for 1 Education Card
    const cards = [
        document.getElementById('edu-card-0')
    ];
    const dots      = document.querySelectorAll('.edu-dot');
    const activated = new Set();

    cards.forEach(c => { if (c) gsap.set(c, { opacity: 0, y: 40, scale: 0.95 }); });

    const milestones = [
        { progress: 0.20, cardId: 'edu-card-0', dotIdx: 0 }
    ];

    gsap.set(waypoint, { opacity: 1 });

    ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        end: 'bottom 20%',
        scrub: 0.6,
        onUpdate(self) {
            const p = Math.max(0, Math.min(1, self.progress));

            pathGlow.setAttribute('stroke-dashoffset', Math.max(0, totalDash - totalDash * p));

            const svgY = 20 + 560 * p;
            waypoint.setAttribute('cy', svgY);

            milestones.forEach(m => {
                if (p >= m.progress && !activated.has(m.cardId)) {
                    activated.add(m.cardId);
                    activateEduCard(m.cardId, m.dotIdx, dots);
                }
                if (p < m.progress - 0.08 && activated.has(m.cardId)) {
                    activated.delete(m.cardId);
                    deactivateEduCard(m.cardId, m.dotIdx, dots);
                }
            });
        },
        onLeave()    { cards.forEach(c => { if (c) gsap.set(c, { opacity: 1, y: 0, scale: 1 }); }); },
        onLeaveBack(){ cards.forEach(c => { if (c) gsap.set(c, { opacity: 0, y: 40, scale: 0.95 }); }); },
    });
}

function activateEduCard(cardId, dotIdx, dots) {
    const card = document.getElementById(cardId);
    const dot  = dots[dotIdx];
    if (!card || !dot) return;

    gsap.to(dot, { attr: { fill: '#1d4ed8', r: 10 }, filter: 'url(#glow-filter)', duration: 0.4, ease: 'back.out(2)' });

    gsap.fromTo(card,
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }
    );

    const pulse = card.querySelector('.verify-pulse');
    if (pulse) { pulse.classList.add('active'); }

    // Updated glow to blue
    gsap.fromTo(card, { boxShadow: '0 0 0px rgba(29, 78, 216, 0)' },
        { boxShadow: '0 0 30px rgba(29, 78, 216, 0.5)', duration: 0.4, yoyo: true, repeat: 1 });
}

function deactivateEduCard(cardId, dotIdx, dots) {
    const card = document.getElementById(cardId);
    const dot  = dots[dotIdx];
    if (!card || !dot) return;

    gsap.to(dot, { attr: { fill: 'rgba(255,255,255,0.1)', r: 7 }, duration: 0.3 });
    gsap.to(card, { y: 40, opacity: 0, scale: 0.95, duration: 0.4, ease: 'power2.in' });

    const pulse = card.querySelector('.verify-pulse');
    if (pulse) { pulse.classList.remove('active'); }
}

// -----------------------------------------------------------
// 6.  CERTIFICATIONS — CURVED SVG ROADMAP
// -----------------------------------------------------------
function initCertRoadmap() {
    const section   = document.getElementById('certifications');
    const pathGlow  = document.getElementById('cert-path-glow');
    const waypoint  = document.getElementById('cert-waypoint');
    const certPath  = document.getElementById('cert-path-bg');
    const totalDash = 1200;

    if (!section || !pathGlow || !waypoint || !certPath) return;

    const pathLen = certPath.getTotalLength ? certPath.getTotalLength() : totalDash;

    // Adjusted for 3 Certification Cards
    const cardIds = ['cert-card-0', 'cert-card-1', 'cert-card-2'];
    const allCards = cardIds.map(id => {
        const wrap = document.getElementById(id);
        return wrap ? wrap.querySelector('.cert-item') : null;
    });

    allCards.forEach(c => { if (c) gsap.set(c, { opacity: 0, y: 50, scale: 0.92 }); });

    const milestones = [
        { progress: 0.10, cardId: 'cert-card-0', dotIdx: 0 },
        { progress: 0.45, cardId: 'cert-card-1', dotIdx: 1 },
        { progress: 0.80, cardId: 'cert-card-2', dotIdx: 2 }
    ];
    const dots = document.querySelectorAll('.cert-dot');
    const activated = new Set();

    gsap.set(waypoint, { opacity: 1 });

    ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        end: 'bottom 15%',
        scrub: 0.8,
        onUpdate(self) {
            const p = Math.max(0, Math.min(1, self.progress));

            pathGlow.setAttribute('stroke-dashoffset', Math.max(0, totalDash - totalDash * p));

            if (certPath.getTotalLength) {
                const pt = certPath.getPointAtLength(pathLen * p);
                waypoint.setAttribute('cx', pt.x);
                waypoint.setAttribute('cy', pt.y);
            }

            milestones.forEach(m => {
                if (p >= m.progress && !activated.has(m.cardId)) {
                    activated.add(m.cardId);
                    activateCertCard(m.cardId, m.dotIdx, dots);
                }
                if (p < m.progress - 0.08 && activated.has(m.cardId)) {
                    activated.delete(m.cardId);
                    deactivateCertCard(m.cardId, m.dotIdx, dots);
                }
            });
        },
        onLeave()    { allCards.forEach(c => { if (c) gsap.set(c, { opacity: 1, y: 0, scale: 1 }); }); },
        onLeaveBack(){ allCards.forEach(c => { if (c) gsap.set(c, { opacity: 0, y: 50, scale: 0.92 }); }); },
    });
}

function activateCertCard(cardId, dotIdx, dots) {
    const wrap = document.getElementById(cardId);
    const card = wrap ? wrap.querySelector('.cert-item') : null;
    const dot  = dots[dotIdx];
    if (!card) return;

    if (dot) {
        gsap.to(dot, { attr: { fill: '#0ea5e9', r: 9 }, duration: 0.4, ease: 'back.out(2)' });
    }

    gsap.fromTo(card,
        { y: 50, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
    );

    // Updated glow to blue
    gsap.fromTo(card,
        { boxShadow: '0 0 0px rgba(14, 165, 233, 0)' },
        { boxShadow: '0 0 35px rgba(14, 165, 233, 0.6)', duration: 0.4, yoyo: true, repeat: 1 }
    );

    const icon = card.querySelector('.cert-icon i');
    if (icon) gsap.fromTo(icon, { rotationY: 90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 0.5, ease: 'back.out(2)', delay: 0.15 });

    const pulse = card.querySelector('.verify-pulse');
    if (pulse) pulse.classList.add('active');
}

function deactivateCertCard(cardId, dotIdx, dots) {
    const wrap = document.getElementById(cardId);
    const card = wrap ? wrap.querySelector('.cert-item') : null;
    const dot  = dots[dotIdx];

    if (dot) gsap.to(dot, { attr: { fill: 'rgba(255,255,255,0.08)', r: 6 }, duration: 0.3 });
    if (card) {
        gsap.to(card, { y: 50, opacity: 0, scale: 0.92, duration: 0.4, ease: 'power2.in' });
        const pulse = card.querySelector('.verify-pulse');
        if (pulse) pulse.classList.remove('active');
    }
}

// -----------------------------------------------------------
// NAVBAR SCROLL
// -----------------------------------------------------------
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 50));

// -----------------------------------------------------------
// MOBILE MENU
// -----------------------------------------------------------
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const i = hamburger.querySelector('i');
    i.classList.toggle('fa-bars'); i.classList.toggle('fa-times');
});
document.querySelectorAll('.nav-links li').forEach(l =>
    l.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const i = hamburger.querySelector('i');
        i.classList.remove('fa-times'); i.classList.add('fa-bars');
    })
);

// -----------------------------------------------------------
// BOOT
// -----------------------------------------------------------
window.addEventListener('load', initLoader);