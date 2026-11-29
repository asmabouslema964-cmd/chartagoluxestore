// Product Catalog (International Trends priced in Tunisian Dinars - TND)
const products = [
    {
        id: 1,
        name: "Milanese Gold Chronograph",
        category: "men",
        ageLabel: "Men",
        price: 185.00,
        desc: "Minimalist stainless steel watch inspired by Italian luxury design.",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Parisian Pearl Drop Earrings",
        category: "women",
        ageLabel: "Women",
        price: 65.00,
        desc: "18k gold-plated hoops with freshwater pearls for an effortless chic look.",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Seoul Streetwear Crossbody Bag",
        category: "teens",
        ageLabel: "Teens",
        price: 95.00,
        desc: "Trendy water-resistant nylon sling bag with adjustable buckle strap.",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Pastel Rainbow Hair Clip Set",
        category: "kids",
        ageLabel: "Kids",
        price: 28.00,
        desc: "Safe, soft-grip colorful acetate clips designed for young trendsetters.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Riviera Polarized Sunglasses",
        category: "women",
        ageLabel: "Women",
        price: 110.00,
        desc: "UV400 oversized tortoiseshell frames crafted for sunny Mediterranean days.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Artisan Braided Leather Bracelet",
        category: "men",
        ageLabel: "Men",
        price: 55.00,
        desc: "Genuine dark brown leather with a brushed magnetic steel clasp.",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Y2K Chunky Silver Chain Set",
        category: "teens",
        ageLabel: "Teens",
        price: 48.00,
        desc: "Tarnish-resistant layered necklaces popular across global street fashion.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Junior Dino Digital Sport Watch",
        category: "kids",
        ageLabel: "Kids",
        price: 42.00,
        desc: "Shockproof, splash-resistant silicone strap watch with LED backlight.",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80"
    }
];

// State
let cart = JSON.parse(localStorage.getItem('carthago_cart')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const toastEl = document.getElementById('toast');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const contactForm = document.getElementById('contact-form');

// Render Products
function renderProducts(category = 'all') {
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    productGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-img-wrapper">
                <span class="age-tag">${product.ageLabel}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-bottom">
                    <span class="product-price">${product.price.toFixed(2)} TND</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        + Add to Bag
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Category Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
    });
});

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveAndUpdateCart();
    showToast(`Added "${product.name}" to your bag`);
}

function updateQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    saveAndUpdateCart();
}

function saveAndUpdateCart() {
    localStorage.setItem('carthago_cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCountEl.textContent = totalItems;
    cartTotalEl.textContent = `${totalPrice.toFixed(2)} TND`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color:#6b7280; margin-top:40px;">Your shopping bag is currently empty.</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} TND</div>
                <div class="cart-qty-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Drawer Toggle
function toggleCart(open) {
    cartSidebar.classList.toggle('active', open);
    cartOverlay.classList.toggle('active', open);
}

openCartBtn.addEventListener('click', () => toggleCart(true));
closeCartBtn.addEventListener('click', () => toggleCart(false));
cartOverlay.addEventListener('click', () => toggleCart(false));

// Checkout Action
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Please add accessories to your bag first!");
        return;
    }
    alert("Thank you for your order! Our Tunisian delivery agent will call you shortly to confirm your address for Cash on Delivery.");
    cart = [];
    saveAndUpdateCart();
    toggleCart(false);
});

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const feedback = document.getElementById('form-feedback');
    feedback.textContent = `Merci ${name}! Your message has been sent. We will contact you soon.`;
    contactForm.reset();
});

// Toast Notification
function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// Initialize
renderProducts();
renderCart();