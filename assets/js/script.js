document.addEventListener('DOMContentLoaded', () => {
    const getScriptBtn = document.getElementById('getScriptBtn');
    const tooltip = document.getElementById('tooltip');

    getScriptBtn.addEventListener('mouseenter', () => {
        tooltip.classList.add('show');
    });

    getScriptBtn.addEventListener('mouseleave', () => {
        tooltip.classList.remove('show');
    });

    createParticles();

    animateOnScroll();

    addInteractiveGlow();
});

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const startX = Math.random() * window.innerWidth;
        const duration = 10 + Math.random() * 20;
        const delay = Math.random() * 10;
        const size = 1 + Math.random() * 3;

        particle.style.left = startX + 'px';
        particle.style.bottom = '-10px';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';

        particlesContainer.appendChild(particle);
    }
}

function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const teamMembers = document.querySelectorAll('.team-member');
    const featureItems = document.querySelectorAll('.feature-item');

    [...teamMembers, ...featureItems].forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(el);
    });
}

function addInteractiveGlow() {
    const aboutCard = document.querySelector('.about-card');
    const cardGlow = document.querySelector('.card-glow');

    aboutCard.addEventListener('mousemove', (e) => {
        const rect = aboutCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        cardGlow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(230, 230, 250, 0.15) 0%, transparent 50%)`;
    });
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(230, 230, 250, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
