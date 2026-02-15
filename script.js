const products = [
  {id:1, name:"Guts Figurine (Black Swordsman)", price:4500, category:"Figurines", img:"images/guts-figurine.jpg"},
  {id:2, name:"Berserk Manga Vol. 1", price:799, category:"Manga Books", img:"images/manga-vol1.jpg"},
  {id:3, name:"Brand of Sacrifice Poster", price:499, category:"Posters", img:"images/brand-poster.jpg"},
  {id:4, name:"Dragon Slayer Keychain", price:299, category:"Keychains", img:"images/dragonslayer-keychain.jpg"},
  {id:5, name:"Berserk T-Shirt (Eclipse Edition)", price:1299, category:"T-Shirts", img:"images/eclipse-shirt.jpg"},
  {id:6, name:"Berserk Canvas Tote Bag", price:899, category:"Bags", img:"images/bag.jpg"}
];


let cart = [];

// RENDER PRODUCTS
function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(p => {
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card product-card">
            <img src="${p.img}" class="card-img-top">
          <div class="card-body">
            <h6>${p.name}</h6>
            <p class="text-muted">${p.category}</p>
            <p>₱${p.price}</p>
            <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// CART FUNCTIONS
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(c => c.id === id);

  if(item) {
    item.qty++;
  } else {
    cart.push({...product, qty:1});
  }
  renderCart();
}

function updateQty(id, qty) {
  const item = cart.find(c => c.id === id);
  if(qty <= 0) removeItem(id);
  else item.qty = qty;
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

// COMPUTATIONS
function computeTotals() {
  let subtotal = cart.reduce((sum,i) => sum + i.price * i.qty, 0);

  // DISCOUNT OPTION 1
  let discount = subtotal >= 1000 ? subtotal * 0.10 : 0;

  let tax = (subtotal - discount) * 0.12;

  let shipping = subtotal < 500 && subtotal > 0 ? 80 : 0;

  let grandTotal = subtotal - discount + tax + shipping;

  return {subtotal, discount, tax, shipping, grandTotal};
}

// RENDER CART
function renderCart() {
  const body = document.getElementById("cartTableBody");
  body.innerHTML = "";

  cart.forEach(item => {
    body.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>
          <button onclick="updateQty(${item.id}, ${item.qty-1})">-</button>
          ${item.qty}
          <button onclick="updateQty(${item.id}, ${item.qty+1})">+</button>
        </td>
        <td>₱${item.price}</td>
        <td>₱${item.price * item.qty}</td>
        <td><button class="btn btn-sm btn-danger" onclick="removeItem(${item.id})">X</button></td>
      </tr>
    `;
  });

  const t = computeTotals();
  document.getElementById("summary").innerHTML = `
    <p>Subtotal: ₱${t.subtotal.toFixed(2)}</p>
    <p>Discount: ₱${t.discount.toFixed(2)}</p>
    <p>Tax (12%): ₱${t.tax.toFixed(2)}</p>
    <p>Shipping: ₱${t.shipping.toFixed(2)}</p>
    <h5>Grand Total: ₱${t.grandTotal.toFixed(2)}</h5>
  `;
}

// ADDRESS TOGGLE
function toggleAddress() {
  const option = document.getElementById("deliveryOption").value;
  document.getElementById("addressDiv").style.display = option === "Delivery" ? "block" : "none";
}

// PLACE ORDER
function placeOrder() {
  const form = document.getElementById("checkoutForm");
  if (!form.checkValidity()) {
    alert("Please complete all required fields.");
    return;
  }

  if(cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const orderId = "ORD-2026-" + Math.floor(Math.random()*100000);
  const date = new Date().toLocaleString();
  const t = computeTotals();

  let itemsHTML = "";
  cart.forEach(i => {
    itemsHTML += `<tr>
      <td>${i.name}</td>
      <td>${i.qty}</td>
      <td>₱${i.price}</td>
      <td>₱${i.price*i.qty}</td>
    </tr>`;
  });

  document.getElementById("receiptContent").innerHTML = `
    <p><strong>Order ID:</strong> ${orderId}</p>
    <p><strong>Date:</strong> ${date}</p>
    <p><strong>Name:</strong> ${fullName.value}</p>
    <p><strong>Email:</strong> ${email.value}</p>

    <table class="table table-bordered">
      <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
      ${itemsHTML}
    </table>

    <p>Subtotal: ₱${t.subtotal}</p>
    <p>Discount: ₱${t.discount}</p>
    <p>Tax: ₱${t.tax}</p>
    <p>Shipping: ₱${t.shipping}</p>
    <h4>Grand Total: ₱${t.grandTotal}</h4>
  `;

  const modal = new bootstrap.Modal(document.getElementById("receiptModal"));
  modal.show();
}

// INIT
renderProducts();
renderCart();