// Product Data
const products = [
    {
        id: 1,
        name: "Kente Cloth",
        category: "textiles",
        price: 89.99,
        description: "Authentic handwoven Kente cloth from Ghana",
        emoji: "🧵"
    },
    {
        id: 2,
        name: "African Mask",
        category: "crafts",
        price: 129.99,
        description: "Traditional wooden mask carved by local artisans",
        emoji: "🎭"
    },
    {
        id: 3,
        name: "Beaded Necklace",
        category: "jewelry",
        price: 45.99,
        description: "Colorful handmade beaded necklace",
        emoji: "📿"
    },
    {
        id: 4,
        name: "Ethiopian Coffee",
        category: "food",
        price: 24.99,
        description: "Premium organic coffee beans from Ethiopia",
        emoji: "☕"
    },
    {
        id: 5,
        name: "Shea Butter",
        category: "beauty",
        price: 18.99,
        description: "Pure unrefined shea butter from West Africa",
        emoji: "🧴"
    },
    {
        id: 6,
        name: "Djembe Drum",
        category: "crafts",
        price: 199.99,
        description: "Authentic hand-carved djembe drum",
        emoji: "🥁"
    },
    {
        id: 7,
        name: "Ankara Fabric",
        category: "textiles",
        price: 35.99,
        description: "Vibrant African print fabric",
        emoji: "🎨"
    },
    {
        id: 8,
        name: "Maasai Bracelet",
        category: "jewelry",
        price: 29.99,
        description: "Traditional Maasai beaded bracelet",
        emoji: "💍"
    },
    {
        id: 9,
        name: "Moroccan Spices",
        category: "food",
        price: 15.99,
        description: "Authentic blend of Moroccan spices",
        emoji: "🌶️"
    },
    {
        id: 10,
        name: "Argan Oil",
        category: "beauty",
        price: 32.99,
        description: "Pure Moroccan argan oil for hair and skin",
        emoji: "💧"
    },
    {
        id: 11,
        name: "Basket Weaving",
        category: "crafts",
        price: 54.99,
        description: "Handwoven basket from Rwanda",
        emoji: "🧺"
    },
    {
        id: 12,
        name: "Batik Shirt",
        category: "textiles",
        price: 49.99,
        description: "Traditional batik printed shirt",
        emoji: "👕"
    }
];

// Shopping Cart
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    displayProducts('all');
    setupEventListeners();
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
});

// Setup Event Listeners
function setupEventListeners() {
    // Category filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.dataset.category;
            displayProducts(category);
        });
    });

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                if (this.classList.contains('nav-link')) {
                    this.classList.add('active');
                }
            }
        });
    });
}

// Display Products
function displayProducts(category) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.emoji}</div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    return card;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    
    // Show feedback
    showNotification('Product added to cart!');
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showNotification('Product removed from cart');
}

// Toggle Cart
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.classList.toggle('open');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    alert(`Thank you for your order!\n\nTotal Items: ${itemCount}\nTotal Amount: $${total.toFixed(2)}\n\nThis is a demo store. In a real application, you would be redirected to a payment gateway.`);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Show Notification
function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
