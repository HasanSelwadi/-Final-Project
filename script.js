let shop = document.querySelector("#products");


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






let categories = ["الكل", "التجميعات", "اللابتوبات", "الشاشات", "الأكسسوارات"];
let values = ["الكل", "PC Builds", "Laptops", "Monitors", "Accessories"];
let chips = document.querySelector("#chips");

for (let i = 0; i < categories.length; i++) {
    let button = document.createElement("button");
    button.setAttribute("class", "chip");
    button.innerText = categories[i];
    button.addEventListener("click", function () {
        filterCategory(values[i]);
        let allButton = document.querySelectorAll(".chip");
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

