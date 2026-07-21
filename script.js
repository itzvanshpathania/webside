/* ============================================================
   GOLDEN SPOON — Restaurant Website JavaScript
   ============================================================
   Vanilla JS | No Libraries | Production Ready
   ============================================================ */

'use strict';

/* ============================================================
   1. MENU DATA — All food items for the Menu Section
   ============================================================ */
const menuData = [
    {
        id: 'm1', name: 'Crispy Spring Rolls', category: 'starters', price: 8.99,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
        description: 'Golden crispy rolls stuffed with vegetables and served with sweet chili dipping sauce.',
        rating: 4.5, popularity: 88, isVeg: true, isBestseller: true, isChefSpecial: false,
        calories: '220 kcal', prepTime: '15 min', date: '2026-01-15',
        ingredients: 'Cabbage, carrots, glass noodles, spring roll wrappers, sesame oil, sweet chili sauce',
        notes: 'Can be made gluten-free upon request. Served with house-made sweet chili sauce.'
    },
    {
        id: 'm2', name: 'Truffle Mushroom Soup', category: 'starters', price: 12.99,
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80',
        description: 'Velvety mushroom soup infused with truffle oil and topped with crème fraîche.',
        rating: 4.8, popularity: 92, isVeg: true, isBestseller: false, isChefSpecial: true,
        calories: '180 kcal', prepTime: '20 min', date: '2026-03-10',
        ingredients: 'Mixed mushrooms, truffle oil, cream, onions, garlic, thyme, crème fraîche',
        notes: 'Chef\'s recommendation for a rich, earthy starter. Contains dairy.'
    },
    {
        id: 'm3', name: 'Grilled Chicken Wings', category: 'starters', price: 14.99,
        image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80',
        description: 'Smoky grilled wings glazed with our signature honey-BBQ sauce and herbs.',
        rating: 4.6, popularity: 95, isVeg: false, isBestseller: true, isChefSpecial: false,
        calories: '380 kcal', prepTime: '25 min', date: '2025-11-05',
        ingredients: 'Chicken wings, honey, BBQ sauce, garlic, paprika, fresh herbs, lemon',
        notes: 'Served with ranch dip and celery sticks. Spice level can be adjusted.'
    },
    {
        id: 'm4', name: 'Butter Chicken', category: 'main-course', price: 24.99,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80',
        description: 'Rich and creamy tomato-based curry with tender tandoori chicken pieces.',
        rating: 4.9, popularity: 99, isVeg: false, isBestseller: true, isChefSpecial: true,
        calories: '520 kcal', prepTime: '35 min', date: '2025-06-20',
        ingredients: 'Chicken, tomato puree, butter, cream, cashews, ginger, garlic, garam masala, fenugreek',
        notes: 'Our #1 bestseller! Served with basmati rice or naan bread. Mild-medium spice.'
    },
    {
        id: 'm5', name: 'Truffle Pasta', category: 'main-course', price: 28.99,
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80',
        description: 'Handmade fettuccine in luxurious black truffle cream sauce with aged Parmesan.',
        rating: 4.7, popularity: 91, isVeg: true, isBestseller: false, isChefSpecial: true,
        calories: '480 kcal', prepTime: '30 min', date: '2026-02-14',
        ingredients: 'Fresh fettuccine, black truffle, heavy cream, Parmesan, garlic, white wine, parsley',
        notes: 'Made with imported Italian black truffle. Vegetarian-friendly. Contains gluten and dairy.'
    },
    {
        id: 'm6', name: 'Golden Special Steak', category: 'main-course', price: 45.99,
        image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80',
        description: 'Prime-cut Wagyu ribeye seared to perfection with truffle mashed potatoes.',
        rating: 4.9, popularity: 97, isVeg: false, isBestseller: true, isChefSpecial: true,
        calories: '720 kcal', prepTime: '40 min', date: '2025-08-01',
        ingredients: 'Wagyu ribeye, truffle, potatoes, butter, red wine, rosemary, garlic, asparagus',
        notes: 'Premium A5 Wagyu. Cooked to your preferred doneness. Served with red wine jus.'
    },
    {
        id: 'm7', name: 'Grilled Salmon', category: 'main-course', price: 32.99,
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80',
        description: 'Atlantic salmon fillet grilled with lemon herb butter and seasonal vegetables.',
        rating: 4.6, popularity: 86, isVeg: false, isBestseller: false, isChefSpecial: false,
        calories: '420 kcal', prepTime: '25 min', date: '2026-04-22',
        ingredients: 'Atlantic salmon, lemon, dill, butter, asparagus, cherry tomatoes, capers',
        notes: 'Rich in Omega-3. Gluten-free option available. Ask about today\'s seasonal sides.'
    },
    {
        id: 'm8', name: 'Paneer Tikka Masala', category: 'main-course', price: 19.99,
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80',
        description: 'Marinated paneer cubes in smoky tandoor spices with rich tomato gravy.',
        rating: 4.5, popularity: 84, isVeg: true, isBestseller: false, isChefSpecial: false,
        calories: '380 kcal', prepTime: '30 min', date: '2026-05-18',
        ingredients: 'Paneer, yogurt, tomatoes, onions, bell peppers, tikka masala spice blend, cream',
        notes: 'Vegetarian favorite. Mild-medium spice. Served with rice or naan.'
    },
    {
        id: 'm9', name: 'Lamb Biryani', category: 'main-course', price: 26.99,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80',
        description: 'Aromatic basmati rice layered with tender lamb, saffron, and whole spices.',
        rating: 4.8, popularity: 93, isVeg: false, isBestseller: true, isChefSpecial: false,
        calories: '650 kcal', prepTime: '45 min', date: '2025-12-30',
        ingredients: 'Lamb, basmati rice, saffron, cardamom, cinnamon, bay leaves, onions, yogurt, mint',
        notes: 'Slow-cooked for 4 hours for maximum flavor. Served with raita and papadum.'
    },
    {
        id: 'm10', name: 'Margherita Pizza', category: 'main-course', price: 18.99,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80',
        description: 'Classic wood-fired pizza with San Marzano tomatoes, mozzarella, and fresh basil.',
        rating: 4.4, popularity: 82, isVeg: true, isBestseller: false, isChefSpecial: false,
        calories: '450 kcal', prepTime: '20 min', date: '2026-06-12',
        ingredients: 'Pizza dough, San Marzano tomatoes, fresh mozzarella, basil, olive oil, sea salt',
        notes: 'Baked in our authentic wood-fired oven at 450°C. Add toppings for $2 each.'
    },
    {
        id: 'm11', name: 'Golden Crème Brûlée', category: 'desserts', price: 14.99,
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&q=80',
        description: 'Classic vanilla bean crème brûlée with caramelized sugar and edible gold leaf.',
        rating: 4.9, popularity: 96, isVeg: true, isBestseller: true, isChefSpecial: true,
        calories: '320 kcal', prepTime: '15 min', date: '2025-09-08',
        ingredients: 'Heavy cream, vanilla beans, egg yolks, sugar, edible gold leaf',
        notes: 'Our signature dessert! Topped with 24K edible gold leaf. Made fresh daily.'
    },
    {
        id: 'm12', name: 'Tiramisu', category: 'desserts', price: 13.99,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80',
        description: 'Italian classic with espresso-soaked ladyfingers, mascarpone, and cocoa.',
        rating: 4.7, popularity: 89, isVeg: true, isBestseller: false, isChefSpecial: false,
        calories: '350 kcal', prepTime: '10 min', date: '2026-01-25',
        ingredients: 'Mascarpone, espresso, ladyfingers, cocoa powder, Marsala wine, egg yolks',
        notes: 'Contains alcohol (Marsala wine). Non-alcoholic version available. Contains caffeine.'
    },
    {
        id: 'm13', name: 'Chocolate Lava Cake', category: 'desserts', price: 15.99,
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80',
        description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
        rating: 4.8, popularity: 94, isVeg: true, isBestseller: true, isChefSpecial: false,
        calories: '480 kcal', prepTime: '18 min', date: '2025-10-14',
        ingredients: 'Dark chocolate, butter, eggs, sugar, flour, vanilla ice cream, cocoa powder',
        notes: 'Please allow 18 minutes for preparation. Best enjoyed immediately. Contains gluten.'
    },
    {
        id: 'm14', name: 'Mango Cheesecake', category: 'desserts', price: 12.99,
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80',
        description: 'Creamy New York cheesecake topped with fresh mango compote and mint.',
        rating: 4.5, popularity: 80, isVeg: true, isBestseller: false, isChefSpecial: false,
        calories: '380 kcal', prepTime: '10 min', date: '2026-07-01',
        ingredients: 'Cream cheese, graham crackers, sugar, fresh mangoes, butter, vanilla, gelatin',
        notes: 'Seasonal special — available while mangoes are in season. Contains dairy.'
    },
    {
        id: 'm15', name: 'Classic Mojito', category: 'drinks', price: 9.99,
        image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&q=80',
        description: 'Refreshing cocktail with fresh mint, lime, white rum, and sparkling soda.',
        rating: 4.4, popularity: 87, isVeg: true, isBestseller: false, isChefSpecial: false,
        calories: '150 kcal', prepTime: '5 min', date: '2026-03-20',
        ingredients: 'White rum, fresh mint, lime juice, sugar syrup, soda water, crushed ice',
        notes: 'Virgin (non-alcoholic) version available. Perfect pairing with our starters.'
    },
    {
        id: 'm16', name: 'Golden Sunset Smoothie', category: 'drinks', price: 7.99,
        image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&q=80',
        description: 'Tropical blend of mango, passion fruit, and coconut with a turmeric boost.',
        rating: 4.6, popularity: 83, isVeg: true, isBestseller: false, isChefSpecial: true,
        calories: '180 kcal', prepTime: '5 min', date: '2026-06-05',
        ingredients: 'Mango, passion fruit, coconut milk, turmeric, honey, banana, ice',
        notes: 'Our house special drink! Vegan-friendly. No added sugars. Rich in antioxidants.'
    },
    {
        id: 'm17', name: 'Espresso Martini', category: 'drinks', price: 14.99,
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80',
        description: 'Rich and bold cocktail combining vodka, espresso, and coffee liqueur.',
        rating: 4.7, popularity: 90, isVeg: true, isBestseller: true, isChefSpecial: false,
        calories: '200 kcal', prepTime: '5 min', date: '2025-07-18',
        ingredients: 'Vodka, fresh espresso, Kahlúa, sugar syrup, coffee beans (garnish)',
        notes: 'Contains alcohol and caffeine. Perfect after-dinner drink. Shaken, not stirred.'
    },
    {
        id: 'm18', name: 'Bruschetta Trio', category: 'starters', price: 11.99,
        image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&q=80',
        description: 'Toasted ciabatta topped with tomato-basil, ricotta-honey, and olive tapenade.',
        rating: 4.3, popularity: 78, isVeg: true, isBestseller: false, isChefSpecial: false,
        calories: '280 kcal', prepTime: '12 min', date: '2026-05-30',
        ingredients: 'Ciabatta, cherry tomatoes, basil, ricotta, honey, olives, garlic, olive oil',
        notes: 'A trio of Mediterranean flavors. Vegan option available (without ricotta).'
    }
];

