/**
 * 社長の社会科見学 LP - JavaScript
 * スクロールアニメーション、ヘッダー制御、パーティクルエフェクト
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initScrollReveal();
    initFixedCTA();
    initParticles();
});

/**
 * ヘッダーのスクロール制御
 */
function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    let lastScroll = 0;
    const threshold = 80;

    function onScroll() {
        const currentScroll = window.scrollY;
        if (currentScroll > threshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/**
 * スクロールリビール（IntersectionObserver）
 */
function initScrollReveal() {
    // 対象となる要素にrevealクラスを自動付与
    const selectors = [
        '.intro-question',
        '.intro-text',
        '.intro-highlight',
        '.award-card',
        '.day-block',
        '.timeline-item',
        '.detail-item',
        '.cta-inner'
    ];

    selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${index * 0.1}s`;
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

/**
 * 固定CTAボタンの表示制御
 */
function initFixedCTA() {
    const fixedCTA = document.getElementById('fixed-cta');
    if (!fixedCTA) return;

    const heroSection = document.getElementById('hero');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                fixedCTA.classList.add('visible');
            } else {
                fixedCTA.classList.remove('visible');
            }
        });
    }, {
        threshold: 0
    });

    if (heroSection) {
        observer.observe(heroSection);
    }
}

/**
 * ヒーロー背景のパーティクルエフェクト
 */
function initParticles() {
    const container = document.getElementById('hero-particles');
    if (!container) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 8 + 6;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.15 + 0.05;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            background: radial-gradient(circle, rgba(196, 162, 78, ${opacity}), transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
        `;

        container.appendChild(particle);
    }

    // パーティクルアニメーションのCSS追加
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            25% {
                transform: translate(${randomRange(-30, 30)}px, ${randomRange(-30, 30)}px) scale(1.3);
                opacity: 0.6;
            }
            50% {
                transform: translate(${randomRange(-20, 20)}px, ${randomRange(-40, 10)}px) scale(0.8);
                opacity: 1;
            }
            75% {
                transform: translate(${randomRange(-30, 30)}px, ${randomRange(-20, 20)}px) scale(1.1);
                opacity: 0.7;
            }
        }
    `;
    document.head.appendChild(style);
}

function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * スムーズスクロール（アンカーリンク）
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
