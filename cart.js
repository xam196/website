// cart.js
async function loadCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalDiv = document.getElementById('cart-total');
    cartItemsDiv.innerHTML = '';
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Корзина пуста</p>';
        cartTotalDiv.innerHTML = '';
        return;
    }
    let total = 0;
    for (const item of cart) {
        const res = await fetch(`${API_URL}product/${item.id}?api_key=${encodeURIComponent(api_key)}`);
        const product = await res.json();
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${product.img || ''}" alt="${product.name}">
            <div>
                <h4>${product.name}</h4>
                <p>Цена: ${product.price} ₽</p>
                <p>Количество: ${item.quantity}</p>
                <p>Сумма: ${product.price * item.quantity} ₽</p>
            </div>
        `;
        cartItemsDiv.appendChild(itemDiv);
        total += product.price * item.quantity;
    }
    cartTotalDiv.innerHTML = `<h3>Общая стоимость: ${total} ₽</h3>`;
}

loadCart();