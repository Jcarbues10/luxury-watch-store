// Ultra-Premium Luxury Fashion Advertisement - Advanced Interactive Effects

class UltraLuxuryShowcase {
    constructor() {
        this.currentCategory = 'handbags';
        this.isTransitioning = false;
        this.particles = [];
        this.mousePosition = { x: 0, y: 0 };
        this.isLoaded = false;
        this.stats = [];
        this.premiumCursor = null;
        
        // Auto-slide properties
        this.autoSlideInterval = null;
        this.autoSlideDelay = 4000; // 4 seconds between slides
        this.categories = ['handbags', 'jewelry', 'accessories'];
        this.currentIndex = 0;
        this.isPaused = false;
        
        this.init();
    }

    init() {
        this.setupLoadingScreen();
        this.setupPremiumCursor();
        this.setupEventListeners();
        this.createFloatingParticles();
        this.startAnimations();
        this.setupParallaxEffects();
        this.initializeProductShowcase();
        this.initializeStats();
        this.setupIntersectionObserver();
        this.setupAutoSlide();
    }

    setupLoadingScreen() {
        // Simulate loading time
        setTimeout(() => {
            const loader = document.querySelector('.luxury-loader');
            if (loader) {
                loader.style.animation = 'loaderFadeOut 1s ease-in-out forwards';
                setTimeout(() => {
                    loader.style.display = 'none';
                    this.isLoaded = true;
                    this.triggerLuxuryEntrance();
                }, 1000);
            }
        }, 3000);
    }

