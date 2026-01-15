// script.js
let categories = [];
let selectedCategoryId = 0;
let selectedCategoryName = '';
let currentPage = 1;
let totalPages = 1;
let currentProducts = [];

async function loadCategories() {
    const res = await fetch(`${API_URL}category?api_key=${encodeURIComponent(api_key)}`);
    categories = await res.json();
    populateCategories();
}

function populateCategories() {
    const select = document.getElementById('category');
    select.innerHTML = '<option value="0">Все</option>';
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name;
        select.appendChild(option);
    });
}

async function loadProducts() {
    const res = await fetch(`${API_URL}product?page=${currentPage}&category_id=${selectedCategoryId}&api_key=${encodeURIComponent(api_key)}`);
    const data = await res.json();
    currentProducts = data.items;
    totalPages = data.total_pages;
    showProducts();
    showPagination();
}

function showProducts() {
    const productsDiv = document.getElementById('products');
    productsDiv.innerHTML = '';
    currentProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img || ''}" alt="${product.name || 'Без названия'}">
            <h3>${product.name || 'Без названия'}</h3>
            <p>Цена: ${product.price || 'N/A'} ₽</p>
            <p>Категория: ${selectedCategoryName || 'N/A'}</p>
            <p>Оценка: ${product.rating || 0}</p>
            <button onclick="addToCart(${product.id})">Добавить в корзину</button>
        `;
        card.onclick = (e) => {
            if (e.target.tagName !== 'BUTTON') {
                showDetail(product.id, selectedCategoryName);
            }
        };
        productsDiv.appendChild(card);
    });
}

function showPagination() {
    const paginationDiv = document.getElementById('pagination');
    paginationDiv.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.textContent = i;
        button.onclick = () => {
            currentPage = i;
            loadProducts();
        };
        paginationDiv.appendChild(button);
    };
}

async function showDetail(id, categoryName) {
    const res = await fetch(`${API_URL}product/${id}?api_key=${encodeURIComponent(api_key)}`);
    const product = await res.json();
    const detailDiv = document.getElementById('detail');
    detailDiv.innerHTML = `
        <img src="${product.img || ''}" alt="${product.name || 'Без названия'}">
        <h3>${product.name || 'Без названия'}</h3>
        <p>Цена: ${product.price || 'N/A'} ₽</p>
        <p>Категория: ${categoryName || 'N/A'}</p>
        <p>Оценка: ${product.rating || 0}</p>
        <p>Описание: ${product.description || 'Нет описания'}</p>
        <p>Число оценок: ${product.rating_count || 0}</p>
        <button onclick="addToCart(${product.id})">Добавить в корзину</button>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Товар добавлен в корзину!');
}

document.getElementById('category').addEventListener('change', (e) => {
    selectedCategoryId = parseInt(e.target.value) || 0;
    if (selectedCategoryId === 0) {
        selectedCategoryName = '';
    } else {
        const cat = categories.find(c => c.id === selectedCategoryId);
        selectedCategoryName = cat ? cat.name : '';
    }
    currentPage = 1;
    loadProducts();
});

async function init() {
    await loadCategories();
    await loadProducts();
}

init();