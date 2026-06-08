// Sample product data
const products = [
    { id: 1, name: 'Classic Shoe - Black', price: 89.99 },
    { id: 2, name: 'Sport Shoe - White', price: 129.99 },
    { id: 3, name: 'Casual Loafer - Brown', price: 99.99 },
    { id: 4, name: 'Running Shoe - Red', price: 149.99 },
    { id: 5, name: 'Formal Dress Shoe - Black', price: 199.99 }
];

const SHIPPING_COST = 10.00;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
});

// Load products into the selection list
function loadProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-item';
        productDiv.innerHTML = `
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
            </div>
            <button type="button" class="btn btn-select" onclick="selectProduct(${product.id})">Select</button>
        `;
        productList.appendChild(productDiv);
    });
}

// Select a product
let selectedProduct = null;

function selectProduct(productId) {
    selectedProduct = products.find(p => p.id === productId);
    updateSelectedProductDisplay();
    updateOrderSummary();
}

// Update the selected product display
function updateSelectedProductDisplay() {
    const selectedProductDiv = document.getElementById('selectedProduct');
    
    if (!selectedProduct) {
        selectedProductDiv.innerHTML = '<p class="empty-message">No product selected yet</p>';
        return;
    }
    
    selectedProductDiv.innerHTML = `
        <div class="product-details">
            <h3>${selectedProduct.name}</h3>
            <p class="product-price">Price: $${selectedProduct.price.toFixed(2)}</p>
            <button type="button" class="btn btn-remove" onclick="clearSelection()">Change Product</button>
        </div>
    `;
}

// Clear product selection
function clearSelection() {
    selectedProduct = null;
    updateSelectedProductDisplay();
    updateOrderSummary();
}

// Update order summary (no taxation)
function updateOrderSummary() {
    const productPrice = selectedProduct ? selectedProduct.price : 0;
    const shipping = SHIPPING_COST;
    const tax = 0; // No taxation
    const total = productPrice + shipping + tax;
    
    document.getElementById('summaryPrice').textContent = `$${productPrice.toFixed(2)}`;
    document.getElementById('summaryShipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('summaryTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
}

// Handle checkout form submission
function handleCheckout(event) {
    event.preventDefault();
    
    // Validate product selection
    if (!selectedProduct) {
        alert('Please select a product to continue.');
        return;
    }
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipcode: document.getElementById('zipcode').value,
        country: document.getElementById('country').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        product: selectedProduct,
        shipping: SHIPPING_COST,
        tax: 0,
        total: selectedProduct.price + SHIPPING_COST
    };
    
    // Log order (in a real scenario, send to server)
    console.log('Order Submitted:', formData);
    alert(`Order completed!\n\nProduct: ${selectedProduct.name}\nTotal: $${formData.total.toFixed(2)}\n\nThank you for your purchase!`);
    
    // Reset form
    resetCheckout();
}

// Reset checkout form
function resetCheckout() {
    document.getElementById('checkoutForm').reset();
    selectedProduct = null;
    updateSelectedProductDisplay();
    updateOrderSummary();
}