    setupPremiumCursor() {
        this.premiumCursor = document.querySelector('.premium-cursor');
        if (!this.premiumCursor) return;

        document.addEventListener('mousemove', (e) => {
            if (this.premiumCursor) {
                this.premiumCursor.style.left = e.clientX - 10 + 'px';
                this.premiumCursor.style.top = e.clientY - 10 + 'px';
            }
        });

        // Enhanced cursor for interactive elements
        const interactiveElements = document.querySelectorAll('button, a, .collection-item, .nav-link');
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                if (this.premiumCursor) {
                    this.premiumCursor.style.transform = 'scale(2)';
                    this.premiumCursor.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.8) 0%, transparent 70%)';
                }
            });

            element.addEventListener('mouseleave', () => {
                if (this.premiumCursor) {
                    this.premiumCursor.style.transform = 'scale(1)';
                    this.premiumCursor.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.5) 0%, transparent 70%)';
                }
            });
        });
    }

    triggerLuxuryEntrance() {
        // Create dramatic entrance sequence
        this.createEntranceSparkles();
        
        // Navigation entrance
        setTimeout(() => {
            const nav = document.querySelector('.luxury-nav');
            if (nav) nav.classList.add('animate-in');
        }, 200);

        // Hero section entrance
        setTimeout(() => {
            const heroSection = document.querySelector('.hero-section');
            if (heroSection) heroSection.classList.add('animate-in');
        }, 600);

        // Floating elements entrance
        setTimeout(() => {
            this.animateFloatingElements();
        }, 1000);

        // Stats and other sections
        setTimeout(() => {
            this.animateOtherSections();
        }, 2500);

        // Final luxury touches
        setTimeout(() => {
            this.addFinalLuxuryEffects();
        }, 4000);
    }

    createEntranceSparkles() {
        // Create sparkle burst effect on entrance
        const sparkleCount = 15;
        for (let i = 0; i < sparkleCount; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    width: 4px;
                    height: 4px;
                    background: radial-gradient(circle, #d4af37, #f4e4a6);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 10000;
                    box-shadow: 0 0 15px rgba(212, 175, 55, 0.8);
                `;
                
                document.body.appendChild(sparkle);
                
                const angle = (i / sparkleCount) * Math.PI * 2;
                const velocity = 150 + Math.random() * 100;
                const deltaX = Math.cos(angle) * velocity;
                const deltaY = Math.sin(angle) * velocity;
                
                sparkle.animate([
                    { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
                    { transform: `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px)) scale(1)`, opacity: 1, offset: 0.7 },
                    { transform: `translate(calc(-50% + ${deltaX * 1.5}px), calc(-50% + ${deltaY * 1.5}px)) scale(0)`, opacity: 0 }
                ], {
                    duration: 1500,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }).onfinish = () => {
                    sparkle.remove();
                };
            }, i * 50);
        }
    }

    animateFloatingElements() {
        // Animate floating orbs
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach((orb, index) => {
            orb.style.opacity = '0';
            orb.style.transform = 'scale(0)';
            orb.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                orb.style.opacity = '1';
                orb.style.transform = 'scale(1)';
            }, index * 300);
        });

        // Animate geometric shapes
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            shape.style.opacity = '0';
            shape.style.transform = 'scale(0) rotate(0deg)';
            shape.style.transition = 'all 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                shape.style.opacity = '1';
                shape.style.transform = 'scale(1) rotate(45deg)';
            }, index * 400);
        });
    }

    animateOtherSections() {
        // Animate features section
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) rotateX(15deg)';
            card.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) rotateX(0deg)';
            }, index * 200);
        });

        // Animate collection items
        const collectionItems = document.querySelectorAll('.collection-item');
        collectionItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8) translateY(30px)';
            item.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1) translateY(0)';
            }, index * 150);
        });
    }

    addFinalLuxuryEffects() {
        // Add final golden glow sweep across the page
        const glowSweep = document.createElement('div');
        glowSweep.style.cssText = `
            position: fixed;
            top: 0;
            left: -100vw;
            width: 100vw;
            height: 100vh;
            background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
            pointer-events: none;
            z-index: 9999;
        `;
        
        document.body.appendChild(glowSweep);
        
        glowSweep.animate([
            { left: '-100vw' },
            { left: '100vw' }
        ], {
            duration: 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            glowSweep.remove();
        };

        // Trigger premium cursor activation
        if (this.premiumCursor) {
            this.premiumCursor.style.opacity = '1';
            this.premiumCursor.style.animation = 'cursorPulse 2s ease-in-out infinite';
        }
    }

    setupEventListeners() {
        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.dataset.category;
                this.switchCategory(category, link);
            });
        });

        // CTA Button effects
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', () => {
                this.handleCTAClick();
            });
            
            ctaButton.addEventListener('mouseenter', () => {
                this.createButtonSparkles(ctaButton);
            });
        }

        // Product hover effects
        const productItems = document.querySelectorAll('.product-item');
        productItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                this.enhanceProductGlow(item);
            });
            
            item.addEventListener('mouseleave', () => {
                this.resetProductGlow(item);
            });
        });

        // Collection item interactions
        const collectionItems = document.querySelectorAll('.collection-item');
        collectionItems.forEach(item => {
            item.addEventListener('click', () => {
                this.handleCollectionClick(item);
            });
            
            item.addEventListener('mouseenter', () => {
                this.createItemSparkles(item);
            });
        });

        // Mouse tracking for parallax
        document.addEventListener('mousemove', (e) => {
            this.mousePosition.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mousePosition.y = (e.clientY / window.innerHeight) * 2 - 1;
            this.updateParallax();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });

        // Scroll effects
        window.addEventListener('scroll', () => {
            this.handleScrollEffects();
        });

        // Resize handler
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    switchCategory(category, clickedLink) {
        if (this.isTransitioning || this.currentCategory === category) return;
        
        this.isTransitioning = true;
        this.currentCategory = category;
        
        // Update current index for auto-slide sync
        this.currentIndex = this.categories.indexOf(category);
        
        // Temporarily pause auto-slide during manual interaction
        const wasAutoSliding = !this.isPaused;
        if (wasAutoSliding) {
            this.pauseAutoSlide();
            // Resume after transition completes
            setTimeout(() => {
                this.resumeAutoSlide();
            }, 1500);
        }

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        clickedLink.classList.add('active');

        // Switch product display - be more specific with selectors
        const currentProduct = document.querySelector('.product-item.active');
        const targetProduct = document.querySelector(`.product-item[data-category="${category}"]`);

        console.log('Switching to category:', category);
        console.log('Current product:', currentProduct);
        console.log('Target product:', targetProduct);

        if (currentProduct && targetProduct && currentProduct !== targetProduct) {
            // Fade out current
            currentProduct.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            currentProduct.style.transform = 'scale(0.8) translateY(50px) rotateY(-15deg)';
            currentProduct.style.opacity = '0';
            
            setTimeout(() => {
                currentProduct.classList.remove('active');
                
                // Reset target product initial state
                targetProduct.style.opacity = '0';
                targetProduct.style.transform = 'scale(0.8) translateY(50px) rotateY(15deg)';
                targetProduct.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                // Add active class and animate in
                targetProduct.classList.add('active');
                
                // Force reflow
                targetProduct.offsetHeight;
                
                // Animate in
                setTimeout(() => {
                    targetProduct.style.opacity = '1';
                    targetProduct.style.transform = 'scale(1) translateY(0) rotateY(0deg)';
                    
                    setTimeout(() => {
                        this.isTransitioning = false;
                        this.createCategorySwitchEffect();
                    }, 600);
                }, 50);
            }, 300);
        } else {
            // If no transition needed, just reset the flag
            this.isTransitioning = false;
        }

        // Update collection items visibility
        this.updateCollectionVisibility(category);
    }

    updateCollectionVisibility(category) {
        const collectionItems = document.querySelectorAll('.collection-item');
        
        collectionItems.forEach((item, index) => {
            const itemCategory = item.dataset.category;
            
            setTimeout(() => {
                if (itemCategory === category) {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0) scale(1)';
                    item.style.filter = 'brightness(1)';
                } else {
                    item.style.opacity = '0.3';
                    item.style.transform = 'translateY(10px) scale(0.95)';
                    item.style.filter = 'brightness(0.5)';
                }
            }, index * 100);
        });
    }

    createCategorySwitchEffect() {
        const effect = document.createElement('div');
        effect.className = 'category-switch-effect';
        effect.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 200px;
            height: 200px;
            background: radial-gradient(circle, rgba(212, 175, 55, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: categoryPulse 0.8s ease-out forwards;
        `;

        document.body.appendChild(effect);

        setTimeout(() => {
            effect.remove();
        }, 800);
    }

    handleCTAClick() {
        const button = document.querySelector('.cta-button');
        
        // Button press animation
        button.style.transform = 'translateY(2px) scale(0.98)';
        button.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        
        setTimeout(() => {
            button.style.transform = 'translateY(-2px) scale(1.02)';
            button.style.boxShadow = '0 25px 70px rgba(0, 0, 0, 0.4), 0 0 30px rgba(212, 175, 55, 0.3)';
            
            setTimeout(() => {
                button.style.transform = '';
                button.style.boxShadow = '';
            }, 200);
        }, 100);

        // Create success ripple effect
        this.createSuccessRipple(button);
        
        // Show success message
        this.showSuccessMessage();
    }

    createSuccessRipple(element) {
        const rect = element.getBoundingClientRect();
        const ripple = document.createElement('div');
        
        ripple.style.cssText = `
            position: fixed;
            top: ${rect.top + rect.height / 2}px;
            left: ${rect.left + rect.width / 2}px;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(212, 175, 55, 0.4) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: rippleExpand 1s ease-out forwards;
        `;

        document.body.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 1000);
    }

    showSuccessMessage() {
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <div class="success-content">
                <div class="success-icon">✓</div>
                <h3>COLLECTION ACCESSED</h3>
                <p>Welcome to our exclusive luxury showcase</p>
            </div>
        `;
        
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            background: rgba(10, 10, 10, 0.95);
            border: 2px solid #d4af37;
            border-radius: 10px;
            padding: 40px;
            text-align: center;
            z-index: 2000;
            opacity: 0;
            backdrop-filter: blur(20px);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            animation: successAppear 0.5s ease-out forwards;
        `;

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.animation = 'successDisappear 0.5s ease-in forwards';
            setTimeout(() => {
                message.remove();
            }, 500);
        }, 2000);
    }

    enhanceProductGlow(item) {
        const productImage = item.querySelector('.product-image');
        if (productImage) {
            productImage.style.filter = 'brightness(1.2) drop-shadow(0 0 30px rgba(212, 175, 55, 0.5))';
            productImage.style.transform = 'scale(1.05) translateY(-5px)';
        }
    }

    resetProductGlow(item) {
        const productImage = item.querySelector('.product-image');
        if (productImage) {
            productImage.style.filter = '';
            productImage.style.transform = '';
        }
    }

    handleCollectionClick(item) {
        // Create click burst effect
        this.createClickBurst(item);
        
        // Item selection animation
        item.style.transform = 'translateY(-10px) scale(1.05)';
        item.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.4), 0 0 30px rgba(212, 175, 55, 0.3)';
        
        setTimeout(() => {
            item.style.transform = '';
            item.style.boxShadow = '';
        }, 300);
    }

    createClickBurst(element) {
        const rect = element.getBoundingClientRect();
        const burstCount = 8;
        
        for (let i = 0; i < burstCount; i++) {
            const particle = document.createElement('div');
            const angle = (i / burstCount) * Math.PI * 2;
            const velocity = 100 + Math.random() * 50;
            
            particle.style.cssText = `
                position: fixed;
                top: ${rect.top + rect.height / 2}px;
                left: ${rect.left + rect.width / 2}px;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, #d4af37, #f4e4a6);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                box-shadow: 0 0 10px rgba(212, 175, 55, 0.8);
            `;
            
            document.body.appendChild(particle);
            
            // Animate particle
            const deltaX = Math.cos(angle) * velocity;
            const deltaY = Math.sin(angle) * velocity;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${deltaX}px, ${deltaY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                particle.remove();
            };
        }
    }

    createButtonSparkles(button) {
        const rect = button.getBoundingClientRect();
        const sparkleCount = 6;
        
        for (let i = 0; i < sparkleCount; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                const x = rect.left + Math.random() * rect.width;
                const y = rect.top + Math.random() * rect.height;
                
                sparkle.style.cssText = `
                    position: fixed;
                    top: ${y}px;
                    left: ${x}px;
                    width: 3px;
                    height: 3px;
                    background: #fff;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1001;
                    box-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
                    animation: sparkleFloat 1.5s ease-out forwards;
                `;
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 1500);
            }, i * 100);
        }
    }

    createItemSparkles(item) {
        const rect = item.getBoundingClientRect();
        const sparkle = document.createElement('div');
        
        sparkle.style.cssText = `
            position: fixed;
            top: ${rect.top + 20}px;
            left: ${rect.left + rect.width - 20}px;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, #d4af37, transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: sparkleGlow 2s ease-in-out infinite;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }

    createFloatingParticles() {
        const particleCount = 15;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = {
                element: document.createElement('div'),
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            };
            
            particle.element.style.cssText = `
                position: fixed;
                width: ${particle.size}px;
                height: ${particle.size}px;
                background: radial-gradient(circle, rgba(212, 175, 55, ${particle.opacity}), transparent);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1;
                left: ${particle.x}px;
                top: ${particle.y}px;
            `;
            
            document.body.appendChild(particle.element);
            this.particles.push(particle);
        }
    }

    updateParallax() {
        // Product showcase parallax
        const productShowcase = document.querySelector('.product-showcase');
        if (productShowcase) {
            const moveX = this.mousePosition.x * 10;
            const moveY = this.mousePosition.y * 5;
            productShowcase.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }

        // Floating particles parallax
        this.particles.forEach((particle, index) => {
            const moveX = this.mousePosition.x * (2 + index * 0.1);
            const moveY = this.mousePosition.y * (1 + index * 0.05);
            particle.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        // Luxury glow parallax
        const luxuryGlow = document.querySelector('.luxury-glow');
        if (luxuryGlow) {
            const moveX = this.mousePosition.x * 20;
            const moveY = this.mousePosition.y * 20;
            luxuryGlow.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        }
    }

    setupParallaxEffects() {
        // Initial parallax setup
        this.updateParallax();
    }

    initializeProductShowcase() {
        // Clear all active states first
        const allProducts = document.querySelectorAll('.product-item');
        allProducts.forEach(product => {
            product.classList.remove('active');
            product.style.opacity = '0';
            product.style.transform = 'scale(0.8) translateY(50px)';
        });

        // Set initial product as active
        const firstProduct = document.querySelector('.product-item[data-category="handbags"]');
        if (firstProduct) {
            firstProduct.classList.add('active');
            firstProduct.style.opacity = '1';
            firstProduct.style.transform = 'scale(1) translateY(0)';
        }

        // Initialize collection visibility
        this.updateCollectionVisibility('handbags');
        
        console.log('Product showcase initialized with handbags active');
    }

    setupAutoSlide() {
        // Start auto-slide after loading is complete
        setTimeout(() => {
            this.startAutoSlide();
        }, 6000); // Start after entrance animations complete

        // Setup hover pause functionality
        const productShowcase = document.querySelector('.product-showcase');
        const heroSection = document.querySelector('.hero-section');
        
        if (productShowcase) {
            productShowcase.addEventListener('mouseenter', () => {
                this.pauseAutoSlide();
            });
            
            productShowcase.addEventListener('mouseleave', () => {
                this.resumeAutoSlide();
            });
        }

        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => {
                this.pauseAutoSlide();
            });
            
            heroSection.addEventListener('mouseleave', () => {
                this.resumeAutoSlide();
            });
        }
    }

    startAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
        }

        this.autoSlideInterval = setInterval(() => {
            if (!this.isPaused && !this.isTransitioning) {
                this.nextSlide();
            }
        }, this.autoSlideDelay);

        // Start progress indicator
        this.startProgressIndicator();

        console.log('Auto-slide started with', this.autoSlideDelay / 1000, 'second intervals');
    }

    startProgressIndicator() {
        const progressBar = document.querySelector('.auto-slide-progress');
        if (progressBar) {
            // Reset progress
            progressBar.classList.remove('active');
            progressBar.style.width = '0%';
            
            // Force reflow
            progressBar.offsetHeight;
            
            // Start progress animation
            setTimeout(() => {
                progressBar.classList.add('active');
            }, 100);
        }
    }

    resetProgressIndicator() {
        const progressBar = document.querySelector('.auto-slide-progress');
        if (progressBar) {
            progressBar.classList.remove('active');
            progressBar.style.width = '0%';
        }
    }

    pauseAutoSlide() {
        this.isPaused = true;
        const progressBar = document.querySelector('.auto-slide-progress');
        if (progressBar) {
            progressBar.style.animationPlayState = 'paused';
        }
        console.log('Auto-slide paused');
    }

    resumeAutoSlide() {
        this.isPaused = false;
        const progressBar = document.querySelector('.auto-slide-progress');
        if (progressBar) {
            progressBar.style.animationPlayState = 'running';
        }
        console.log('Auto-slide resumed');
    }

    stopAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
            this.autoSlideInterval = null;
        }
        console.log('Auto-slide stopped');
    }

    nextSlide() {
        // Reset progress indicator
        this.resetProgressIndicator();
        
        // Move to next category
        this.currentIndex = (this.currentIndex + 1) % this.categories.length;
        const nextCategory = this.categories[this.currentIndex];
        const nextNavLink = document.querySelector(`.nav-link[data-category="${nextCategory}"]`);
        
        if (nextNavLink) {
            console.log('Auto-sliding to:', nextCategory);
            this.switchCategory(nextCategory, nextNavLink);
            
            // Add premium auto-slide effect
            this.createAutoSlideEffect();
            
            // Restart progress indicator after transition
            setTimeout(() => {
                this.startProgressIndicator();
            }, 800);
        }
    }

    createAutoSlideEffect() {
        // Create subtle golden sweep effect for auto-slide
        const sweep = document.createElement('div');
        sweep.style.cssText = `
            position: fixed;
            top: 0;
            left: -50vw;
            width: 50vw;
            height: 100vh;
            background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.05), transparent);
            pointer-events: none;
            z-index: 999;
        `;
        
        document.body.appendChild(sweep);
        
        sweep.animate([
            { left: '-50vw' },
            { left: '100vw' }
        ], {
            duration: 1500,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            sweep.remove();
        };
    }

    handleKeyboardNavigation(e) {
        const categories = ['handbags', 'jewelry', 'accessories'];
        const currentIndex = categories.indexOf(this.currentCategory);
        
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : categories.length - 1;
                const prevLink = document.querySelector(`.nav-link[data-category="${categories[prevIndex]}"]`);
                if (prevLink) this.switchCategory(categories[prevIndex], prevLink);
                break;
                
            case 'ArrowRight':
                e.preventDefault();
                const nextIndex = currentIndex < categories.length - 1 ? currentIndex + 1 : 0;
                const nextLink = document.querySelector(`.nav-link[data-category="${categories[nextIndex]}"]`);
                if (nextLink) this.switchCategory(categories[nextIndex], nextLink);
                break;
                
            case 'Enter':
                e.preventDefault();
                const ctaButton = document.querySelector('.cta-button');
                if (ctaButton) this.handleCTAClick();
                break;
        }
    }

    handleScrollEffects() {
        const scrollY = window.scrollY;
        
        // Parallax background elements
        const spotlightEffect = document.querySelector('.spotlight-effect');
        if (spotlightEffect) {
            spotlightEffect.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
        
        // Feature cards animation on scroll
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                card.style.transform = 'translateY(0)';
                card.style.opacity = '1';
            }
        });
    }

    handleResize() {
        // Update particle positions
        this.particles.forEach(particle => {
            if (particle.x > window.innerWidth) particle.x = window.innerWidth;
            if (particle.y > window.innerHeight) particle.y = window.innerHeight;
        });
    }

    startAnimations() {
        // Animate particles
        const animateParticles = () => {
            this.particles.forEach(particle => {
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                // Wrap around screen
                if (particle.x > window.innerWidth) particle.x = 0;
                if (particle.x < 0) particle.x = window.innerWidth;
                if (particle.y > window.innerHeight) particle.y = 0;
                if (particle.y < 0) particle.y = window.innerHeight;
                
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
            });
            
            requestAnimationFrame(animateParticles);
        };
        
        animateParticles();
    }

    initializeStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            this.stats.push({ element: stat, target, current: 0, animated: false });
        });
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('stats-section')) {
                        this.animateStats();
                    }
                    if (entry.target.classList.contains('feature-card')) {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }
                }
            });
        }, { threshold: 0.3 });

        // Observe stats section
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) observer.observe(statsSection);

        // Observe feature cards
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.style.transform = 'translateY(50px)';
            card.style.opacity = '0';
            card.style.transition = 'all 0.8s ease';
            observer.observe(card);
        });
    }

    animateStats() {
        this.stats.forEach((stat, index) => {
            if (stat.animated) return;
            stat.animated = true;

            setTimeout(() => {
                const duration = 2000;
                const startTime = performance.now();
                const startValue = 0;

                const animate = (currentTime) => {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function for smooth animation
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    const currentValue = Math.floor(startValue + (stat.target - startValue) * easeOutQuart);
                    
                    stat.element.textContent = currentValue.toLocaleString();
                    
                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        stat.element.textContent = stat.target.toLocaleString();
                    }
                };

                requestAnimationFrame(animate);
            }, index * 200);
        });
    }

    createAdvancedParticleSystem() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'advanced-particles';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 1;
        `;
        document.body.appendChild(particleContainer);

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: radial-gradient(circle, rgba(212, 175, 55, ${Math.random() * 0.5 + 0.2}), transparent);
                border-radius: 50%;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                animation: particleFloat ${Math.random() * 10 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            particleContainer.appendChild(particle);
        }
    }

    enhanceProductTransitions() {
        const productItems = document.querySelectorAll('.product-item');
        productItems.forEach(item => {
            // Add 3D transform effects
            item.style.transformStyle = 'preserve-3d';
            item.style.perspective = '1000px';
            
            const productContainer = item.querySelector('.product-container');
            if (productContainer) {
                productContainer.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            }
        });
    }

    createMorphingBackground() {
        const morphBg = document.createElement('div');
        morphBg.className = 'morphing-background';
        morphBg.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: 
                radial-gradient(circle at ${Math.random() * 100}% ${Math.random() * 100}%, rgba(212, 175, 55, 0.03) 0%, transparent 50%),
                radial-gradient(circle at ${Math.random() * 100}% ${Math.random() * 100}%, rgba(255, 255, 255, 0.01) 0%, transparent 50%);
            pointer-events: none;
            z-index: 0;
            animation: morphBackground 20s ease-in-out infinite;
        `;
        document.body.appendChild(morphBg);
    }
}

// CSS Animations (injected dynamically)
const style = document.createElement('style');
style.textContent = `
    @keyframes categoryPulse {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
    }
    
    @keyframes rippleExpand {
        0% { width: 0; height: 0; opacity: 1; }
        100% { width: 300px; height: 300px; opacity: 0; transform: translate(-50%, -50%); }
    }
    
    @keyframes successAppear {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
    
    @keyframes successDisappear {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
    
    @keyframes sparkleFloat {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-30px) scale(0); opacity: 0; }
    }
    
    @keyframes sparkleGlow {
        0%, 100% { opacity: 0.5; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.5); }
    }
    
    .success-content {
        color: #fafafa;
        font-family: 'Inter', sans-serif;
    }
    
    .success-icon {
        font-size: 3rem;
        color: #d4af37;
        margin-bottom: 20px;
        text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
    }
    
    .success-content h3 {
        font-family: 'Playfair Display', serif;
        font-size: 1.5rem;
        margin-bottom: 10px;
        letter-spacing: 2px;
    }
    
    .success-content p {
        color: #c0c0c0;
        font-size: 1rem;
    }
