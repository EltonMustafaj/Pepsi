import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Configuration
const CONFIG = {
    isMobile: () => window.innerWidth <= 768 || 'ontouchstart' in window,
    bubbleInterval: 500,
    logoSize: { desktop: 250, mobile: 180 },
    scrollLength: { desktop: 2500, mobile: 1500 }
};

// --- 1. HERO ANIMATION & PARALLAX ---
const initHero = () => {
    const tl = gsap.timeline();

    // Starburst Animation (më i thjeshtë në mobile)
    gsap.from(".starburst", {
        scale: 0,
        rotation: 0,
        duration: 2,
        ease: "power2.out"
    });

    if (!CONFIG.isMobile()) {
        gsap.to(".starburst", {
            rotation: 360,
            duration: 60,
            repeat: -1,
            ease: "none"
        });
    }

    // Light Rays Animation (vetëm desktop)
    if (!CONFIG.isMobile()) {
        gsap.to(".ray", {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: "none",
            stagger: 0.5
        });
    }

    // Background & Bubbles with pulse
    tl.to(".bg-overlay", {
        opacity: 0.8,
        duration: 1.5,
        ease: "power2.inOut"
    })
    // Logo Ring appears
    .from(".logo-ring", {
        scale: 0,
        opacity: 0,
        duration: 1.5,
        ease: "back.out(1.7)"
    }, "-=1.0")
    // Logo Pop with 3D effect
    .from("#hero-logo", {
        scale: 0,
        rotation: -180,
        rotationY: 180,
        duration: 2.5,
        ease: "elastic.out(1, 0.4)",
        transformOrigin: "center center"
    }, "-=1.2")
    // Slogan Reveal with advanced effects
    .from(".word", {
        y: 100,
        opacity: 0,
        rotationX: -90,
        transformOrigin: "center bottom",
        duration: 1,
        stagger: {
            each: 0.15,
            ease: "power2.out"
        },
        ease: "back.out(2)",
        onStart: function () {
            this.targets().forEach(t => t.classList.add("filled"));
        }
    }, "-=0.8")
    // Text glow effect
    .to(".word", {
        textShadow: "0 0 30px #004B93, 0 0 60px #004B93",
        duration: 0.5,
        stagger: 0.1
    }, "-=0.5");

    // Continuous floating for Logo with rotation
    gsap.to("#hero-logo", {
        y: 20,
        rotation: 3,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Logo ring pulse
    gsap.to(".logo-ring", {
        scale: 1.15,
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Text shimmer effect
    gsap.to(".word", {
        backgroundPosition: "200% center",
        duration: 3,
        repeat: -1,
        ease: "none",
        stagger: {
            each: 0.3,
            repeat: -1
        }
    });

    // Scroll indicator animation
    gsap.to(".scroll-indicator", {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2
    });

    gsap.to(".arrow-down", {
        y: 5,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2
    });

    // Mouse Parallax for Logo (Desktop only with throttling)
    if (!CONFIG.isMobile()) {
        let rafId = null;
        const handleMouseMove = (e) => {
            if (rafId) return;
            
            rafId = requestAnimationFrame(() => {
                const { clientX, clientY } = e;
                const xPos = (clientX / window.innerWidth - 0.5) * 30;
                const yPos = (clientY / window.innerHeight - 0.5) * 30;

                gsap.to("#hero-logo", {
                    rotationY: xPos,
                    rotationX: -yPos,
                    duration: 1,
                    ease: "power2.out"
                });
                
                // Parallax for text
                gsap.to(".word", {
                    x: xPos * 0.3,
                    y: yPos * 0.3,
                    duration: 1,
                    ease: "power2.out",
                    stagger: 0.02
                });
                
                // Light rays follow cursor
                gsap.to(".light-rays", {
                    x: xPos * 0.5,
                    y: yPos * 0.5,
                    duration: 2,
                    ease: "power2.out"
                });
                
                rafId = null;
            });
        };
        
        document.addEventListener("mousemove", handleMouseMove, { passive: true });
        
        // Add click ripple effect
        document.getElementById("hero").addEventListener("click", (e) => {
            const ripple = document.createElement("div");
            ripple.className = "ripple-effect";
            ripple.style.left = e.clientX + "px";
            ripple.style.top = e.clientY + "px";
            document.getElementById("hero").appendChild(ripple);
            
            gsap.to(ripple, {
                scale: 50,
                opacity: 0,
                duration: 1.5,
                ease: "power2.out",
                onComplete: () => ripple.remove()
            });
        });
    }
};

// --- PARTICLES SYSTEM ---
const initParticles = () => {
    const container = document.getElementById("particles-container");
    if (!container) return;
    
    const createParticle = () => {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        
        const size = Math.random() * 6 + 2;
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
        
        setTimeout(() => particle.remove(), 5000);
    };
    
    // Create initial particles (më pak në mobile)
    const particleCount = CONFIG.isMobile() ? 10 : 30;
    for (let i = 0; i < particleCount; i++) {
        setTimeout(createParticle, i * 150);
    }
    
    // Keep creating particles (më rrallë në mobile)
    const particleInterval = CONFIG.isMobile() ? 1000 : 300;
    const particleTimer = setInterval(createParticle, particleInterval);
    
    // Cleanup on mobile për performancë
    if (CONFIG.isMobile()) {
        const stopParticlesOnScroll = () => {
            if (window.scrollY > window.innerHeight * 1.5) {
                clearInterval(particleTimer);
            }
        };
        window.addEventListener('scroll', stopParticlesOnScroll, { passive: true, once: true });
    }
};

// --- BUBBLES SYSTEM ---
const initBubbles = () => {
    const container = document.getElementById("bubbles-container");
    if (!container) return;
    
    let bubbleCount = 0;
    const MAX_BUBBLES = CONFIG.isMobile() ? 8 : 15; // Më pak bubble në mobile
    
    const createBubble = () => {
        if (bubbleCount >= MAX_BUBBLES) return;
        
        const bubble = document.createElement("div");
        bubble.classList.add("bubble");
        bubbleCount++;

        // Randomize size and position
        const size = Math.random() * 40 + 10; // 10px to 50px
        const left = Math.random() * 100; // 0% to 100%

        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;

        container.appendChild(bubble);

        // Animate Rising
        gsap.to(bubble, {
            y: -window.innerHeight - 100,
            x: "random(-50, 50)",
            opacity: 0,
            duration: Math.random() * 5 + 3,
            ease: "sine.in",
            onComplete: () => {
                bubble.remove();
                bubbleCount--;
            }
        });
    };

    // Create bubbles periodically (less frequently on mobile)
    const interval = CONFIG.isMobile() ? 1200 : CONFIG.bubbleInterval; // Më rrallë në mobile
    const bubbleTimer = setInterval(createBubble, interval);
    
    // Cleanup on mobile për performancë
    if (CONFIG.isMobile()) {
        // Stop bubbles kur scrollon shumë larg nga hero
        const stopBubblesOnScroll = () => {
            if (window.scrollY > window.innerHeight * 1.5) {
                clearInterval(bubbleTimer);
            }
        };
        window.addEventListener('scroll', stopBubblesOnScroll, { passive: true, once: true });
    }
};

// --- 2. PREMIUM PRODUCT TRANSITION ---
const initProducts = () => {
    const section = document.getElementById("products");
    const canBlue = document.getElementById("can-blue");
    const canMax = document.getElementById("can-max");
    const title = document.getElementById("product-title");
    const desc = document.getElementById("product-desc");
    const burst = document.querySelector(".burst-effect");
    
    // Null checks
    if (!section || !canBlue || !canMax || !title || !desc || !burst) {
        console.warn('Product elements not found');
        return;
    }

    const isMobileDevice = CONFIG.isMobile();
    console.log('Device type:', isMobileDevice ? 'Mobile' : 'Desktop');

    // MOBILE: Versioni me shigjeta për navigim
    if (isMobileDevice) {
        let currentProduct = 0; // 0 = blue, 1 = max
        let isAnimating = false;
        
        const products = [
            {
                can: canBlue,
                title: "Zgjidh Shijen Tënde",
                desc: "Klasikja e pandryshueshme.",
                color: "#004B93",
                bgColor: "#004B93"
            },
            {
                can: canMax,
                title: "MAKSIMUM ENERGJI",
                desc: "Guxo për më shumë. Zero Sheqer.",
                color: "#E32934",
                bgColor: "#000000"
            }
        ];
        
        // Set initial states
        gsap.set(canBlue, { x: 0, opacity: 1, scale: 1, rotation: 0 });
        gsap.set(canMax, { x: 0, opacity: 0, scale: 0.8, rotation: 0 });
        gsap.set(section, { backgroundColor: products[0].bgColor });
        
        const switchProduct = (direction) => {
            if (isAnimating) return;
            
            const nextProduct = direction === 'next' ? 
                (currentProduct + 1) % 2 : 
                (currentProduct - 1 + 2) % 2;
            
            if (nextProduct === currentProduct) return;
            
            isAnimating = true;
            const current = products[currentProduct];
            const next = products[nextProduct];
            
            const tl = gsap.timeline({
                onComplete: () => {
                    currentProduct = nextProduct;
                    isAnimating = false;
                    
                    // Update dots
                    document.querySelectorAll('.dot').forEach((dot, idx) => {
                        dot.classList.toggle('active', idx === currentProduct);
                    });
                }
            });
            
            // Animacion
            tl.to(current.can, {
                x: direction === 'next' ? -100 : 100,
                opacity: 0,
                scale: 0.7,
                rotation: direction === 'next' ? -20 : 20,
                duration: 0.4,
                ease: "power2.in"
            })
            .to(section, {
                backgroundColor: next.bgColor,
                duration: 0.3,
                ease: "power1.inOut"
            }, 0.1)
            .to(burst, {
                width: 300,
                height: 300,
                opacity: 0.4,
                duration: 0.2,
                ease: "power2.out"
            }, 0.15)
            .to(burst, {
                opacity: 0,
                width: 0,
                height: 0,
                duration: 0.2
            }, 0.35)
            .to([title, desc], {
                opacity: 0,
                y: -15,
                duration: 0.2,
                ease: "power1.in",
                onComplete: () => {
                    title.innerText = next.title;
                    desc.innerText = next.desc;
                    title.style.color = next.color;
                }
            }, 0.2)
            .to([title, desc], {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power1.out"
            }, 0.4)
            .to(next.can, {
                x: 0,
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.5,
                ease: "back.out(1.5)"
            }, 0.3);
        };
        
        // Arrow button handlers
        const leftArrow = document.querySelector('.product-arrow-left');
        const rightArrow = document.querySelector('.product-arrow-right');
        
        if (leftArrow) {
            leftArrow.addEventListener('click', () => switchProduct('prev'));
        }
        
        if (rightArrow) {
            rightArrow.addEventListener('click', () => switchProduct('next'));
        }
        
        // Dot click handlers
        document.querySelectorAll('.dot').forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                if (idx !== currentProduct && !isAnimating) {
                    switchProduct(idx > currentProduct ? 'next' : 'prev');
                }
            });
        });
        
        // Optional: Swipe support - vetëm në product-visuals
        const productVisuals = document.querySelector('.product-visuals');
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        
        if (productVisuals) {
            productVisuals.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
            }, { passive: true });
            
            productVisuals.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                touchEndY = e.changedTouches[0].screenY;
                handleSwipe();
            }, { passive: true });
        }
        
        const handleSwipe = () => {
            const swipeThreshold = 70; // Më i lartë për të mos interferuar me scroll
            const diffX = touchStartX - touchEndX;
            const diffY = touchStartY - touchEndY;
            
            // Vetëm horizontal swipe (jo vertical scroll)
            if (Math.abs(diffX) > swipeThreshold && Math.abs(diffX) > Math.abs(diffY) * 2) {
                if (diffX > 0) {
                    // Swipe left - next
                    switchProduct('next');
                } else {
                    // Swipe right - prev
                    switchProduct('prev');
                }
            }
        };
        
        return; // Exit early për mobile
    }

    // DESKTOP: Versioni kompleks me pinning
    const scrollLength = "+=2500";
    const scrubSpeed = 1;

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: scrollLength,
            scrub: scrubSpeed,
            pin: true,
            anticipatePin: 1,
        }
    });

    // Phase 1: Blue Exit
    tl.to(canBlue, {
        x: -200,
        rotation: CONFIG.isMobile() ? 0 : -45, // Më pak rotation në mobile
        scale: 0.6,
        opacity: 0,
        filter: CONFIG.isMobile() ? "blur(5px)" : "blur(10px)", // Më pak blur në mobile
        duration: 1.5,
        force3D: true // Hardware acceleration
    })
        // Phase 2: Atmosphere Change (Burst)
        .to(section, {
            backgroundColor: "#000000",
            duration: 1.5
        }, "<")
        .to(burst, {
            width: CONFIG.isMobile() ? 400 : 800, // Më i vogël në mobile
            height: CONFIG.isMobile() ? 400 : 800,
            opacity: 0.4,
            duration: 1,
            ease: "power1.out",
            force3D: true
        }, "<")
        .to(burst, {
            opacity: 0,
            duration: 0.5
        })

        // Phase 3: Text Switch
        .to([title, desc], {
            y: -50,
            opacity: 0,
            duration: 0.5,
            force3D: true,
            onComplete: () => {
                title.innerText = "MAKSIMUM ENERGJI";
                desc.innerText = "Guxo për më shumë. Zero Sheqer.";
                title.style.color = "#E32934";
            }
        }, "-=1")
        .to([title, desc], {
            y: 0,
            opacity: 1,
            scale: 1.1, // Slight pop
            duration: 0.5,
            ease: "back.out(1.7)",
            force3D: true
        })

        // Phase 4: Max Entry
        .to(canMax, {
            x: 0,
            opacity: 1,
            rotation: 0,
            scale: 1, // Standard size
            duration: 1.5,
            ease: CONFIG.isMobile() ? "power2.out" : "elastic.out(1, 0.5)", // Elastic ease mund të jetë i rëndë në mobile
            force3D: true
        }, "-=1");
};

