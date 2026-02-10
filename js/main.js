/* =====================================
   SHOPNIX MAIN JAVASCRIPT
   All interactive functionality
   ===================================== */

// DOM Elements
const dom = {
    preloader: document.getElementById('preloader'),
    header: document.getElementById('header'),
    themeToggle: document.getElementById('themeToggle'),
    cartBtn: document.getElementById('cartBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    closeCart: document.getElementById('closeCart'),
    drawerOverlay: document.getElementById('drawerOverlay'),
    cartItems: document.getElementById('cartItems'),
    emptyCart: document.getElementById('emptyCart'),
    cartCount: document.getElementById('cartCount'),
    wishlistBtn: document.getElementById('wishlistBtn'),
    wishlistModal: document.getElementById('wishlistModal'),
    closeWishlist: document.getElementById('closeWishlist'),
    wishlistOverlay: document.getElementById('wishlistOverlay'),
    wishlistItems: document.getElementById('wishlistItems'),
    emptyWishlist: document.getElementById('emptyWishlist'),
    wishlistCount: document.getElementById('wishlistCount'),
    categoriesBtn: document.getElementById('categoriesBtn'),
    categoriesMenu: document.getElementById('categoriesMenu'),
    categoriesGrid: document.getElementById('categoriesGrid'),
    productsGrid: document.getElementById('productsGrid'),
    searchInput: document.querySelector('.search-input'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    heroImageCard: document.getElementById('heroImageCard'),
    footerDescription: document.getElementById('footerDescription'),
    socialLinks: document.getElementById('socialLinks'),
    newsletterForm: document.getElementById('newsletterForm'),
    currentYear: document.getElementById('currentYear')
};

// App State
const state = {
    cart: [],
    wishlist: [],
    theme: localStorage.getItem('theme') || ShopnixConfig.defaultTheme,
    categories: ShopnixConfig.header.categories,
    products: ShopnixConfig.products,
    featuredCategories: ShopnixConfig.featuredCategories,
    isCartOpen: false,
    isWishlistOpen: false
};

// Initialize App
function initApp() {
    // Set current year
    dom.currentYear.textContent = new Date().getFullYear();
    
    // Initialize theme
    initTheme();
    
    // Initialize dynamic content
    initDynamicContent();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize animations
    initAnimations();
    
    // Load saved data
    loadSavedData();
    
    // Hide preloader
    setTimeout(() => {
        dom.preloader.style.opacity = '0';
        dom.preloader.style.visibility = 'hidden';
    }, 1000);
}

// Initialize Theme
function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeToggle();
    
    // Save theme preference
    localStorage.setItem('theme', state.theme);
}

// Update Theme Toggle Icon
function updateThemeToggle() {
    const sunIcon = dom.themeToggle.querySelector('.sun-icon');
    const moonIcon = dom.themeToggle.querySelector('.moon-icon');
    
    if (state.theme === 'dark') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
}

// Toggle Theme - FULL DARK THEME
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  // Apply theme to entire site
  document.documentElement.setAttribute('data-theme', newTheme);
  
  // Save to localStorage
  localStorage.setItem('theme', newTheme);
  
  // Update toggle button
  updateThemeToggle();
  
  // Update all iframes or other windows if needed
  updateAllPagesTheme(newTheme);
}

function updateAllPagesTheme(theme) {
  // Update login page if open in another tab
  try {
    localStorage.setItem('shopnix_theme', theme);
  } catch(e) {
    console.log('Local storage not available');
  }
}

// Initialize Dynamic Content
function initDynamicContent() {
    // Update header logo
    const logoText = document.querySelector('.logo-text');
    if (logoText) {
        logoText.textContent = ShopnixConfig.logoText;
    }
    
    // Update hero section
    if (dom.heroTitle) {
        dom.heroTitle.textContent = ShopnixConfig.hero.headline;
    }
    if (dom.heroSubtitle) {
        dom.heroSubtitle.textContent = ShopnixConfig.hero.subheadline;
    }
    
    // Update footer
    if (dom.footerDescription) {
        dom.footerDescription.textContent = ShopnixConfig.footer.description;
    }
    
    // Render categories dropdown
    renderCategoriesDropdown();
    
    // Render featured categories
    renderFeaturedCategories();
    
    // Render products
    renderProducts();
    
    // Render social links
    renderSocialLinks();
}

