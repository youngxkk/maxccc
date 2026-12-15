document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.invisilabI18n || {};
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    // Keep content visible if scripting or observation isn't available.
    if (!motion.matches && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            let batchIndex = 0;
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target;
                const delay = Math.min(batchIndex++, 5) * 55;
                el.style.transitionDelay = delay ? delay + 'ms' : '';
                el.classList.remove('entry-pending');
                observer.unobserve(el);
                window.setTimeout(() => { el.style.transitionDelay = ''; }, delay + 700);
            }
        }, { rootMargin: '0px 0px -30px 0px', threshold: 0.04 });

        document.querySelectorAll('.fade-up-entry').forEach(el => {
            el.classList.add('entry-pending');
            observer.observe(el);
        });
    }

    // --- Internationalization (i18n) ---
    const translations = i18n.shared || {};

    function applyLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const message = translations[lang]?.[key];
            if (message) el.innerHTML = message;
        });
        document.documentElement.lang = lang;
        i18n.preference('lang', lang);
    }

    if (!document.documentElement.dataset.localePage) {
        applyLanguage(i18n.getLang());
        document.querySelectorAll('.lang-dropdown button[data-lang]').forEach(button => {
            button.addEventListener('click', () => applyLanguage(button.dataset.lang));
        });
    }

    // Theme Logic (Persisted)
    const themeBtn = document.querySelector('.theme-toggle');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');

    if (!themeBtn || !sunIcon || !moonIcon) return;
    const savedTheme = i18n.preference('theme');
    let currentTheme = savedTheme || 'dark';

    function applyTheme(theme) {
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
            themeBtn.setAttribute('aria-pressed', 'true');
        } else {
            document.documentElement.removeAttribute('data-theme');
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
            themeBtn.setAttribute('aria-pressed', 'false');
        }
    }

    applyTheme(currentTheme);

    themeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(currentTheme);
        i18n.preference('theme', currentTheme);
    });

    const glow = document.querySelector('.mouse-glow');
    const cards = document.querySelectorAll('.card, .card-horizontal');
    if ((!glow && !cards.length) || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
    function updateGlow() {
        frame = 0;
        if (!glow || motion.matches) return;
        x += (targetX - x) * 0.1;
        y += (targetY - y) * 0.1;
        glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        if (Math.hypot(targetX - x, targetY - y) > 0.5) frame = requestAnimationFrame(updateGlow);
    }
    if (glow) window.addEventListener('mousemove', event => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!frame && !motion.matches) frame = requestAnimationFrame(updateGlow);
    });
    cards.forEach(card => card.addEventListener('mousemove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--mouse-y', (event.clientY - rect.top) + 'px');
    }));
});