/* ============================================================
   UTILITY: HTML Sanitization (XSS Prevention)
   ============================================================ */
function escapeHTML(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

/* ============================================================
   UTILITY: Focus Trap for Modals
   ============================================================ */
function trapFocus(element) {
    const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusableEls = element.querySelectorAll(focusableSelectors);
    if (focusableEls.length === 0) return null;

    const firstFocusable = focusableEls[0];
    const lastFocusable = focusableEls[focusableEls.length - 1];

    function handler(e) {
        if (e.key !== 'Tab') return;
        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    }

    element.addEventListener('keydown', handler);
    firstFocusable.focus();

    // Return cleanup function
    return function () {
        element.removeEventListener('keydown', handler);
    };
}

/* ============================================================
   2. DOM READY — Initialize Everything
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initScrollProgress();
    initNavbar();
    initDarkMode();
    initHero();
    initCounters();
    initCountdownTimers();
    hydrateMenuData();
    initMenu();
    initCart();
    initLightbox();
    initTestimonials();
    initFAQ();
    initForms();
    initCookieConsent();
    initBackToTop();
    initScrollReveal();
    initRestaurantStatus();
    initDynamicCopyright();
    initStickyCTA();
    initExitIntent();
});

/* ============================================================
   3. PRELOADER
   ============================================================ */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 2000);
    });
    // Fallback: hide after 5 seconds max
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 5000);
}

