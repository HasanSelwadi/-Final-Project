let shop = document.querySelector("#products");
let cart = JSON.parse(localStorage.getItem("cart"));
if (cart === null) {
    cart = [];
}

function showProducts(list) {
    shop.innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        let product = list[i];
        let card = document.createElement("div");
        card.setAttribute("class", "product");

        let image = document.createElement("img");
        image.setAttribute("src", product.image);
        image.setAttribute("alt", product.name);

        let title = document.createElement("h3");
        title.innerText = product.name;

        let price = document.createElement("p");
        price.setAttribute("class", "price");
        price.innerText = product.price + "₪";

        let button = document.createElement("button");
        button.setAttribute("class", "add");
        button.innerText = "أضف إلى السلة";
        button.addEventListener("click", function(){
            addToCart(product);
        })

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(button);
        shop.appendChild(card);
    }
}

function filterCategory(category) {
    if (category === "الكل") {
        showProducts(products);
    } else {
        let filteredProducts = [];
        for (let i = 0; i < products.length; i++) {
            if (products[i].category === category) {
                filteredProducts.push(products[i]);
            }
        }

        showProducts(filteredProducts);
    }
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
    product.quantity = 1;
    cart.push(product);
}
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].quantity;
    }
    document.querySelector("#cart-count").innerText = total;
}
updateCartCount();


function showCart() {
    let cartItems = document.querySelector("#cart-items");
    cartItems.innerText ="";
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

        details.appendChild(name);
        details.appendChild(price);
        details.appendChild(quantity);
        row.appendChild(image);
        row.appendChild(details);
        cartItems.appendChild(row);

    }
}
let categories = ["الكل", "التجميعات", "اللابتوبات", "الشاشات", "الأكسسوارات"];
let values = ["الكل", "PC Builds", "Laptops", "Monitors", "Accessories"];
let chips = document.querySelector("#chips");

for (let i = 0; i < categories.length; i++) {
    let button = document.createElement("button");
    button.setAttribute("class", "chip");
    button.innerText = categories[i];
    button.addEventListener("click", function () {
        filterCategory(values[i]);
        let allButton = document.querySelector(".chip");
        for (let j=0; j < allButton.length; j++) {
            allButton[j].classList.remove("active");
        }
        button.classList.add("active");
    });
    chips.appendChild(button);
}

chips.children[0].classList.add("active");

showProducts(products);

let searchInput = document.querySelector("#search");
searchInput.addEventListener("input", function() {
    let searchText = searchInput.value.toLowerCase();
    let filterdProducts = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].name.toLocaleLowerCase().includes(searchText)) {
            filterdProducts.push(products[i]);
        }
    }
    showProducts(filterdProducts);
});

