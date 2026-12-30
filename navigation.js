let navButtons = document.querySelectorAll(".bottom-nav button");

function showPage(name) {
    let pages = document.querySelectorAll(".page");
    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active");
    }
    document.querySelector("#page-" + name).classList.add("active");

    if (name === "cart") {
        showCart();
    }

    for (let i = 0; i < navButtons.length; i++) {
        navButtons[i].classList.toggle("active", navButtons[i].dataset.page === name);
    }
}

for (let i = 0; i < navButtons.length; i++) {
    navButtons[i].addEventListener("click", function () {
        showPage(navButtons[i].dataset.page);
    });
}