/* ============================================================
   4. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
    const progressFill = document.querySelector('.progress-fill');
    if (!progressFill) return;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) return;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressFill.style.width = scrollPercent + '%';
    }, { passive: true });
}

/* ============================================================
   5. NAVBAR — Sticky, Scroll Shadow, Mobile Menu, Active Link
   ============================================================ */
function initNavbar() {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!header || !hamburger || !navMenu) return;

    // Sticky navbar with shadow on scroll
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', navMenu.classList.contains('open'));
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
            }
        });
    }, { passive: true });
}

/* ============================================================
   6. DARK MODE
   ============================================================ */
function initDarkMode() {
    const toggle = document.getElementById('dark-mode-toggle');
    if (!toggle) return;
    const icon = toggle.querySelector('i');
    const saved = localStorage.getItem('gs-dark-mode');

    if (saved === 'true') {
        document.body.classList.add('dark-mode');
        if (icon) icon.className = 'fas fa-sun';
    }

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('gs-dark-mode', isDark);
    });
}

/* ============================================================
   7. HERO — Scroll indicator fades on scroll
   ============================================================ */
function initHero() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (!scrollIndicator) return;
    window.addEventListener('scroll', () => {
        scrollIndicator.style.opacity = window.scrollY > 200 ? '0' : '1';
    }, { passive: true });
}

/* ============================================================
   8. COUNTER ANIMATION (About Section Statistics)
   ============================================================ */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;
    let animated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            if (isNaN(target)) return;
            const duration = 2000;
            const start = 0;
            const startTime = performance.now();

            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease-out cubic
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easedProgress * (target - start) + start);
                counter.textContent = current.toLocaleString();
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };
            requestAnimationFrame(update);
        });
    };

    // Use IntersectionObserver to trigger counters once
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) observer.observe(statsGrid);
}

/* ============================================================
   9. COUNTDOWN TIMERS (Special Offers) — Fixed interval leak
   ============================================================ */
