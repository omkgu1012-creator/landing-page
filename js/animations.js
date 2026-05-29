// Advanced Animation Effects

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const scrollPosition = window.scrollY;
            const elementOffset = element.offsetTop;
            const distance = scrollPosition - elementOffset;
            element.style.transform = `translateY(${distance * 0.5}px)`;
        });
    });
}

initParallax();

// Text Animation Effect
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Animated Counter
function animateCounter(element, target, duration = 2000) {
    const startNumber = 0;
    const increment = target / (duration / 16);
    let current = startNumber;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Glitch Effect on Hover
function initGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(element => {
        const originalText = element.textContent;
        
        element.addEventListener('mouseenter', () => {
            let glitchText = originalText;
            let iterations = 0;
            
            const glitchInterval = setInterval(() => {
                glitchText = originalText
                    .split('')
                    .map((char, index) => {
                        if (Math.random() > 0.8) {
                            return String.fromCharCode(33 + Math.random() * 94);
                        }
                        return char;
                    })
                    .join('');
                
                element.textContent = glitchText;
                iterations++;
                
                if (iterations > 10) {
                    clearInterval(glitchInterval);
                    element.textContent = originalText;
                }
            }, 50);
        });
    });
}

initGlitchEffect();

// Scroll Reveal Animation
function initScrollReveal() {
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const revealOnScroll = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealOnScroll.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    document.querySelectorAll('.feature-card, .service-item, .team-member').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        revealOnScroll.observe(element);
    });
}

initScrollReveal();

// Cursor Effect
function initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);
    
    const style = document.createElement('style');
    style.textContent = `
        .cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #00ff41;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            box-shadow: 0 0 10px rgba(0, 255, 65, 0.5);
            opacity: 0;
            transition: opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
}

// Only initialize cursor effect on non-touch devices
if (!('ontouchstart' in window)) {
    initCursorEffect();
}

// Matrix Rain Effect (optional)
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrixRain';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        opacity: 0.05;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        body {
            position: relative;
        }
        body > *:not(#matrixRain) {
            position: relative;
            z-index: 1;
        }
    `;
    document.head.appendChild(style);
    document.body.insertBefore(canvas, document.body.firstChild);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 20;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(0);
    
    function draw() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const char = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 50);
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Uncomment to enable matrix rain:
// createMatrixRain();

// Wave Animation
function initWaveAnimation() {
    const waveElements = document.querySelectorAll('[data-wave]');
    
    waveElements.forEach(element => {
        const waves = document.createElement('svg');
        waves.innerHTML = `
            <style>
                .wave { animation: wave 3s ease-in-out infinite; }
                @keyframes wave {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
            </style>
            <path class="wave" d="M0,0 Q10,10 20,0 T40,0" stroke="#00ff41" fill="none" stroke-width="2"/>
        `;
        waves.style.width = '100%';
        waves.style.height = '50px';
        element.appendChild(waves);
    });
}

initWaveAnimation();

// Particle Effect on Click
function initClickParticles() {
    document.addEventListener('click', (e) => {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 10px;
            height: 10px;
            background: #00ff41;
            border-radius: 50%;
            pointer-events: none;
            box-shadow: 0 0 10px #00ff41;
            animation: particleFloat 1s ease-out forwards;
            z-index: 10000;
        `;
        
        const style = document.createElement('style');
        if (!document.getElementById('particleStyle')) {
            style.id = 'particleStyle';
            style.textContent = `
                @keyframes particleFloat {
                    0% {
                        transform: translate(0, 0);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(${Math.cos(Math.random() * Math.PI * 2) * 50}px, ${Math.sin(Math.random() * Math.PI * 2) * 50 - 100}px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    });
}

initClickParticles();