// Render Categories Dropdown
function renderCategoriesDropdown() {
    if (!dom.categoriesMenu) return;
    
    const categoriesGrid = dom.categoriesMenu.querySelector('.dropdown-grid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = '';
    
    ShopnixConfig.header.categories.forEach(category => {
        const categoryItem = document.createElement('a');
        categoryItem.href = '#';
        categoryItem.className = 'dropdown-item';
        categoryItem.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            <span>${category}</span>
        `;
        categoriesGrid.appendChild(categoryItem);
    });
}

// Render Featured Categories
function renderFeaturedCategories() {
    if (!dom.categoriesGrid) return;
    
    dom.categoriesGrid.innerHTML = '';
    
    ShopnixConfig.featuredCategories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <div class="category-image">
                <img src="${category.image}" alt="${category.name}" loading="lazy">
                <div class="category-overlay">
                    <h3>${category.name}</h3>
                    <p>${category.productCount} products</p>
                    <button class="btn btn-primary btn-sm explore-category" data-id="${category.id}">
                        Explore
                    </button>
                </div>
            </div>
        `;
        dom.categoriesGrid.appendChild(categoryCard);
    });
    
    // Add hover effect listeners
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('mousemove', handleCardHover);
        card.addEventListener('mouseleave', handleCardLeave);
    });
}

