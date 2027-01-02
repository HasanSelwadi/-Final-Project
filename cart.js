let cart = [];

let savedCart = localStorage.getItem("cart");
if (savedCart !== null) {
    cart = JSON.parse(savedCart);
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function cartTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + (cart[i].price * cart[i].quantity);
    }
    return total;
}

function updateCartCount() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].quantity;
    }
    document.querySelector("#cart-count").innerText = total;
}
function addToCart(product) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
            cart[i].quantity++;
            found = true;
        
        }
    }
    if (found === false) {
        let item = {
            id: product.id,
            name: product.name, 
            price: product.price,
            image: product.image,
            quantity: 1
        };
        cart.push(item);
    }
    saveCart();
    updateCartCount();
}           
function showCart() {
    let cartItems = document.querySelector("#cart-items");
    cartItems.innerHTML = "";
    for ( let i = 0; i < cart.length; i++) {
        let product = cart[i];
        let row = document.createElement("div");
        row.setAttribute("class", "cart-row");
        let image = document.createElement("img");
        image.setAttribute("src", product.image);
        let details = document.createElement("div");

        let name = document.createElement("h3");
        name.innerText = product.name;
        let price = document.createElement("p");
        price.innerText = product.price + " ₪";
        let quantity = document.createElement("p");
        quantity.innerText = "الكمية: " + product.quantity;

        let plusButton = document.createElement("button");
        plusButton.innerText = "+";
        plusButton.addEventListener("click", function() {
            cart[i].quantity++;
            saveCart();
            updateCartCount();
            showCart();
        });

        let minusButton = document.createElement("button");
        minusButton.innerText = "-";
        minusButton.addEventListener("click", function() {
            if (cart[i].quantity > 1) {
                cart[i].quantity--;
            } else {
                cart.splice(i, 1);
            }
            saveCart();
            updateCartCount();
            showCart();
        }
        ); 

        let removeButton = document.createElement("button");
        removeButton.innerText = "حذف";
        removeButton.addEventListener("click", function() {
            cart.splice(i, 1);
            saveCart();
            updateCartCount();
            showCart();
        }
        );

        details.appendChild(name);
        details.appendChild(price);
        details.appendChild(quantity);
        details.appendChild(plusButton);
        details.appendChild(minusButton);
        details.appendChild(removeButton);  
        row.appendChild(image);
        row.appendChild(details);
        cartItems.appendChild(row); 
    }
     document.querySelector("#cart-total").innerText = "المجموع: " + cartTotal() + " ₪";
}

updateCartCount();

