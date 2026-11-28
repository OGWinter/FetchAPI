
let products = [];

let btn = document.getElementById("fetchBtn");
let box = document.getElementById("products");
let msg = document.getElementById("message");
let category = document.getElementById("category");

btn.addEventListener("click", async function() {
    btn.disabled = true;
    msg.innerText = "Loading...";
    box.innerHTML = "";

    try {
        let res = await fetch("https://fakestoreapi.com/products");

        if (!res.ok) throw new Error("Failed");

        products = await res.json();

        let cats = [...new Set(products.map(p => p.category))];

        category.innerHTML = '<option value="all">All Categories</option>';

        cats.forEach(c => {
            category.innerHTML += `<option value="${c}">${c}</option>`;
        });

        showProducts(products);
        msg.innerText = products.length + " products loaded";

    } catch (error) {
        msg.innerText = "Error loading products!";
        msg.style.color = "red";
    }

    btn.disabled = false;
});

function showProducts(data) {
    box.innerHTML = "";

    data.forEach(p => {
        box.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="Product">
                <h3>${p.title}</h3>
                <p>${p.category}</p>
                <p class="price">$${p.price}</p>
                <p>⭐ ${p.rating.rate} (${p.rating.count})</p>
            </div>
        `;
    });
}

category.addEventListener("change", function() {
    let selected = category.value;

    let filtered = selected === "all"
        ? products
        : products.filter(p => p.category === selected);

    showProducts(filtered);
});