// --- 3. DYNAMIC WAVE & GLASS ---
const initLiquid = () => {
    const waveFront = document.getElementById("wave-path");
    const waveBack = document.getElementById("wave-path-back");
    const glass = document.getElementById("glass-img");
    
    if (!waveFront || !waveBack || !glass) {
        console.warn('Wave or glass elements not found');
        return;
    }
    
    // Front Wave
    gsap.to(waveFront, {
        scaleY: 1.3,
        transformOrigin: "bottom",
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Back Wave (Slower, off-sync)
    gsap.to(waveBack, {
        scaleY: 1.2,
        transformOrigin: "bottom",
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5
    });

    // Glass Reveal
    gsap.from(glass, {
        scrollTrigger: {
            trigger: "#experience",
            start: "top center",
            end: "bottom bottom",
            toggleActions: "play none none reverse"
        },
        y: 150,
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        ease: "power3.out"
    });
};

// --- INITIALIZATION ---
const init = () => {
    try {
        initHero();
        initParticles();
        initBubbles();
        initProducts();
        initLiquid();
        
        // Refresh ScrollTrigger pas ngarkimit të imazheve
        const images = document.querySelectorAll('img');
        let loadedImages = 0;
        const totalImages = images.length;
        
        if (totalImages > 0) {
            images.forEach(img => {
                if (img.complete) {
                    loadedImages++;
                } else {
                    img.addEventListener('load', () => {
                        loadedImages++;
                        if (loadedImages === totalImages) {
                            ScrollTrigger.refresh();
                            console.log('Images loaded, ScrollTrigger refreshed');
                        }
                    });
                }
            });
            
            // Nëse të gjithë imazhet janë ngarkuar tashmë
            if (loadedImages === totalImages) {
                ScrollTrigger.refresh();
                console.log('All images already loaded');
            }
        }
    } catch (error) {
        console.error('Initialization error:', error);
    }
};

// Optimize resize handling
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
}, { passive: true });

// Disable parallax effects on mobile for better performance
if (CONFIG.isMobile()) {
    // Disable smooth scrolling on mobile for better performance
    document.documentElement.style.scrollBehavior = 'auto';
    
    // Optimize scroll performance me throttling
    let scrollTimeout;
    let rafId = null;
    
    const handleScroll = () => {
        // Cancel previous RAF
        if (rafId) {
            cancelAnimationFrame(rafId);
        }
        
        // Use RAF për smooth performance
        rafId = requestAnimationFrame(() => {
            // Clear any existing timeout
            clearTimeout(scrollTimeout);
            
            // Set new timeout për të resumuar pas scroll
            scrollTimeout = setTimeout(() => {
                // Refresh ScrollTrigger nëse nevojitet
                if (typeof ScrollTrigger !== 'undefined') {
                    ScrollTrigger.refresh();
                }
                rafId = null;
            }, 150);
        });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