// Render Products
function renderProducts() {
    if (!dom.productsGrid) return;
    
    dom.productsGrid.innerHTML = '';
    
    ShopnixConfig.products.forEach(product => {
        const isInWishlist = state.wishlist.includes(product.id);
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-product-id', product.id);
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.isNew ? '<span class="product-badge new">New</span>' : ''}
                ${product.originalPrice ? `<span class="product-badge sale">Sale</span>` : ''}
                <button class="wishlist-toggle ${isInWishlist ? 'active' : ''}" 
                        data-product-id="${product.id}"
                        aria-label="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" 
                        stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <div class="product-overlay">
                    <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="btn btn-secondary view-details" data-product-id="${product.id}">
                        View Details
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    ${product.originalPrice ? 
                        `<span class="original-price">${ShopnixConfig.currencySymbol}${product.originalPrice}</span>` : 
                        ''}
                    <span class="current-price">${ShopnixConfig.currencySymbol}${product.price}</span>
                </div>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="review-count">(${product.reviewCount})</span>
                </div>
                <span class="product-category">${product.category}</span>
            </div>
        `;
        
        // Make entire card clickable, except when clicking on buttons
        productCard.addEventListener('click', (e) => {
            // Only navigate if not clicking on buttons
            if (!e.target.closest('.wishlist-toggle') && 
                !e.target.closest('.add-to-cart') && 
                !e.target.closest('.view-details')) {
                window.location.href = `product.html?id=${product.id}`;
            }
        });
        
        dom.productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to new product cards
    addProductEventListeners();
}

// Generate Star Rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHTML = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<span class="star full">★</span>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<span class="star half">★</span>';
        } else {
            starsHTML += '<span class="star empty">★</span>';
        }
    }
    
    return starsHTML;
}

// Render Social Links
function renderSocialLinks() {
    if (!dom.socialLinks || !ShopnixConfig.footer.social) return;
    
    dom.socialLinks.innerHTML = '';
    
    ShopnixConfig.footer.social.forEach(social => {
        const link = document.createElement('a');
        link.href = social.url;
        link.className = 'social-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.innerHTML = getSocialIcon(social.platform);
        dom.socialLinks.appendChild(link);
    });
}

// Get Social Icon SVG
function getSocialIcon(platform) {
    const icons = {
        instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
        twitter: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>',
        facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
        pinterest: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14c.5-1 1.5-2.5 4-2.5 2.5 0 3.5 1.5 3.5 4 0 2.5-2 4.5-5 4.5-1.5 0-2.5-.5-3-1l-1 4c-.5 1-1.5 2-4 2-2.5 0-4.5-2-4.5-4.5 0-2.5 1.5-5 4-6.5.5-.5 1.5-1 2.5-1.5 1-.5 2-1 3-1.5.5-.5 1-1.5 1-2.5C14.5 2 16 1 18 1c2.5 0 4 2 4 4.5 0 2.5-2 4.5-4.5 4.5-1.5 0-2.5-.5-3-1l-1 3c.5.5 1.5 1 3 1 3.5 0 6-2.5 6-6.5C22 2 19 0 15.5 0 11 0 8 3.5 8 7.5c0 1.5.5 3 1.5 4l1-2z"/></svg>'
    };
    
    return icons[platform] || '';
}

// Initialize Event Listeners
function initEventListeners() {
    // Theme toggle
    if (dom.themeToggle) {
        dom.themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Cart drawer
    if (dom.cartBtn) {
        dom.cartBtn.addEventListener('click', openCart);
    }
    
    if (dom.closeCart) {
        dom.closeCart.addEventListener('click', closeCart);
    }
    
    if (dom.drawerOverlay) {
        dom.drawerOverlay.addEventListener('click', closeCart);
    }
    
    // Wishlist modal
    if (dom.wishlistBtn) {
        dom.wishlistBtn.addEventListener('click', openWishlist);
    }
    
    if (dom.closeWishlist) {
        dom.closeWishlist.addEventListener('click', closeWishlist);
    }
    
    if (dom.wishlistOverlay) {
        dom.wishlistOverlay.addEventListener('click', closeWishlist);
    }
    
    // Categories dropdown
    if (dom.categoriesBtn) {
        dom.categoriesBtn.addEventListener('click', toggleCategoriesMenu);
    }
    
    // Close categories menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.categories-dropdown')) {
            closeCategoriesMenu();
        }
    });
    
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Newsletter form
    if (dom.newsletterForm) {
        dom.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Search input
    if (dom.searchInput) {
        dom.searchInput.addEventListener('focus', showSearchSuggestions);
    }
    
    // Parallax effect for hero image
    if (dom.heroImageCard) {
        dom.heroImageCard.addEventListener('mousemove', handleParallax);
    }
}

// Add Product Event Listeners
// Add Product Event Listeners
function addProductEventListeners() {
    // Wishlist toggles
    const wishlistToggles = document.querySelectorAll('.wishlist-toggle');
    wishlistToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(toggle.dataset.productId);
            toggleWishlist(productId, toggle);
        });
    });
    
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(button.dataset.productId);
            addToCart(productId);
        });
    });
    
    // View Details buttons
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const productId = parseInt(button.dataset.productId);
            
            if (productId) {
                window.location.href = `product.html?id=${productId}`;
            }
        });
    });
    
    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const image = card.querySelector('.product-image img');
        if (image) {
            card.addEventListener('mousemove', (e) => handleImageHover(e, image));
            card.addEventListener('mouseleave', () => resetImageHover(image));
        }
    });
}

// Handle Header Scroll
function handleHeaderScroll() {
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        dom.header.style.backgroundColor = 'var(--glass-bg)';
        dom.header.style.backdropFilter = 'blur(20px)';
        dom.header.style.boxShadow = 'var(--shadow-sm)';
    } else {
        dom.header.style.backgroundColor = 'var(--glass-bg)';
        dom.header.style.backdropFilter = 'blur(20px)';
        dom.header.style.boxShadow = 'none';
    }
}

// Toggle Categories Menu
function toggleCategoriesMenu() {
    const isOpen = dom.categoriesMenu.classList.contains('show');
    
    if (isOpen) {
        closeCategoriesMenu();
    } else {
        openCategoriesMenu();
    }
}

function openCategoriesMenu() {
    dom.categoriesMenu.classList.add('show');
    dom.categoriesBtn.classList.add('active');
}

function closeCategoriesMenu() {
    dom.categoriesMenu.classList.remove('show');
    dom.categoriesBtn.classList.remove('active');
}

// Open Cart Drawer
function openCart() {
    dom.cartDrawer.classList.add('open');
    dom.drawerOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    state.isCartOpen = true;
    updateCartDisplay();
}

// Close Cart Drawer
function closeCart() {
    dom.cartDrawer.classList.remove('open');
    dom.drawerOverlay.classList.remove('show');
    document.body.style.overflow = '';
    state.isCartOpen = false;
}

// Open Wishlist Modal
function openWishlist() {
    dom.wishlistModal.classList.add('open');
    dom.wishlistOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    state.isWishlistOpen = true;
    updateWishlistDisplay();
}

// Close Wishlist Modal
function closeWishlist() {
    dom.wishlistModal.classList.remove('open');
    dom.wishlistOverlay.classList.remove('show');
    document.body.style.overflow = '';
    state.isWishlistOpen = false;
}

// Toggle Wishlist
function toggleWishlist(productId, button) {
    const index = state.wishlist.indexOf(productId);
    
    if (index === -1) {
        // Add to wishlist
        state.wishlist.push(productId);
        button.classList.add('active');
        button.setAttribute('aria-label', 'Remove from wishlist');
        button.querySelector('svg').setAttribute('fill', 'currentColor');
        
        // Show notification
        showNotification('Added to wishlist');
    } else {
        // Remove from wishlist
        state.wishlist.splice(index, 1);
        button.classList.remove('active');
        button.setAttribute('aria-label', 'Add to wishlist');
        button.querySelector('svg').setAttribute('fill', 'none');
    }
    
    updateWishlistCount();
    saveWishlist();
    
    // Update wishlist modal if open
    if (state.isWishlistOpen) {
        updateWishlistDisplay();
    }
}

// Add to Cart
function addToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    updateCartDisplay();
    saveCart();
    
    // Show notification
    showNotification('Added to cart');
    
    // Animate cart button
    animateCartButton();
}

// Update Cart Count
function updateCartCount() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    dom.cartCount.textContent = totalItems;
    dom.cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

// Update Wishlist Count
function updateWishlistCount() {
    const totalItems = state.wishlist.length;
    dom.wishlistCount.textContent = totalItems;
    dom.wishlistCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

// Update Cart Display
function updateCartDisplay() {
    if (!state.isCartOpen) return;
    
    if (state.cart.length === 0) {
        dom.emptyCart.style.display = 'flex';
        dom.cartItems.style.display = 'none';
        document.querySelector('.drawer-footer .btn').disabled = true;
        updateCartTotal();
        return;
    }
    
    dom.emptyCart.style.display = 'none';
    dom.cartItems.style.display = 'block';
    document.querySelector('.drawer-footer .btn').disabled = false;
    
    dom.cartItems.innerHTML = '';
    
    state.cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-price">
                    ${ShopnixConfig.currencySymbol}${item.price} × ${item.quantity}
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn minus" data-id="${item.id}">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
        dom.cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to cart item buttons
    const minusButtons = dom.cartItems.querySelectorAll('.quantity-btn.minus');
    const plusButtons = dom.cartItems.querySelectorAll('.quantity-btn.plus');
    const removeButtons = dom.cartItems.querySelectorAll('.remove-item');
    
    minusButtons.forEach(btn => {
        btn.addEventListener('click', () => updateCartItemQuantity(parseInt(btn.dataset.id), -1));
    });
    
    plusButtons.forEach(btn => {
        btn.addEventListener('click', () => updateCartItemQuantity(parseInt(btn.dataset.id), 1));
    });
    
    removeButtons.forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
    });
    
    updateCartTotal();
}

// Update Wishlist Display
function updateWishlistDisplay() {
    if (!state.isWishlistOpen) return;
    
    if (state.wishlist.length === 0) {
        dom.emptyWishlist.style.display = 'flex';
        dom.wishlistItems.style.display = 'none';
        return;
    }
    
    dom.emptyWishlist.style.display = 'none';
    dom.wishlistItems.style.display = 'grid';
    
    dom.wishlistItems.innerHTML = '';
    
    state.wishlist.forEach(wishlistId => {
        const product = state.products.find(p => p.id === wishlistId);
        if (!product) return;
        
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'wishlist-item';
        wishlistItem.innerHTML = `
            <div class="wishlist-item-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="wishlist-item-details">
                <h4>${product.name}</h4>
                <div class="wishlist-item-price">
                    ${ShopnixConfig.currencySymbol}${product.price}
                </div>
                <div class="wishlist-item-actions">
                    <button class="btn btn-primary btn-sm move-to-cart" data-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="btn btn-secondary btn-sm remove-wishlist" data-id="${product.id}">
                        Remove
                    </button>
                </div>
            </div>
        `;
        dom.wishlistItems.appendChild(wishlistItem);
    });
    
    // Add event listeners to wishlist item buttons
    const moveToCartButtons = dom.wishlistItems.querySelectorAll('.move-to-cart');
    const removeWishlistButtons = dom.wishlistItems.querySelectorAll('.remove-wishlist');
    
    moveToCartButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart(parseInt(btn.dataset.id));
            closeWishlist();
        });
    });
    
    removeWishlistButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            const index = state.wishlist.indexOf(productId);
            if (index > -1) {
                state.wishlist.splice(index, 1);
                saveWishlist();
                updateWishlistCount();
                updateWishlistDisplay();
                
                // Update wishlist toggle on product card
                const wishlistToggle = document.querySelector(`.wishlist-toggle[data-product-id="${productId}"]`);
                if (wishlistToggle) {
                    wishlistToggle.classList.remove('active');
                    wishlistToggle.setAttribute('aria-label', 'Add to wishlist');
                    wishlistToggle.querySelector('svg').setAttribute('fill', 'none');
                }
            }
        });
    });
}

// Update Cart Item Quantity
function updateCartItemQuantity(productId, change) {
    const item = state.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartDisplay();
        updateCartCount();
        saveCart();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartDisplay();
    updateCartCount();
    saveCart();
    
    showNotification('Removed from cart');
}

// Update Cart Total
function updateCartTotal() {
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalElement = document.querySelector('.total-amount');
    if (totalElement) {
        totalElement.textContent = `${ShopnixConfig.currencySymbol}${total.toFixed(2)}`;
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('shopnix_cart', JSON.stringify(state.cart));
}

// Save Wishlist to LocalStorage
function saveWishlist() {
    localStorage.setItem('shopnix_wishlist', JSON.stringify(state.wishlist));
}

// Load Saved Data
function loadSavedData() {
    // Load cart
    const savedCart = localStorage.getItem('shopnix_cart');
    if (savedCart) {
        state.cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Load wishlist
    const savedWishlist = localStorage.getItem('shopnix_wishlist');
    if (savedWishlist) {
        state.wishlist = JSON.parse(savedWishlist);
        updateWishlistCount();
        
        // Update wishlist toggles on product cards
        state.wishlist.forEach(productId => {
            const wishlistToggle = document.querySelector(`.wishlist-toggle[data-product-id="${productId}"]`);
            if (wishlistToggle) {
                wishlistToggle.classList.add('active');
                wishlistToggle.setAttribute('aria-label', 'Remove from wishlist');
                wishlistToggle.querySelector('svg').setAttribute('fill', 'currentColor');
            }
        });
    }
}

// Show Notification
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style notification
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'var(--primary-color)';
    notification.style.color = 'white';
    notification.style.padding = 'var(--space-md) var(--space-lg)';
    notification.style.borderRadius = 'var(--radius-md)';
    notification.style.boxShadow = 'var(--shadow-lg)';
    notification.style.zIndex = 'var(--z-modal)';
    notification.style.transform = 'translateX(150%)';
    notification.style.transition = 'transform var(--transition-base)';
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Animate Cart Button
function animateCartButton() {
    const cartIcon = dom.cartBtn.querySelector('svg');
    cartIcon.style.transform = 'scale(1.3)';
    cartIcon.style.color = 'var(--primary-color)';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
        cartIcon.style.color = '';
    }, 300);
}

// Handle Newsletter Submit
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const emailInput = e.target.querySelector('.form-input');
    const email = emailInput.value.trim();
    
    if (email && validateEmail(email)) {
        // In a real app, you would send this to your backend
        showNotification('Subscribed successfully!');
        emailInput.value = '';
    } else {
        showNotification('Please enter a valid email address');
    }
}

// Validate Email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show Search Suggestions
function showSearchSuggestions() {
    // Implement search suggestions modal
    console.log('Show search suggestions');
}

// Handle Card Hover (Parallax effect)
function handleCardHover(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateY = (x - centerX) / 25;
    const rotateX = (centerY - y) / 25;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s ease-out';
}

// Handle Card Leave
function handleCardLeave(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    card.style.transition = 'transform 0.5s ease-out';
}

// Handle Image Hover (Zoom effect)
function handleImageHover(e, image) {
    const rect = image.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xPercent = x / rect.width * 100;
    const yPercent = y / rect.height * 100;
    
    image.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    image.style.transform = 'scale(1.1)';
}

// Reset Image Hover
function resetImageHover(image) {
    image.style.transform = 'scale(1)';
    image.style.transformOrigin = 'center center';
}

// Handle Parallax Effect
function handleParallax(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const moveX = (x - rect.width / 2) / 20;
    const moveY = (y - rect.height / 2) / 20;
    
    const img = card.querySelector('img');
    if (img) {
        img.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
    }
}

// Initialize Animations
function initAnimations() {
    // Initialize Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .section-header');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initApp, state, dom };
}