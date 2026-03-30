let cart = [];
let total = 0;

// products
let products = JSON.parse(localStorage.getItem("products")) || [
    {name:"Shoes", price:1000},
    {name:"T-Shirt", price:500}
];

const container = document.getElementById("products");
const cartList = document.getElementById("cart");

// show products
products.forEach((p, index) => {
    container.innerHTML += `
        <div class="product">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${index})">Add</button>
        </div>
    `;
});

// add to cart
function addToCart(index){
    let item = products[index];

    let found = cart.find(c => c.name === item.name);

    if(found){
        found.qty++;
    } else {
        cart.push({...item, qty:1});
    }

    displayCart();
}

// display cart
function displayCart(){
    cartList.innerHTML = "";
    total = 0;

    cart.forEach((item, i) => {
        total += item.price * item.qty;

        cartList.innerHTML += `
            <li>
                ${item.name} - ₹${item.price} x ${item.qty}
                <button onclick="increase(${i})">+</button>
                <button onclick="decrease(${i})">-</button>
                <button onclick="removeItem(${i})">Remove</button>
            </li>
        `;
    });

    document.getElementById("total").innerText = total;
}

// increase qty
function increase(i){
    cart[i].qty++;
    displayCart();
}

// decrease qty
function decrease(i){
    if(cart[i].qty > 1){
        cart[i].qty--;
    } else {
        cart.splice(i,1);
    }
    displayCart();
}

// remove item
function removeItem(i){
    cart.splice(i,1);
    displayCart();
}

// payment
function payNow(){
    if(total === 0){
        alert("Cart empty ❌");
        return;
    }

    document.body.innerHTML = `
        <h1>✅ Payment Successful</h1>
        <h2>Total Paid: ₹${total}</h2>
        <p>Thank you for shopping 🛒</p>
    `;
}