function initCountdownTimers() {
    const timers = document.querySelectorAll('.offer-timer');
    timers.forEach(timer => {
        const hoursToAdd = parseInt(timer.getAttribute('data-hours')) || 24;
        const endTime = new Date().getTime() + hoursToAdd * 3600 * 1000;

        const updateTimer = () => {
            const now = new Date().getTime();
            const diff = endTime - now;

            if (diff <= 0) {
                timer.querySelectorAll('.timer-num').forEach(el => el.textContent = '00');
                clearInterval(intervalId); // FIX: Clear interval when done
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            const hoursEl = timer.querySelector('[data-type="hours"]');
            const minutesEl = timer.querySelector('[data-type="minutes"]');
            const secondsEl = timer.querySelector('[data-type="seconds"]');

            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        };

        updateTimer();
        const intervalId = setInterval(updateTimer, 1000);
    });
}

/* ============================================================
   10. MENU — Render, Filter, Search, Sort, Quick View
   ============================================================ */
function initMenu() {
    const grid = document.getElementById('menu-grid');
    const searchInput = document.getElementById('menu-search-input');
    const sortSelect = document.getElementById('menu-sort-select');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const noResults = document.getElementById('menu-no-results');

    if (!grid) return;

    let currentCategory = 'all';
    let currentSearch = '';
    let currentSort = 'popularity';

    // Render menu cards
    function renderMenu() {
        let filtered = [...menuData];

        // Filter by category
        if (currentCategory !== 'all') {
            filtered = filtered.filter(item => item.category === currentCategory);
        }

        // Filter by search
        if (currentSearch) {
            const query = currentSearch.toLowerCase();
            filtered = filtered.filter(item =>
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query)
            );
        }

        // Sort
        switch (currentSort) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'popularity':
            default:
                filtered.sort((a, b) => b.popularity - a.popularity);
                break;
        }

        // Show/hide no results
        if (noResults) noResults.style.display = filtered.length === 0 ? 'block' : 'none';

        // Build HTML — with escapeHTML for XSS prevention
        grid.innerHTML = filtered.map(item => {
            const stars = getStarsHTML(item.rating);
            const badges = [];
            if (item.isVeg) badges.push('<span class="menu-badge badge-veg">Veg</span>');
            else badges.push('<span class="menu-badge badge-non-veg">Non-Veg</span>');
            if (item.isBestseller) badges.push('<span class="menu-badge badge-bestseller">Bestseller</span>');
            if (item.isChefSpecial) badges.push('<span class="menu-badge badge-chef-special">Chef Special</span>');
            
            if (item.isVegan) badges.push('<span class="menu-badge" style="background:#2e7d32;color:white;">Vegan</span>');
            if (item.isGlutenFree) badges.push('<span class="menu-badge" style="background:#f57c00;color:white;">GF</span>');
            
            let spiceHTML = '';
            if (item.spiceLevel) {
                const spiceCount = Math.min(item.spiceLevel, 3);
                spiceHTML = `<div class="menu-spice" title="Spice Level ${spiceCount}" style="position:absolute; bottom:15px; left:15px; font-size:1.1rem; background:rgba(0,0,0,0.5); padding:2px 8px; border-radius:15px; backdrop-filter:blur(4px); z-index:2;">` + '🌶️'.repeat(spiceCount) + `</div>`;
            }

            return `
                <div class="menu-card reveal-up" data-id="${escapeHTML(item.id)}">
                    <div class="menu-card-img">
                        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">
                        <div class="menu-card-badges">${badges.join('')}</div>
                        ${spiceHTML}
                        <button class="menu-card-quick-view" data-id="${escapeHTML(item.id)}" aria-label="Quick view ${escapeHTML(item.name)}" title="Quick View">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                    <div class="menu-card-body">
                        <h3>${escapeHTML(item.name)}</h3>
                        <p class="menu-card-desc">${escapeHTML(item.description)}</p>
                        <div class="menu-card-rating">${stars} <span>(${item.rating})</span></div>
                        <div class="menu-card-footer">
                            <span class="menu-card-price">$${item.price.toFixed(2)}</span>
                            <button class="btn btn-primary btn-sm add-to-cart-btn"
                                data-id="${escapeHTML(item.id)}" data-name="${escapeHTML(item.name)}"
                                data-price="${item.price}" data-img="${escapeHTML(item.image)}">
                                <i class="fas fa-cart-plus"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Re-attach event listeners
        attachMenuEvents();
        // Re-observe for scroll reveal
        observeNewElements();
    }

    // Star rating HTML
    function getStarsHTML(rating) {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
            else if (i - rating < 1) html += '<i class="fas fa-star-half-alt"></i>';
            else html += '<i class="far fa-star"></i>';
        }
        return html;
    }

    // Attach events to dynamically created elements
    function attachMenuEvents() {
        // Quick view buttons
        document.querySelectorAll('.menu-card-quick-view').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                openFoodModal(id);
            });
        });

        // Add to cart buttons (menu cards)
        document.querySelectorAll('.menu-card .add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                addToCart({
                    id: btn.dataset.id,
                    name: btn.dataset.name,
                    price: parseFloat(btn.dataset.price),
                    image: btn.dataset.img
                });
            });
        });
    }

    // Category filter
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentCategory = btn.dataset.category;
            renderMenu();
        });
    });

    // Search with debounce
    let searchTimeout;
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentSearch = e.target.value;
                renderMenu();
            }, 200);
        });
    }

    // Sort
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderMenu();
        });
    }

    // Initial render
    renderMenu();
}

/* ============================================================
   11. FOOD DETAILS MODAL (Quick View) — Fixed event leak
   ============================================================ */
let foodModalCleanup = null;

function openFoodModal(id) {
    const item = menuData.find(m => m.id === id);
    if (!item) return;

    const modal = document.getElementById('food-modal');
    if (!modal) return;

    document.getElementById('modal-food-img').src = item.image;
    document.getElementById('modal-food-img').alt = item.name;
    document.getElementById('modal-food-name').textContent = item.name;
    document.getElementById('modal-food-desc').textContent = item.description;
    document.getElementById('modal-food-calories').textContent = item.calories;
    document.getElementById('modal-food-time').textContent = item.prepTime;
    document.getElementById('modal-food-category').textContent = item.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    document.getElementById('modal-food-rating').textContent = item.rating + ' / 5';
    document.getElementById('modal-food-ingredients').textContent = item.ingredients;
    document.getElementById('modal-food-notes').textContent = item.notes;
    document.getElementById('modal-food-price').textContent = '$' + item.price.toFixed(2);

    // Store previous focus for restoration
    const previousFocus = document.activeElement;

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        if (foodModalCleanup) { foodModalCleanup(); foodModalCleanup = null; }
        if (previousFocus) previousFocus.focus();
    }

    // Add to cart from modal
    const modalCartBtn = document.getElementById('modal-add-to-cart');
    modalCartBtn.onclick = () => {
        addToCart({ id: item.id, name: item.name, price: item.price, image: item.image });
        closeModal();
    };

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Close button
    modal.querySelector('.modal-close').onclick = closeModal;

    // Click overlay to close — use named handler to avoid leak
    function onOverlayClick(e) {
        if (e.target === modal) closeModal();
    }
    modal.addEventListener('click', onOverlayClick, { once: true });

    // Focus trap
    foodModalCleanup = trapFocus(modal);
}

/* ============================================================
   12. SHOPPING CART SYSTEM
   ============================================================ */
let cart = [];

function initCart() {
    // Load cart from localStorage
    const saved = localStorage.getItem('gs-cart');
    if (saved) {
        try { cart = JSON.parse(saved); } catch (e) { cart = []; }
    }

    const toggleBtn = document.getElementById('cart-toggle');
    const closeBtn = document.getElementById('cart-close');
    const overlay = document.getElementById('cart-overlay');
    const sidebar = document.getElementById('cart-sidebar');
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    const clearBtn = document.getElementById('cart-clear-btn');
    const browseMenuBtn = document.getElementById('cart-browse-menu');

    if (!toggleBtn || !closeBtn || !overlay || !sidebar) return;

    let cartFocusCleanup = null;

    const openCart = () => {
        sidebar.classList.add('open');
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
        cartFocusCleanup = trapFocus(sidebar);
    };

    const closeCart = () => {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
        document.body.style.overflow = '';
        if (cartFocusCleanup) { cartFocusCleanup(); cartFocusCleanup = null; }
    };

    toggleBtn.addEventListener('click', openCart);
    closeBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    if (browseMenuBtn) {
        browseMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeCart();
            document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            closeCart();
            openCheckout();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            cart = [];
            saveCart();
            renderCart();
        });
    }

    // Chef's Special add-to-cart buttons
    document.querySelectorAll('.chef-card .add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart({
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image: btn.dataset.img
            });
        });
    });

    renderCart();
}

function addToCart(item) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    saveCart();
    renderCart();
    showCartBump();
    showToast(`${escapeHTML(item.name)} added to cart!`);
}

function saveCart() {
    localStorage.setItem('gs-cart', JSON.stringify(cart));
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartSummary = document.getElementById('cart-summary');
    const cartCount = document.getElementById('cart-count');

    if (!cartItems || !cartCount) return;

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    // FIX: Hide cart badge when count is 0
    if (totalItems === 0) {
        cartCount.classList.add('hidden');
    } else {
        cartCount.classList.remove('hidden');
    }

    if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartSummary) cartSummary.style.display = 'none';
        // Clear all cart items except the empty message
        const items = cartItems.querySelectorAll('.cart-item');
        items.forEach(el => el.remove());
        return;
    }

    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';

    // Build cart items HTML with sanitized content
    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item" data-id="${escapeHTML(item.id)}">
                <div class="cart-item-img">
                    <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
                </div>
                <div class="cart-item-info">
                    <h4>${escapeHTML(item.name)}</h4>
                    <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
                </div>
                <div class="cart-item-qty">
                    <button class="cart-qty-minus" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity">-</button>
                    <span>${item.qty}</span>
                    <button class="cart-qty-plus" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity">+</button>
                </div>
                <button class="cart-item-remove" data-id="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.name)}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });

    // Keep the empty div but insert items before it
    const items = cartItems.querySelectorAll('.cart-item');
    items.forEach(el => el.remove());
    if (cartEmpty) cartEmpty.insertAdjacentHTML('beforebegin', html);

    // Update totals
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    const subtotalEl = document.getElementById('cart-subtotal');
    const taxEl = document.getElementById('cart-tax');
    const totalEl = document.getElementById('cart-total');
    if (subtotalEl) subtotalEl.textContent = '$' + subtotal.toFixed(2);
    if (taxEl) taxEl.textContent = '$' + tax.toFixed(2);
    if (totalEl) totalEl.textContent = '$' + total.toFixed(2);

    // Attach quantity / remove handlers
    cartItems.querySelectorAll('.cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(c => c.id === btn.dataset.id);
            if (item) { item.qty++; saveCart(); renderCart(); }
        });
    });

    cartItems.querySelectorAll('.cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(c => c.id === btn.dataset.id);
            if (item) {
                item.qty--;
                if (item.qty <= 0) cart = cart.filter(c => c.id !== item.id);
                saveCart();
                renderCart();
            }
        });
    });

    cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            cart = cart.filter(c => c.id !== btn.dataset.id);
            saveCart();
            renderCart();
        });
    });
}

function showCartBump() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    badge.classList.remove('bump');
    void badge.offsetWidth; // Force reflow
    badge.classList.add('bump');
}

/* ============================================================
   13. CHECKOUT MODAL — Fixed event listener leak
   ============================================================ */
let checkoutCleanup = null;

function openCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }

    const modal = document.getElementById('checkout-modal');
    if (!modal) return;

    const previousFocus = document.activeElement;

    // Populate order summary
    const itemsList = document.getElementById('checkout-items-list');
    if (itemsList) {
        itemsList.innerHTML = cart.map(item => `
            <div class="checkout-item">
                <span>${escapeHTML(item.name)} × ${item.qty}</span>
                <span>$${(item.price * item.qty).toFixed(2)}</span>
            </div>
        `).join('');
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    const subtotalEl = document.getElementById('checkout-subtotal');
    const taxEl = document.getElementById('checkout-tax');
    const totalEl = document.getElementById('checkout-total');
    if (subtotalEl) subtotalEl.textContent = '$' + subtotal.toFixed(2);
    if (taxEl) taxEl.textContent = '$' + tax.toFixed(2);
    if (totalEl) totalEl.textContent = '$' + total.toFixed(2);

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        if (checkoutCleanup) { checkoutCleanup(); checkoutCleanup = null; }
        if (previousFocus) previousFocus.focus();
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Close modal
    modal.querySelector('.modal-close').onclick = closeModal;

    function onOverlayClick(e) {
        if (e.target === modal) closeModal();
    }
    modal.addEventListener('click', onOverlayClick, { once: true });

    // Focus trap
    checkoutCleanup = trapFocus(modal);

    // Checkout form submission
    const form = document.getElementById('checkout-form');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            if (!validateCheckout()) return;

            // Success
            cart = [];
            saveCart();
            renderCart();
            closeModal();
            form.reset();
            showSuccessPopup('Order Placed Successfully!', 'Thank you for your order. Your delicious food is being prepared and will be delivered soon!');
        };
    }
}

function validateCheckout() {
    let valid = true;
    const fields = [
        { id: 'checkout-name', msg: 'Full name is required' },
        { id: 'checkout-phone', msg: 'Valid phone number is required' },
        { id: 'checkout-email', msg: 'Valid email is required' },
        { id: 'checkout-address', msg: 'Address is required' },
        { id: 'checkout-city', msg: 'City is required' },
        { id: 'checkout-zip', msg: 'Zip code is required' }
    ];

    fields.forEach(f => {
        const input = document.getElementById(f.id);
        const error = document.getElementById(f.id + '-error');
        if (!input) return;
        input.classList.remove('error');
        if (error) error.textContent = '';

        if (!input.value.trim()) {
            input.classList.add('error');
            if (error) error.textContent = f.msg;
            valid = false;
        }
    });

    // Email validation
    const email = document.getElementById('checkout-email');
    const emailError = document.getElementById('checkout-email-error');
    if (email && email.value && !isValidEmail(email.value)) {
        email.classList.add('error');
        if (emailError) emailError.textContent = 'Please enter a valid email';
        valid = false;
    }

    return valid;
}

/* ============================================================
   14. SUCCESS POPUP — Fixed event listener leak
   ============================================================ */
function showSuccessPopup(title, message) {
    const popup = document.getElementById('success-popup');
    if (!popup) return;

    const titleEl = document.getElementById('success-title');
    const messageEl = document.getElementById('success-message');
    if (titleEl) titleEl.textContent = title;
    if (messageEl) messageEl.textContent = message;

    popup.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    function closePopup() {
        popup.style.display = 'none';
        document.body.style.overflow = '';
    }

    const closeBtn = document.getElementById('success-close-btn');
    if (closeBtn) closeBtn.onclick = closePopup;

    popup.addEventListener('click', (e) => {
        if (e.target === popup) closePopup();
    }, { once: true });
}

/* ============================================================
   15. TOAST NOTIFICATION
   ============================================================ */
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    toast.style.cssText = `
        position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
        background: linear-gradient(135deg, #3B2F2F, #5C4A4A); color: #F8F5F0;
        padding: 12px 24px; border-radius: 12px; font-size: 0.9rem;
        z-index: 50000; box-shadow: 0 8px 30px rgba(0,0,0,0.3);
        display: flex; align-items: center; gap: 8px;
        animation: fadeInUp 0.3s ease;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

/* ============================================================
   16. LIGHTBOX (Gallery) — with focus trap
   ============================================================ */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    if (!lightbox || !lightboxImg) return;

    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');

    let currentIndex = 0;
    let lightboxFocusCleanup = null;
    const images = [];

    galleryItems.forEach((item, index) => {
        const src = item.getAttribute('data-src');
        images.push(src);
        item.addEventListener('click', () => {
            currentIndex = index;
            showLightboxImage();
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            lightboxFocusCleanup = trapFocus(lightbox);
        });
    });

    function showLightboxImage() {
        lightboxImg.src = images[currentIndex];
        lightboxImg.alt = `Gallery image ${currentIndex + 1} of ${images.length}`;
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showLightboxImage();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % images.length;
            showLightboxImage();
        });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display !== 'flex') return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') { currentIndex = (currentIndex - 1 + images.length) % images.length; showLightboxImage(); }
        if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % images.length; showLightboxImage(); }
    });

    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
        if (lightboxFocusCleanup) { lightboxFocusCleanup(); lightboxFocusCleanup = null; }
    }
}

