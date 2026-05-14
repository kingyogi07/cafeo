const menuData = {
    "BURGERS": [
        { id: 1, name: "Chicken Burger", price: 149, desc: "Juicy grilled chicken patty with fresh lettuce and secret sauce.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
        { id: 2, name: "Veg Burger", price: 119, desc: "Crispy vegetable patty topped with cheese and fresh veggies.", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80" },
        { id: 3, name: "Egg Burger", price: 129, desc: "Golden fried egg with spicy mayo and toasted buns.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80" },
        { id: 4, name: "Double Chicken Cheese Burger", price: 199, desc: "Double the chicken, double the cheese for ultimate satisfaction.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80" },
        { id: 5, name: "Crispy Chicken Burger", price: 179, desc: "Extra crunchy fried chicken with zesty coleslaw.", img: "https://images.unsplash.com/photo-1610440042657-6dd2c48c3e1c?auto=format&fit=crop&w=800&q=80" },
        { id: 6, name: "Paneer Burger", price: 149, desc: "Fresh paneer patty with spicy seasoning.", img: "https://images.unsplash.com/photo-1525059696034-4767759ad72b?auto=format&fit=crop&w=800&q=80" },
        { id: 7, name: "Spicy Mexican Burger", price: 169, desc: "Jalapenos and spicy salsa with a juicy patty.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" },
        { id: 8, name: "BBQ Chicken Burger", price: 189, desc: "Smokey BBQ sauce and grilled chicken.", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80" },
        { id: 9, name: "Mushroom Burger", price: 159, desc: "Sauteed mushrooms and swiss cheese.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80" },
        { id: 10, name: "Peri Peri Burger", price: 179, desc: "Hot peri peri spice blend with crispy chicken.", img: "https://images.unsplash.com/photo-1520072959219-c995573a00bb?auto=format&fit=crop&w=800&q=80" }
    ],
    "JUICES": [
        { id: 11, name: "Orange Juice", price: 89, desc: "Freshly squeezed oranges.", img: "https://images.unsplash.com/photo-1600271886382-d51b13299c33?auto=format&fit=crop&w=800&q=80" },
        { id: 12, name: "Watermelon Juice", price: 79, desc: "Refreshing watermelon.", img: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=800&q=80" },
        { id: 13, name: "Mango Juice", price: 99, desc: "Sweet mango pulp.", img: "https://images.unsplash.com/photo-1546173159-315724a30896?auto=format&fit=crop&w=800&q=80" },
        { id: 14, name: "Pineapple Juice", price: 89, desc: "Tangy pineapple.", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80" },
        { id: 15, name: "Lemon Mint Juice", price: 69, desc: "Zesty lemon and mint.", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80" },
        { id: 16, name: "Grape Juice", price: 79, desc: "Sweet black grapes.", img: "https://images.unsplash.com/photo-1606772040406-463897e4c5fa?auto=format&fit=crop&w=800&q=80" },
        { id: 17, name: "Apple Juice", price: 99, desc: "Fresh red apples.", img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80" },
        { id: 18, name: "Mosambi Juice", price: 79, desc: "Sweet lime juice.", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80" },
        { id: 19, name: "Carrot Juice", price: 89, desc: "Healthy carrot extract.", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80" },
        { id: 20, name: "Mixed Fruit Juice", price: 109, desc: "Blend of seasonal fruits.", img: "https://images.unsplash.com/photo-1622597467827-43f0543673c2?auto=format&fit=crop&w=800&q=80" }
    ],
    "MILKSHAKES": [
        { id: 21, name: "Chocolate Milkshake", price: 149, desc: "Rich chocolate blend.", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80" },
        { id: 22, name: "Oreo Shake", price: 159, desc: "Oreo and cream.", img: "https://images.unsplash.com/photo-1579954115545-a95591f28be0?auto=format&fit=crop&w=800&q=80" },
        { id: 23, name: "Strawberry Shake", price: 149, desc: "Sweet strawberry.", img: "https://images.unsplash.com/photo-1586915227853-76329ed7d8ad?auto=format&fit=crop&w=800&q=80" },
        { id: 24, name: "Vanilla Shake", price: 129, desc: "Classic vanilla.", img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80" },
        { id: 25, name: "KitKat Shake", price: 169, desc: "Crunchy KitKat pieces.", img: "https://images.unsplash.com/photo-1626331334355-05d77021583e?auto=format&fit=crop&w=800&q=80" },
        { id: 26, name: "Brownie Shake", price: 189, desc: "Fudgy brownie blend.", img: "https://images.unsplash.com/photo-1543648973-1eb94fa93f43?auto=format&fit=crop&w=800&q=80" },
        { id: 27, name: "Mango Shake", price: 149, desc: "Creamy mango.", img: "https://images.unsplash.com/photo-1533221319227-d95856417765?auto=format&fit=crop&w=800&q=80" },
        { id: 28, name: "Dry Fruit Shake", price: 179, desc: "Assorted nuts and fruits.", img: "https://images.unsplash.com/photo-1584444262846-e2716ad1ad70?auto=format&fit=crop&w=800&q=80" },
        { id: 29, name: "Banana Shake", price: 139, desc: "Healthy banana blend.", img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=800&q=80" },
        { id: 30, name: "Coffee Shake", price: 159, desc: "Caffeine kick in a shake.", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80" }
    ],
    "FRIES & LOADS": [
        { id: 31, name: "French Fries", price: 99, desc: "Classic salted fries.", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80" },
        { id: 32, name: "Peri Peri Fries", price: 129, desc: "Spicy peri peri.", img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80" },
        { id: 33, name: "Cheese Loaded Fries", price: 159, desc: "Melted cheese topping.", img: "https://images.unsplash.com/photo-1590481282245-132d7ba5d167?auto=format&fit=crop&w=800&q=80" },
        { id: 34, name: "Chicken Loaded Fries", price: 189, desc: "Chicken chunks and cheese.", img: "https://images.unsplash.com/photo-1623238961976-59942f1b3293?auto=format&fit=crop&w=800&q=80" },
        { id: 35, name: "BBQ Fries", price: 169, desc: "Smokey BBQ seasoning.", img: "https://images.unsplash.com/photo-1576101226932-1e9d80d4530d?auto=format&fit=crop&w=800&q=80" },
        { id: 36, name: "Masala Fries", price: 119, desc: "Indian spice blend.", img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80" },
        { id: 37, name: "Mayo Loaded Fries", price: 149, desc: "Creamy mayo and seasoning.", img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80" },
        { id: 38, name: "Spicy Chicken Fries", price: 199, desc: "Hot chicken topping.", img: "https://images.unsplash.com/photo-1623238961976-59942f1b3293?auto=format&fit=crop&w=800&q=80" },
        { id: 39, name: "Nacho Fries", price: 179, desc: "Mexican style fries.", img: "https://images.unsplash.com/photo-1590481282245-132d7ba5d167?auto=format&fit=crop&w=800&q=80" },
        { id: 40, name: "Crispy Potato Wedges", price: 139, desc: "Thick cut wedges.", img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80" }
    ],
    "PUFFS": [
        { id: 41, name: "Veg Puff", price: 35, desc: "Flaky pastry with veg filling.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 42, name: "Egg Puff", price: 40, desc: "Spicy egg in puff pastry.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 43, name: "Chicken Puff", price: 45, desc: "Savory chicken filling.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 44, name: "Paneer Puff", price: 50, desc: "Cottage cheese puff.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 45, name: "Mushroom Puff", price: 55, desc: "Earthy mushroom filling.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 46, name: "Cheese Puff", price: 60, desc: "Cheesy delight.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 47, name: "Corn Puff", price: 45, desc: "Sweet corn filling.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 48, name: "Spicy Chicken Puff", price: 55, desc: "Hot chicken puff.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 49, name: "Mini Veg Puff", price: 25, desc: "Bite-sized veg puff.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 50, name: "Butter Chicken Puff", price: 65, desc: "Creamy butter chicken filling.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" }
    ],
    "TEA": [
        { id: 51, name: "Ginger Tea", price: 25, desc: "Traditional ginger tea.", img: "https://images.unsplash.com/photo-1544787210-2211d44b5057?auto=format&fit=crop&w=800&q=80" },
        { id: 52, name: "Masala Tea", price: 30, desc: "Spiced Indian tea.", img: "https://images.unsplash.com/photo-1594631252845-29fc458695d7?auto=format&fit=crop&w=800&q=80" },
        { id: 53, name: "Lemon Tea", price: 25, desc: "Refreshing lemon tea.", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80" },
        { id: 54, name: "Green Tea", price: 35, desc: "Healthy green tea.", img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80" },
        { id: 55, name: "Cardamom Tea", price: 30, desc: "Aromatic cardamom.", img: "https://images.unsplash.com/photo-1594631252845-29fc458695d7?auto=format&fit=crop&w=800&q=80" },
        { id: 56, name: "Black Tea", price: 20, desc: "Strong black tea.", img: "https://images.unsplash.com/photo-1544787210-2211d44b5057?auto=format&fit=crop&w=800&q=80" },
        { id: 57, name: "Honey Tea", price: 35, desc: "Sweet honey tea.", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80" },
        { id: 58, name: "Mint Tea", price: 30, desc: "Cooling mint tea.", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80" },
        { id: 59, name: "Milk Tea", price: 25, desc: "Classic milk tea.", img: "https://images.unsplash.com/photo-1544787210-2211d44b5057?auto=format&fit=crop&w=800&q=80" },
        { id: 60, name: "Sulaimani Tea", price: 35, desc: "Arabian style black tea.", img: "https://images.unsplash.com/photo-1544787210-2211d44b5057?auto=format&fit=crop&w=800&q=80" }
    ],
    "COFFEE": [
        { id: 61, name: "Cappuccino", price: 129, desc: "Frothy coffee delight.", img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80" },
        { id: 62, name: "Espresso", price: 119, desc: "Strong coffee shot.", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80" },
        { id: 63, name: "Latte", price: 139, desc: "Creamy coffee blend.", img: "https://images.unsplash.com/photo-1570968015849-0497e0afffc9?auto=format&fit=crop&w=800&q=80" },
        { id: 64, name: "Cold Coffee", price: 149, desc: "Chilled coffee treat.", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80" },
        { id: 65, name: "Mocha", price: 159, desc: "Chocolate and coffee.", img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&w=800&q=80" },
        { id: 66, name: "Filter Coffee", price: 79, desc: "South Indian style.", img: "https://images.unsplash.com/photo-15941322252ea9-e852174cc33f?auto=format&fit=crop&w=800&q=80" },
        { id: 67, name: "Irish Coffee", price: 179, desc: "Premium coffee blend.", img: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?auto=format&fit=crop&w=800&q=80" },
        { id: 68, name: "Caramel Coffee", price: 169, desc: "Sweet caramel notes.", img: "https://images.unsplash.com/photo-1595434066389-01c775587424?auto=format&fit=crop&w=800&q=80" },
        { id: 69, name: "Hazelnut Coffee", price: 179, desc: "Nutty coffee flavor.", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80" },
        { id: 70, name: "Americano", price: 129, desc: "Black coffee classic.", img: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&w=800&q=80" }
    ],
    "SWEETS & SNACKS": [
        { id: 71, name: "Brownie", price: 99, desc: "Rich chocolate brownie.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80" },
        { id: 72, name: "Donut", price: 89, desc: "Glazed donut.", img: "https://images.unsplash.com/photo-1527904324834-3bda86da67f1?auto=format&fit=crop&w=800&q=80" },
        { id: 73, name: "Chocolate Cake", price: 149, desc: "Decadent cake slice.", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80" },
        { id: 74, name: "Red Velvet Cake", price: 169, desc: "Velvety smooth cake.", img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=800&q=80" },
        { id: 75, name: "Cookies", price: 79, desc: "Crunchy baked cookies.", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80" },
        { id: 76, name: "Muffins", price: 89, desc: "Soft and fluffy muffins.", img: "https://images.unsplash.com/photo-1558303420-f8e47385d82a?auto=format&fit=crop&w=800&q=80" },
        { id: 77, name: "Croissant", price: 99, desc: "Buttery pastry.", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80" },
        { id: 78, name: "Samosa", price: 25, desc: "Classic Indian snack.", img: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&w=800&q=80" },
        { id: 79, name: "Veg Roll", price: 49, desc: "Savory veg roll.", img: "https://images.unsplash.com/photo-1626331334355-05d77021583e?auto=format&fit=crop&w=800&q=80" },
        { id: 80, name: "Chicken Roll", price: 69, desc: "Spicy chicken roll.", img: "https://images.unsplash.com/photo-1626331334355-05d77021583e?auto=format&fit=crop&w=800&q=80" }
    ]
};

// State
let cart = [];
let activeCategory = "BURGERS";

// DOM Elements
const parallaxBg = document.getElementById('parallax-bg');
const menuGrid = document.getElementById('menu-grid');
const categoryTabs = document.getElementById('category-tabs');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.querySelector('.cart-count');
const totalPriceEl = document.getElementById('total-price');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const summaryCount = document.getElementById('summary-count');
const summaryTotal = document.getElementById('summary-total');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cafe_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateUI();
    }

    // Sync with Admin Menu (Cloud simulation)
    const cloudMenu = JSON.parse(localStorage.getItem('cafe_menu'));
    if (cloudMenu) {
        cloudMenu.forEach(item => {
            if (menuData[item.category]) {
                const index = menuData[item.category].findIndex(i => i.id === item.id);
                if (index !== -1) {
                    menuData[item.category][index] = item;
                } else {
                    menuData[item.category].push(item);
                }
            }
        });
    }
    
    renderCategories();
    renderMenu(activeCategory);
    initParallax();
    
    // Form Submission
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handlePlaceOrder);
    }
});

// Parallax Effect
function initParallax() {
    window.addEventListener('mousemove', (e) => {
        const items = document.querySelectorAll('.parallax-item');
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        items.forEach(item => {
            const speed = item.getAttribute('data-speed');
            const xOffset = x * speed * 50;
            const yOffset = y * speed * 50;
            item.style.transform = `translateX(${xOffset}px) translateY(${yOffset}px) rotate(${xOffset * 0.1}deg)`;
        });
    });
}

// Render Categories
function renderCategories() {
    categoryTabs.innerHTML = Object.keys(menuData).map(cat => `
        <button class="category-btn ${cat === activeCategory ? 'active' : ''}" 
                onclick="setCategory('${cat}')">${cat}</button>
    `).join('');
}

// Render Menu
function renderMenu(category) {
    const items = menuData[category];
    menuGrid.innerHTML = items.map(item => {
        const isAvailable = item.available !== false; // Default to true
        return `
            <div class="menu-item ${!isAvailable ? 'sold-out' : ''}" onmousemove="handleTilt(event, this)" onmouseleave="resetTilt(this)">
                <div class="item-img-container">
                    <img src="${item.img}" alt="${item.name}">
                    ${!isAvailable ? '<div class="sold-out-overlay">SOLD OUT</div>' : ''}
                </div>
                <div class="item-info">
                    <div class="item-status ${isAvailable ? 'status-available' : 'status-unavailable'}">
                        ● ${isAvailable ? 'Available' : 'Unavailable'}
                    </div>
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-price">₹${item.price}</p>
                    <p class="item-desc">${item.desc}</p>
                    <button class="add-to-cart" 
                            ${!isAvailable ? 'disabled' : ''} 
                            onclick="addToCart(${item.id}, '${category}')">
                        ${isAvailable ? 'Add to Cart' : 'Sold Out'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function setCategory(cat) {
    activeCategory = cat;
    renderCategories();
    renderMenu(cat);
}

// 3D Tilt Effect
function handleTilt(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (centerY - y) / 10;
    const rotateY = (x - centerX) / 10;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
}

function resetTilt(card) {
    card.style.transform = `rotateX(0) rotateY(0) scale(1)`;
}

// Cart Logic
function addToCart(id, category) {
    const item = menuData[category].find(i => i.id === id);
    const existing = cart.find(c => c.id === id);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateUI();
    saveCart();
    showCart();
}

function saveCart() {
    localStorage.setItem('cafe_cart', JSON.stringify(cart));
}

function updateUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price} x ${item.quantity}</p>
            </div>
        </div>
    `).join('');
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceEl.textContent = totalPrice;
}

// Cart Sidebar Controls
function showCart() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}

function hideCart() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

cartBtn.addEventListener('click', showCart);
closeCart.addEventListener('click', hideCart);
overlay.addEventListener('click', () => {
    hideCart();
    closeCheckout();
});

// Checkout Controls
function openCheckout() {
    if (cart.length === 0) {
        showNotification("Your cart is empty!");
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    summaryCount.textContent = totalCount;
    summaryTotal.textContent = totalPrice;
    
    hideCart();
    checkoutModal.classList.add('active');
    overlay.classList.add('active');
}

function closeCheckout() {
    checkoutModal.classList.remove('active');
    overlay.classList.remove('active');
}

function handlePlaceOrder(e) {
    e.preventDefault();
    
    const orderData = {
        id: 'ORD-' + Date.now(),
        customerName: document.getElementById('cust-name').value,
        mobile: document.getElementById('cust-mobile').value,
        address: document.getElementById('cust-address').value,
        branchId: parseInt(document.getElementById('branch-select').value),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'Pending',
        timestamp: new Date().toISOString()
    };
    
    // Save order to "database" (localStorage for demo/admin integration)
    const existingOrders = JSON.parse(localStorage.getItem('cafe_orders') || '[]');
    existingOrders.push(orderData);
    localStorage.setItem('cafe_orders', JSON.stringify(existingOrders));
    
    // Clear Cart
    cart = [];
    saveCart();
    updateUI();
    
    // Success
    closeCheckout();
    showNotification("🎉 Order placed successfully!");
    checkoutForm.reset();
}

function showNotification(message) {
    const note = document.createElement('div');
    note.className = 'notification';
    note.textContent = message;
    document.body.appendChild(note);
    
    setTimeout(() => {
        note.style.opacity = '0';
        note.style.transform = 'translateX(100%)';
        setTimeout(() => note.remove(), 300);
    }, 3000);
}
