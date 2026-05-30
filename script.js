// ─── CUSTOM CURSOR ────────────────────────────────────────
const dot  = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

window.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .service-card, .project-card, .skill-tag-item, .info-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        ring.style.width  = '50px';
        ring.style.height = '50px';
        ring.style.opacity = '1';
        ring.style.borderColor = '#ff2233';
    });
    el.addEventListener('mouseleave', () => {
        ring.style.width  = '32px';
        ring.style.height = '32px';
        ring.style.opacity = '0.6';
        ring.style.borderColor = '#ff2233';
    });
});

// ─── TYPING EFFECT ────────────────────────────────────────
const phrases = [
    'Web Developer',
    'UI/UX Designer',
    '3D Blender Artist',
    'Frontend Engineer',
    'Creative Coder'
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
    const phrase = phrases[phraseIdx];
    if (isDeleting) {
        typingEl.textContent = phrase.slice(0, --charIdx);
    } else {
        typingEl.textContent = phrase.slice(0, ++charIdx);
    }
    let delay = isDeleting ? 60 : 100;
    if (!isDeleting && charIdx === phrase.length) {
        delay = 1800;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
        delay = 400;
    }
    setTimeout(type, delay);
}
type();

// ─── NAVBAR ACTIVE + SCROLL ───────────────────────────────
const navItems   = document.querySelectorAll('.nav-item');
const sections   = document.querySelectorAll('section, header');
const navbar     = document.querySelector('.navbar');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
    });
});

window.addEventListener('scroll', () => {
    // Navbar shadow on scroll
    navbar.style.boxShadow = window.scrollY > 50
        ? '0 4px 30px rgba(0,0,0,0.5)'
        : 'none';

    // Active section highlight
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === '#' + current);
    });
});

// ─── HAMBURGER MENU ───────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ─── SCROLL REVEAL ────────────────────────────────────────
const revealEls = document.querySelectorAll(
    '.service-card, .project-card, .info-card, .skill-row, .timeline-card, .about-text, .contact-info, .contact-form'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ─── SKILL BARS (animate on scroll) ──────────────────────
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width + '%';
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });
skillFills.forEach(fill => skillObserver.observe(fill));

// ─── COUNTER ANIMATION ────────────────────────────────────
const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.dataset.target;
            let count = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
                count = Math.min(count + step, target);
                entry.target.textContent = count;
                if (count >= target) clearInterval(timer);
            }, 40);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
statNums.forEach(el => counterObserver.observe(el));

// ─── PROJECT FILTER ───────────────────────────────────────
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.style.display = match ? '' : 'none';
            if (match) {
                card.style.animation = 'fadeIn 0.4s ease';
            }
        });
    });
});

// ─── CONTACT FORM (Formspree) ─────────────────────────────
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<span>SENDING...</span>';
    btn.disabled  = true;

    const data = new FormData(form);
    try {
        const res = await fetch(form.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
            formSuccess.classList.add('show');
            form.reset();
            setTimeout(() => formSuccess.classList.remove('show'), 5000);
        } else {
            alert('Oops! Something went wrong. Please try again.');
        }
    } catch {
        alert('Network error. Please check your connection.');
    }
    btn.innerHTML = '<span>SEND MESSAGE</span><span class="btn-arrow">→</span>';
    btn.disabled  = false;
});

// ─── FLOATING CARD HOVER GLOW ────────────────────────────
document.querySelectorAll('.floating-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.style.borderColor = '#ff2233');
    card.addEventListener('mouseleave', () => card.style.borderColor = 'rgba(255,255,255,0.05)');
});

console.log('[KEEN] // Portfolio system online.');