/* ============================================================
   17. TESTIMONIALS CAROUSEL — with null guards
   ============================================================ */
function initTestimonials() {
    const track = document.getElementById('testimonial-track');
    if (!track) return;

    const cards = track.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    const dotsContainer = document.getElementById('testimonial-dots');

    if (!cards.length || !dotsContainer) return;

    let current = 0;
    const total = cards.length;

    // Create dots
    for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    }

    function goTo(index) {
        current = index;
        track.style.transform = `translateX(-${current * 100}%)`;
        updateDots();
    }

    function updateDots() {
        dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === current);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goTo((current - 1 + total) % total);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goTo((current + 1) % total);
        });
    }

    // Auto slide every 5 seconds
    let autoSlide = setInterval(() => goTo((current + 1) % total), 5000);

    // Pause on hover
    const slider = document.querySelector('.testimonial-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
        slider.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => goTo((current + 1) % total), 5000);
        });
    }

    // Touch swipe support
    let startX = 0;
    let endX = 0;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].screenX;
        clearInterval(autoSlide);
    }, {passive: true});

    track.addEventListener('touchmove', (e) => {
        endX = e.changedTouches[0].screenX;
    }, {passive: true});

    track.addEventListener('touchend', (e) => {
        if (startX - endX > 50) {
            goTo((current + 1) % total); // Swipe left (next)
        } else if (endX - startX > 50) {
            goTo((current - 1 + total) % total); // Swipe right (prev)
        }
        autoSlide = setInterval(() => goTo((current + 1) % total), 5000);
    });
}