`;

document.head.appendChild(style);

// Initialize the ultra-luxury showcase when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const showcase = new UltraLuxuryShowcase();
    
    // Initialize advanced features
    showcase.createAdvancedParticleSystem();
    showcase.enhanceProductTransitions();
    showcase.createMorphingBackground();
    
    // Store reference globally for touch events
    window.luxuryShowcase = showcase;
});

// Add touch support for mobile devices
if ('ontouchstart' in window) {
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // Horizontal swipe detection
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            const categories = ['handbags', 'jewelry', 'accessories'];
            const showcase = window.luxuryShowcase || new LuxuryShowcase();
            const currentIndex = categories.indexOf(showcase.currentCategory);
            
            if (deltaX > 0 && currentIndex > 0) {
                // Swipe right - previous category
                const prevLink = document.querySelector(`[data-category="${categories[currentIndex - 1]}"]`);
                if (prevLink) showcase.switchCategory(categories[currentIndex - 1], prevLink);
            } else if (deltaX < 0 && currentIndex < categories.length - 1) {
                // Swipe left - next category
                const nextLink = document.querySelector(`[data-category="${categories[currentIndex + 1]}"]`);
                if (nextLink) showcase.switchCategory(categories[currentIndex + 1], nextLink);
            }
        }
    });
}
