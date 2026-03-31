document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('solid');
        } else {
            navbar.classList.remove('solid');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenu.classList.contains('active') ? 'x' : 'menu';
        mobileToggle.innerHTML = `<i data-lucide="${icon}"></i>`;
        lucide.createIcons(); // Re-initialize the changed icon
    });

    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            lucide.createIcons();
        });
    });

    // 4. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-up-anim');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 5. Countdown Timer
    // Set timer for 12 hours from now for demo
    const countdownDate = new Date().getTime() + (12 * 60 * 60 * 1000 + 45 * 60 * 1000 + 30 * 1000);
    
    const x = setInterval(() => {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('minutes');
        const sEl = document.getElementById('seconds');
        
        if (hEl && mEl && sEl) {
            hEl.innerText = hours.toString().padStart(2, '0');
            mEl.innerText = minutes.toString().padStart(2, '0');
            sEl.innerText = seconds.toString().padStart(2, '0');
        }
        
        if (distance < 0) {
            clearInterval(x);
            if (hEl && mEl && sEl) {
                hEl.innerText = "00";
                mEl.innerText = "00";
                sEl.innerText = "00";
            }
        }
    }, 1000);

    // 6. Simple Interactivity (Cart & Wishlist feedback)
    const cartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCountEl = document.querySelector('.cart-count');
    let cartCount = 0;

    cartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            if (cartCountEl) {
                cartCountEl.textContent = cartCount;
                cartCountEl.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    cartCountEl.style.transform = 'scale(1)';
                }, 200);
            }
            
            // Visual feedback on button
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Added <i data-lucide="check" style="width:16px; margin-left:5px;"></i>';
            lucide.createIcons();
            btn.style.backgroundColor = 'var(--clr-primary-dark)';
            btn.style.color = '#fff';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 2000);
        });
    });

    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            if (icon.getAttribute('data-lucide') === 'heart') {
                icon.setAttribute('data-lucide', 'check');
                btn.style.color = 'var(--clr-primary)';
            } else {
                icon.setAttribute('data-lucide', 'heart');
                btn.style.color = '';
            }
            lucide.createIcons();
        });
    });

    // 7. Newsletter form
    const form = document.getElementById('newsletter-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            input.value = '';
            input.placeholder = 'Thanks for subscribing!';
            setTimeout(() => {
                input.placeholder = 'Enter your email';
            }, 3000);
        });
    }
});