/* ============================================================
   18. FAQ ACCORDION
   ============================================================ */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => {
                i.classList.remove('active');
                const q = i.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });

            // Open clicked (if it wasn't already open)
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/* ============================================================
   19. FORM VALIDATION (Reservation, Contact, Newsletter)
   ============================================================ */
function initForms() {
    // Reservation Form
    const resForm = document.getElementById('reservation-form');
    if (resForm) {
        // Set min date to today
        const dateInput = document.getElementById('res-date');
        if (dateInput) {
            dateInput.min = new Date().toISOString().split('T')[0];
        }

        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateReservation()) {
                resForm.reset();
                showSuccessPopup('Reservation Confirmed!', 'Your table has been reserved successfully. We look forward to welcoming you at Golden Spoon!');
            }
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateContact()) {
                contactForm.reset();
                showSuccessPopup('Message Sent!', 'Thank you for contacting us. We\'ll get back to you within 24 hours.');
            }
        });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletter-email');
            const error = document.getElementById('newsletter-error');

            if (!email || !email.value.trim() || !isValidEmail(email.value)) {
                if (error) error.textContent = 'Please enter a valid email address';
                if (email) email.style.borderColor = 'var(--clr-red)';
                return;
            }

            if (error) error.textContent = '';
            email.style.borderColor = '';
            email.value = '';
            showSuccessPopup('Subscribed!', 'Welcome to the Golden Spoon family! Use code GOLD10 for 10% off your next order.');
        });
    }
}

function validateReservation() {
    let valid = true;
    const fields = [
        { id: 'res-name', msg: 'Please enter your name' },
        { id: 'res-email', msg: 'Please enter a valid email' },
        { id: 'res-phone', msg: 'Please enter your phone number' },
        { id: 'res-guests', msg: 'Please select number of guests' },
        { id: 'res-date', msg: 'Please select a date' },
        { id: 'res-time', msg: 'Please select a time' }
    ];

    fields.forEach(f => {
        const input = document.getElementById(f.id);
        const error = document.getElementById(f.id + '-error');
        if (!input) return;
        input.classList.remove('error');
        if (error) error.textContent = '';

        if (!input.value.trim()) {
            input.classList.add('error');
            if (error) error.textContent = f.msg;
            valid = false;
        }
    });

    // Email validation
    const email = document.getElementById('res-email');
    if (email && email.value && !isValidEmail(email.value)) {
        email.classList.add('error');
        const emailError = document.getElementById('res-email-error');
        if (emailError) emailError.textContent = 'Please enter a valid email';
        valid = false;
    }

    // Date validation — must be today or future
    const date = document.getElementById('res-date');
    if (date && date.value) {
        const selected = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
            date.classList.add('error');
            const dateError = document.getElementById('res-date-error');
            if (dateError) dateError.textContent = 'Date must be today or later';
            valid = false;
        }
    }

    return valid;
}

