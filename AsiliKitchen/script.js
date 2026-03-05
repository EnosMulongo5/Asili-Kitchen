const app = {
    // Data (Required for calculating cart totals)
    products: [
        { id: 1, name: "Grilled Chicken Salad", price: 850 },
        { id: 2, name: "Avocado & Quinoa Bowl", price: 950 },
        { id: 3, name: "Swahili Fish Curry", price: 1200 },
        { id: 4, name: "Vegan Bean Stew", price: 600 },
        { id: 5, name: "Tropical Fruit Smoothie", price: 450 },
        { id: 6, name: "Grilled Tilapia & Ugali", price: 1100 }
    ],
    cart: [],

    // Initialize
    init: function() {
        // 1. Load cart from storage
        const savedCart = localStorage.getItem('lisheCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }

        // 2. Update UI
        this.updateCartUI();
        
        // 3. Load location if saved
        const savedLoc = sessionStorage.getItem('userLocation');
        const addrField = document.getElementById('checkout-address');
        if(savedLoc && addrField) addrField.value = savedLoc;
    },

    // Cart Logic
    addToCart: function(id) {
        // Find item details from our list
        const item = this.products.find(p => p.id === id);
        const existing = this.cart.find(c => c.id === id);

        if (existing) {
            existing.qty++;
        } else {
            this.cart.push({ ...item, qty: 1 });
        }
        
        this.saveCart();
        this.updateCartUI();
        alert(`${item.name} added to cart!`);
    },

    saveCart: function() {
        localStorage.setItem('lisheCart', JSON.stringify(this.cart));
    },

    updateCartUI: function() {
        // Update Nav Badge
        const totalQty = this.cart.reduce((sum, item) => sum + item.qty, 0);
        const countBadge = document.getElementById('cart-count');
        if(countBadge) countBadge.innerText = totalQty;

        // Update Checkout Page List (Only runs if on checkout.html)
        const cartList = document.getElementById('cart-list');
        if (!cartList) return;

        if (this.cart.length === 0) {
            cartList.innerHTML = '<p>Your cart is empty.</p>';
            const totalEl = document.getElementById('cart-total');
            if(totalEl) totalEl.innerText = 'KES 0';
            return;
        }

        cartList.innerHTML = this.cart.map(item => `
            <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #eee;">
                <div>
                    <h4>${item.name}</h4>
                    <small>KES ${item.price} x ${item.qty}</small>
                </div>
                <div>
                    <button onclick="app.changeQty(${item.id}, -1)" style="padding:2px 8px; cursor:pointer;">-</button>
                    <button onclick="app.changeQty(${item.id}, 1)" style="padding:2px 8px; cursor:pointer;">+</button>
                </div>
            </div>
        `).join('');

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const totalEl = document.getElementById('cart-total');
        if(totalEl) totalEl.innerText = `KES ${total}`;
    },

    changeQty: function(id, change) {
        const itemIndex = this.cart.findIndex(c => c.id === id);
        if (itemIndex > -1) {
            this.cart[itemIndex].qty += change;
            if (this.cart[itemIndex].qty <= 0) {
                this.cart.splice(itemIndex, 1);
            }
            this.saveCart();
            this.updateCartUI();
        }
    },

    saveLocation: function() {
        const locInput = document.getElementById('user-location');
        if(locInput && locInput.value) {
            sessionStorage.setItem('userLocation', locInput.value);
            alert('Location saved!');
        }
    },

    processOrder: function(e) {
        e.preventDefault();
        if(this.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Order placed successfully! Thank you for choosing Asili Kitchen.');
        this.cart = [];
        this.saveCart();
        window.location.href = 'index.html';
    }
};

// Start App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});