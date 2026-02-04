// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const toast = document.getElementById('toast');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

// --- Functions ---

/**
 * Renders the product cards into the grid
 * @param {Array} items - Array of product objects
 */
function renderProducts(items) {
    productsGrid.innerHTML = '';

    if (items.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748B;">
                <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 10px;"></i>
                <p>لا توجد منتجات تطابق بحثك</p>
            </div>
        `;
        return;
    }

    items.forEach(product => {
        const card = document.createElement('a'); // Make the whole card clickable
        card.href = `product.html?id=${product.id}`;
        card.className = 'product-card';
        // Add animation delay for staggered appearance
        card.style.animation = `fadeIn 0.5s ease-out forwards`;

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="card-content">
                <div>
                   <span class="card-category">${product.category}</span>
                   <h3 class="card-title">${product.title}</h3>
                </div>
                <div class="card-footer">
                    <div class="price-wrapper">
                        <span class="current-price">${product.price} ${product.currency}</span>
                        ${product.originalPrice ? `<span class="original-price">${product.originalPrice} ${product.currency}</span>` : ''}
                    </div>
                    <button class="add-button" onclick="event.preventDefault(); addToCart(${product.id})">
                        <i class="fas fa-shopping-basket"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

/**
 * Filter products based on search input
 */
function handleSearch(e) {
    const term = e.target.value.toLowerCase().trim();
    const filtered = products.filter(product =>
        product.title.toLowerCase().includes(term)
    );
    renderProducts(filtered);
}

/**
 * Toggle Mobile Menu
 */
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (mobileMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

/**
 * Mock Add to Cart Functionality
 */
window.addToCart = function (id) {
    // Show toast notification
    toast.classList.add('active');

    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// --- Event Listeners ---
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', handleSearch);

    // Mobile Menu
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.9)';
            header.style.boxShadow = 'none';
        }
    });
}