function validateContact() {
    let valid = true;
    const fields = [
        { id: 'contact-name', msg: 'Please enter your name' },
        { id: 'contact-email', msg: 'Please enter a valid email' },
        { id: 'contact-message', msg: 'Please enter your message' }
    ];

    fields.forEach(f => {
        const input = document.getElementById(f.id);
        const error = document.getElementById(f.id + '-error');
        if (!input) return;
        input.classList.remove('error');
        if (error) error.textContent = '';

        if (!input.value.trim()) {
            input.classList.add('error');
            if (error) error.textContent = f.msg;
            valid = false;
        }
    });

    const email = document.getElementById('contact-email');
    if (email && email.value && !isValidEmail(email.value)) {
        email.classList.add('error');
        const emailError = document.getElementById('contact-email-error');
        if (emailError) emailError.textContent = 'Please enter a valid email';
        valid = false;
    }

    return valid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================================================
   20. COOKIE CONSENT
   ============================================================ */
function initCookieConsent() {
    const banner = document.getElementById('cookie-consent');
    const acceptBtn = document.getElementById('cookie-accept');
    const declineBtn = document.getElementById('cookie-decline');

    if (!banner || !acceptBtn || !declineBtn) return;

    // Check if already decided
    const consent = localStorage.getItem('gs-cookie-consent');
    if (!consent) {
        setTimeout(() => {
            banner.style.display = 'block';
        }, 3000);
    }

    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('gs-cookie-consent', 'accepted');
        banner.style.display = 'none';
    });

    declineBtn.addEventListener('click', () => {
        localStorage.setItem('gs-cookie-consent', 'declined');
        banner.style.display = 'none';
    });
}

/* ============================================================
   21. BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================================
   22. SCROLL REVEAL ANIMATION (IntersectionObserver)
   ============================================================ */
function initScrollReveal() {
    observeNewElements();
}

function observeNewElements() {
    const revealElements = document.querySelectorAll('.reveal-fade:not(.revealed), .reveal-up:not(.revealed), .reveal-left:not(.revealed), .reveal-right:not(.revealed)');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));
}

/* ============================================================
   23. RESTAURANT OPEN/CLOSED STATUS
   ============================================================ */
function initRestaurantStatus() {
    const statusEl = document.getElementById('restaurant-status');
    if (!statusEl) return;

    const dot = statusEl.querySelector('.status-dot');
    const text = statusEl.querySelector('.status-text');
    if (!dot || !text) return;

    function updateStatus() {
        const now = new Date();
        const day = now.getDay(); // 0=Sun, 1=Mon, ...
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const timeDecimal = hours + minutes / 60;

        let openTime = 11; // 11:00 AM
        let closeTime = 23; // 11:00 PM

        // Friday & Saturday: open until midnight (24)
        if (day === 5 || day === 6) {
            closeTime = 24;
        }
        // Saturday & Sunday: open from 10:00 AM
        if (day === 0 || day === 6) {
            openTime = 10;
        }

        const isOpen = timeDecimal >= openTime && timeDecimal < closeTime;

        if (isOpen) {
            statusEl.classList.remove('closed');
            text.textContent = 'Open Now';
            dot.style.background = '#4CAF50';
        } else {
            statusEl.classList.add('closed');
            text.textContent = 'Closed';
            dot.style.background = '#A11217';
        }
    }

    updateStatus();
    setInterval(updateStatus, 60000); // Update every minute
}

/* ============================================================
   24. DYNAMIC COPYRIGHT YEAR
   ============================================================ */
function initDynamicCopyright() {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ============================================================
   25. KEYBOARD ACCESSIBILITY — ESC to close modals
   ============================================================ */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modal
        const modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(modal => {
            if (modal.style.display === 'flex') {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });

        // Close cart sidebar
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.getElementById('cart-overlay');
        if (sidebar && sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
            if (overlay) overlay.style.display = 'none';
            document.body.style.overflow = '';
        }

        // Close mobile nav
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        if (navMenu && navMenu.classList.contains('open')) {
            if (hamburger) hamburger.classList.remove('active');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        }
    }
});

/* ============================================================
   SCROLL-DRIVEN FRAME ANIMATION — Fixed canvas scale bug
   ============================================================ */
