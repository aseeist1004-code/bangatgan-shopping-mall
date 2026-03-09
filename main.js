import { products } from './product.js';

const productsSection = document.querySelector('.products');
const cartItemsList = document.querySelector('.cart-items');
const cartCount = document.querySelector('.cart-count');
const totalPrice = document.querySelector('.total-price');

let cart = [];

function renderProducts() {
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        const productImage = document.createElement('img');
        productImage.src = product.image;
        productImage.alt = product.name;

        const productName = document.createElement('h3');
        productName.textContent = product.name;

        const productPrice = document.createElement('p');
        productPrice.textContent = `${product.price.toLocaleString()}원`;

        const addToCartButton = document.createElement('button');
        addToCartButton.textContent = '장바구니에 담기';
        addToCartButton.addEventListener('click', () => {
            addToCart(product);
        });

        productCard.appendChild(productImage);
        productCard.appendChild(productName);
        productCard.appendChild(productPrice);
        productCard.appendChild(addToCartButton);

        productsSection.appendChild(productCard);
    });
}

function addToCart(product) {
    const existingProduct = cart.find(item => item.name === product.name);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
}

function renderCart() {
    cartItemsList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const cartItem = document.createElement('li');
        cartItem.innerHTML = `
            <span>${item.name} (${item.quantity}개)</span>
            <span>${(item.price * item.quantity).toLocaleString()}원</span>
        `;
        cartItemsList.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
    totalPrice.textContent = `${total.toLocaleString()}원`;
}

renderProducts();
