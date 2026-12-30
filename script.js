let shop = document.querySelector("#products");

function showProducts() {
  shop.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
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

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(button);
    shop.appendChild(card);
  }
}
showProducts();

