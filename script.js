// ================= JS for Cart =================
let cart = [];

const addButtons = document.querySelectorAll('.add-cart');
const cartItems = document.getElementById('cart-items');
const grandTotal = document.getElementById('grand-total');

// Add product to cart
addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const productCard = btn.closest('.product-modern');
        const name = productCard.querySelector('.card-title').innerText;
        const price = parseFloat(productCard.querySelector('.card-text').innerText.replace('DH',''));

        addToCart(name, price);
    });
});

function addToCart(name, price){
    const existing = cart.find(item => item.name === name);
    if(existing){
        existing.qty += 1;
        existing.total = existing.qty * existing.price;
    } else {
        cart.push({name: name, price: price, qty:1, total:price});
    }
    updateCart();
}

function removeFromCart(name){
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

function updateCart(){
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.total;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>DH${item.price}</td>
            <td>${item.qty}</td>
            <td>DH${item.total}</td>
            <td><button class="btn btn-sm btn-danger remove-btn">Remove</button></td>
        `;
        cartItems.appendChild(row);
        row.querySelector('.remove-btn').addEventListener('click', () => {
            removeFromCart(item.name);
        });
    });
    grandTotal.innerText = `DH${total}`;
}
