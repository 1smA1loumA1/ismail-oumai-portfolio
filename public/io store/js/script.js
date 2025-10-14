// IO STORE - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize 3D card effects
    init3DEffects();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize filter functionality for shop
    initFilters();
    
    // Initialize product interactions
    initProductInteractions();
});

// 3D Card Hover Effects
function init3DEffects() {
    const cards = document.querySelectorAll('.trending-card, .most-card, .category-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const cardRect = this.getBoundingClientRect();
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            
            const mouseX = e.clientX - cardCenterX;
            const mouseY = e.clientY - cardCenterY;
            
            const rotateY = mouseX / 20;
            const rotateX = -mouseY / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Search Functionality
function initSearch() {
    const searchInput = document.querySelector('.searchBar input');
    const searchBtn = document.querySelector('.searchBar .searchBtn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }
}

function performSearch(query) {
    if (query.trim() !== '') {
        alert(`Searching for: ${query}`);
        // In a real application, you would redirect to search results or filter content
    }
}

// Filter Functionality for Shop
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
        });
    });
}

function filterProducts(filter) {
    const products = document.querySelectorAll('.shop-grid .trending-card');
    
    products.forEach(product => {
        if (filter === 'all') {
            product.style.display = 'block';
        } else {
            const category = product.getAttribute('data-category');
            if (category === filter) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        }
    });
}

// Product Interactions
function initProductInteractions() {
    // Add to cart functionality
    const addToCartBtns = document.querySelectorAll('.card-action, .action-buttons .btn:first-child');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.trending-card, .product-details');
            const productName = productCard.querySelector('h3, h1').textContent;
            
            addToCart(productName);
        });
    });
    
    // Quantity selector
    const quantityInput = document.querySelector('.quantity-selector input');
    if (quantityInput) {
        const minusBtn = document.createElement('button');
        minusBtn.textContent = '-';
        minusBtn.classList.add('quantity-btn');
        minusBtn.addEventListener('click', function() {
            if (parseInt(quantityInput.value) > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
            }
        });
        
        const plusBtn = document.createElement('button');
        plusBtn.textContent = '+';
        plusBtn.classList.add('quantity-btn');
        plusBtn.addEventListener('click', function() {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        });
        
        quantityInput.parentNode.insertBefore(minusBtn, quantityInput);
        quantityInput.parentNode.appendChild(plusBtn);
    }
}

function addToCart(productName) {
    // In a real application, you would add the product to a cart object or send to server
    // For this demo, we'll just show a notification
    
    const notification = document.createElement('div');
    notification.textContent = `${productName} added to cart!`;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.background = 'linear-gradient(45deg, var(--primary), var(--accent))';
    notification.style.color = 'white';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '50px';
    notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
    notification.style.zIndex = '1000';
    notification.style.fontWeight = '600';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.hasAttribute('required') && input.value.trim() === '') {
            input.style.borderColor = 'var(--accent)';
            isValid = false;
        } else {
            input.style.borderColor = 'rgba(138, 43, 226, 0.3)';
        }
        
        // Email validation
        if (input.type === 'email' && input.value.trim() !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.style.borderColor = 'var(--accent)';
                isValid = false;
            }
        }
    });
    
    if (isValid) {
        form.submit();
        // In a real application, you would send the form data to a server
        alert('Form submitted successfully!');
    } else {
        alert('Please fill in all required fields correctly.');
    }
    
    return false;
}