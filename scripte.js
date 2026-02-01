   let isArabic = true;
        let isDark = true;

        const themeBtn = document.getElementById('themeBtn');
        const langBtn = document.getElementById('langBtn');
        const mobileBtn = document.getElementById('mobileBtn');
        const navLinks = document.getElementById('navLinks');
        const body = document.body;
        const html = document.documentElement;

        // Theme Toggle - Fixed
        themeBtn.addEventListener('click', () => {
            isDark = !isDark;
            
            if (isDark) {
                body.setAttribute('data-theme', 'dark');
                themeBtn.textContent = '🌙';
            } else {
                body.setAttribute('data-theme', 'light');
                themeBtn.textContent = '☀️';
            }

            // Add pulse effect
            themeBtn.style.animation = 'none';
            setTimeout(() => {
                themeBtn.style.animation = '';
            }, 10);
        });

        // Language Toggle - Fixed
        langBtn.addEventListener('click', () => {
            isArabic = !isArabic;
            
            if (isArabic) {
                html.setAttribute('lang', 'ar');
                html.setAttribute('dir', 'rtl');
                langBtn.textContent = '🌐';
            } else {
                html.setAttribute('lang', 'en');
                html.setAttribute('dir', 'ltr');
                langBtn.textContent = 'عربي';
            }
            
            updateAllTexts();
        });

        // Mobile Menu Toggle
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.textContent = navLinks.classList.contains('active') ? '✕' : '⚡';
            
            // Rotate button
            mobileBtn.style.transform = navLinks.classList.contains('active') ? 
                'scale(1.15) rotate(180deg)' : 'scale(1.15) rotate(0deg)';
        });

        // Update texts - Fixed to include all elements
        function updateAllTexts() {
            const elements = document.querySelectorAll('[data-ar][data-en]');
            elements.forEach(element => {
                element.textContent = isArabic ? 
                    element.getAttribute('data-ar') : 
                    element.getAttribute('data-en');
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navigation') && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileBtn.textContent = '⚡';
                mobileBtn.style.transform = 'scale(1.15) rotate(0deg)';
            }
        });

        // Add cyberpunk glitch effect on logo click
        const logo = document.querySelector('.logo');
        logo.addEventListener('click', () => {
            logo.style.animation = 'none';
            logo.style.textShadow = `
                2px 0 var(--accent-pink),
                -2px 0 var(--accent-cyan),
                0 2px var(--accent-purple),
                0 -2px var(--accent-orange)
            `;
            
            setTimeout(() => {
                logo.style.textShadow = 'none';
            }, 200);
        });

        // Particle system
        function createParticle() {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = ['#ff0080', '#00ffff', '#8000ff', '#ff6600'][Math.floor(Math.random() * 4)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '999';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = window.innerHeight + 'px';
            particle.style.opacity = '0.7';
            
            document.body.appendChild(particle);
            
            const animation = particle.animate([
                { transform: 'translateY(0px) scale(1)', opacity: 0.7 },
                { transform: `translateY(-${window.innerHeight + 100}px) scale(0)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'linear'
            });
            
            animation.onfinish = () => particle.remove();
        }

        // Create particles periodically
        setInterval(createParticle, 300);