(function () {
    const FRAME_COUNT = 217;
    const FRAME_DIR = 'ezgif-84ab854fb49d4c93-jpg';

    // DOM Elements
    const section = document.getElementById('home');
    const canvas = document.getElementById('scroll-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const progressFill = document.querySelector('.scroll-anim-progress-fill');
    const hint = document.getElementById('scroll-anim-hint');
    const heroContent = document.getElementById('scroll-hero-content');
    const textOverlays = [
        document.getElementById('scroll-anim-text-1'),
        document.getElementById('scroll-anim-text-2'),
        document.getElementById('scroll-anim-text-3')
    ];

    if (!section || !canvas || !ctx) return;

    // Frame image storage
    const frames = [];
    let loadedCount = 0;
    let currentFrame = 0;
    let animFrameId = null;

    // Generate frame file path
    function getFramePath(index) {
        const num = String(index + 1).padStart(3, '0');
        return `${FRAME_DIR}/ezgif-frame-${num}.jpg`;
    }

    // FIX: Reset transform before applying new scale to prevent accumulation
    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
        ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform
        ctx.scale(dpr, dpr);
        // Redraw current frame after resize
        drawFrame(currentFrame);
    }

    // Draw a specific frame on the canvas (cover fit)
    function drawFrame(index) {
        const img = frames[index];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const canvasW = window.innerWidth;
        const canvasH = window.innerHeight;
        const imgW = img.naturalWidth;
        const imgH = img.naturalHeight;

        // Calculate "cover" dimensions
        const scale = Math.max(canvasW / imgW, canvasH / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const drawX = (canvasW - drawW) / 2;
        const drawY = (canvasH - drawH) / 2;

        ctx.clearRect(0, 0, canvasW, canvasH);
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
    }

    // Pre-load all frames
    function preloadFrames() {
        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = function () {
                loadedCount++;
                if (i === 0) {
                    drawFrame(0);
                }
            };
            frames.push(img);
        }
    }

    // Calculate which frame to show based on scroll position
    function getScrollProgress() {
        const rect = section.getBoundingClientRect();
        const sectionTop = -rect.top;
        const sectionHeight = section.offsetHeight - window.innerHeight;
        if (sectionHeight <= 0) return 0;
        const progress = Math.max(0, Math.min(1, sectionTop / sectionHeight));
        return progress;
    }

    // Update overlay text based on scroll progress
    function updateOverlayText(progress) {
        if (heroContent) {
            if (progress > 0.05) {
                heroContent.style.opacity = '0';
                heroContent.style.pointerEvents = 'none';
            } else {
                heroContent.style.opacity = '1';
                heroContent.style.pointerEvents = 'auto';
            }
        }

        const ranges = [
            { start: 0.05, end: 0.25 },
            { start: 0.35, end: 0.55 },
            { start: 0.65, end: 0.85 }
        ];

        textOverlays.forEach((el, i) => {
            if (!el) return;
            const range = ranges[i];
            if (progress >= range.start && progress <= range.end) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        });
    }

    // Main scroll handler
    function onScroll() {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const progress = getScrollProgress();
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(progress * (FRAME_COUNT - 1))
        );

        if (frameIndex !== currentFrame) {
            currentFrame = frameIndex;
            drawFrame(currentFrame);
        }

        if (progressFill) {
            progressFill.style.height = (progress * 100) + '%';
        }

        if (hint) {
            if (progress > 0.03) {
                hint.classList.add('hidden');
            } else {
                hint.classList.remove('hidden');
            }
        }

        updateOverlayText(progress);
    }

    // Throttled scroll with requestAnimationFrame
    let ticking = false;
    function handleScroll() {
        if (!ticking) {
            ticking = true;
            animFrameId = requestAnimationFrame(function () {
                onScroll();
                ticking = false;
            });
        }
    }

    // Initialize
    function init() {
        resizeCanvas();
        preloadFrames();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', resizeCanvas);

        setTimeout(function () {
            onScroll();
        }, 100);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

/* ============================================================
   22. NEW PREMIUM FEATURES (PHASE 4 & 5)
   ============================================================ */

function hydrateMenuData() {
    // Add dietary and spice fields dynamically
    menuData.forEach(item => {
        // Vegans
        if (['m2', 'm5', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm18'].includes(item.id)) {
            item.isVegan = (item.id === 'm16' || item.id === 'm18' || item.id === 'm15');
        }
        // Gluten Free
        if (['m2', 'm3', 'm4', 'm6', 'm7', 'm8', 'm9', 'm11', 'm14', 'm15', 'm16', 'm17'].includes(item.id)) {
            item.isGlutenFree = true;
        }
        // Spice level
        if (item.id === 'm1' || item.id === 'm8') item.spiceLevel = 1;
        if (item.id === 'm4') item.spiceLevel = 2;
        if (item.id === 'm3' || item.id === 'm9') item.spiceLevel = 3;
    });
}

function initStickyCTA() {
    const stickyCTA = document.getElementById('sticky-cta');
    const heroSection = document.getElementById('home');
    const reservationSection = document.getElementById('reservation');
    
    if (!stickyCTA || !heroSection) return;

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        const heroBottom = heroSection.offsetHeight;
        let reservationTop = Infinity;
        
        if (reservationSection) {
            reservationTop = reservationSection.offsetTop - window.innerHeight;
        }

        if (scrollPos > heroBottom && scrollPos < reservationTop) {
            stickyCTA.classList.add('visible');
        } else {
            stickyCTA.classList.remove('visible');
        }
    }, { passive: true });
}

function initExitIntent() {
    const exitPopup = document.getElementById('exit-popup');
    if (!exitPopup) return;
    
    // Check if already shown
    if (localStorage.getItem('exitIntentShown') === 'true') return;

    const closeBtn = document.getElementById('exit-close');
    const declineBtn = document.getElementById('exit-decline');
    const form = document.getElementById('exit-form');
    let cleanupFocus = null;

    function showPopup() {
        if (localStorage.getItem('exitIntentShown') === 'true') return;
        exitPopup.style.display = 'flex';
        localStorage.setItem('exitIntentShown', 'true');
        cleanupFocus = trapFocus(exitPopup);
    }

    function hidePopup() {
        exitPopup.style.display = 'none';
        if (cleanupFocus) cleanupFocus();
    }

    // Trigger on mouse leave (desktop)
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY <= 0) {
            showPopup();
        }
    });

    closeBtn.addEventListener('click', hidePopup);
    if (declineBtn) declineBtn.addEventListener('click', hidePopup);
    
    exitPopup.addEventListener('click', (e) => {
        if (e.target === exitPopup) hidePopup();
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('exit-email').value;
            const error = document.getElementById('exit-error');
            
            if (!email || !/\S+@\S+\.\S+/.test(email)) {
                error.textContent = 'Please enter a valid email address';
                return;
            }
            
            error.textContent = '';
            form.innerHTML = '<div class="success-message"><i class="fas fa-check-circle" style="color:var(--clr-golden);font-size:2rem;margin-bottom:10px;"></i><p>Offer claimed! Check your email for your dessert voucher.</p></div>';
            setTimeout(hidePopup, 3000);
        });
    }
}
