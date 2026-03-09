
const products = [
    {
        name: '참기름',
        price: '15,000원',
        image: 'https://via.placeholder.com/250x250.png?text=참기름'
    },
    {
        name: '들기름',
        price: '12,000원',
        image: 'https://via.placeholder.com/250x250.png?text=들기름'
    },
    {
        name: '고춧가루',
        price: '10,000원',
        image: 'https://via.placeholder.com/250x250.png?text=고춧가루'
    },
    {
        name: '미숫가루',
        price: '8,000원',
        image: 'https://via.placeholder.com/250x250.png?text=미숫가루'
    }
];

const productsSection = document.querySelector('.products');

products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.classList.add('product-card');

    const productImage = document.createElement('img');
    productImage.src = product.image;
    productImage.alt = product.name;

    const productName = document.createElement('h3');
    productName.textContent = product.name;

    const productPrice = document.createElement('p');
    productPrice.textContent = product.price;

    const addToCartButton = document.createElement('button');
    addToCartButton.textContent = '장바구니에 담기';
    addToCartButton.addEventListener('click', () => {
        console.log(`${product.name}이(가) 장바구니에 추가되었습니다.`);
    });

    productCard.appendChild(productImage);
    productCard.appendChild(productName);
    productCard.appendChild(productPrice);
    productCard.appendChild(addToCartButton);

    productsSection.appendChild(productCard);
});
