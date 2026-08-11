document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Custom Smooth Scrolling Engine ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const startPosition = window.scrollY;
            const distance = targetPosition - startPosition;
            const duration = 1000; 
            let start = null;

            function ease(t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t*t + b;
                t -= 2;
                return c/2*(t*t*t + 2) + b;
            }

            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const run = ease(timeElapsed, startPosition, distance, duration);
                
                window.scrollTo(0, run);
                
                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                }
            }
            requestAnimationFrame(animation);
        });
    });

    // --- 2. Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 3. Mobile Menu Toggle & Scroll Lock ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');
    const body = document.body;

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            mobileMenu.classList.toggle('active');
            body.classList.toggle('no-scroll');
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                mobileMenu.classList.remove('active');
                body.classList.remove('no-scroll');
            });
        });
    }

    // --- 4. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        root: null,
        threshold: 0.1, 
        rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 5. Premium 3D Tilt Effect (Desktop Only) ---
    const tiltElements = document.querySelectorAll('[data-tilt]');
    const isTouchDevice = (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));

    if (!isTouchDevice) {
        tiltElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;
                
                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                element.style.transition = 'transform 0.1s ease';
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                element.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
            });
        });
    }

    // ==========================================
    // 6. ADVANCED CANVAS BACKGROUND ANIMATION
    // (Network Nodes + Shooting Light Rays)
    // ==========================================
    const canvas = document.getElementById('cyber-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let networkParticles = [];
        let rayParticles = [];

        // Colors based on your theme
        const colorCyan = 'rgba(0, 245, 212, '; 
        const colorPurple = 'rgba(123, 44, 191, ';
        const colorBlue = 'rgba(26, 115, 232, ';

        function initCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            networkParticles = [];
            rayParticles = [];
            
            // Limit particles on mobile for performance
            const isMobile = width < 768;
            const networkCount = isMobile ? 30 : 70;
            const rayCount = isMobile ? 15 : 30;

            // Create Network Nodes
            for (let i = 0; i < networkCount; i++) {
                networkParticles.push(new NetworkNode());
            }

            // Create Shooting Rays
            for (let i = 0; i < rayCount; i++) {
                rayParticles.push(new ShootingRay());
            }
        }

        class NetworkNode {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 2 + 1;
                this.color = Math.random() > 0.5 ? colorCyan : colorPurple;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color + '0.8)';
                ctx.fill();
            }
        }

        class ShootingRay {
            constructor() {
                this.reset();
                this.y = Math.random() * height; 
            }
            reset() {
                this.x = Math.random() * width;
                this.y = height + 10; 
                this.length = Math.random() * 80 + 20;
                this.speed = Math.random() * 4 + 2;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.width = Math.random() * 1.5 + 0.5;
            }
            update() {
                this.y -= this.speed; 
                if (this.y + this.length < 0) {
                    this.reset(); 
                }
            }
            draw() {
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x, this.y + this.length);
                
                let gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.length);
                gradient.addColorStop(0, colorBlue + this.opacity + ')'); 
                gradient.addColorStop(1, colorBlue + '0)'); 
                
                ctx.strokeStyle = gradient;
                ctx.lineWidth = this.width;
                ctx.stroke();
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            rayParticles.forEach(ray => {
                ray.update();
                ray.draw();
            });

            for (let i = 0; i < networkParticles.length; i++) {
                networkParticles[i].update();
                networkParticles[i].draw();

                for (let j = i + 1; j < networkParticles.length; j++) {
                    const dx = networkParticles[i].x - networkParticles[j].x;
                    const dy = networkParticles[i].y - networkParticles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.beginPath();
                        ctx.moveTo(networkParticles[i].x, networkParticles[i].y);
                        ctx.lineTo(networkParticles[j].x, networkParticles[j].y);
                        let alpha = 1 - (distance / 150);
                        ctx.strokeStyle = colorCyan + (alpha * 0.2) + ')';
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }

        initCanvas();
        animateCanvas();
        
        window.addEventListener('resize', () => {
            initCanvas(); 
        });
    }
});