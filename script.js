const products = [
    {
        name: "Produk 1",
        img: "img/produk1.jpg",
        link: "https://shopee.co.id"
    },
    {
        name: "Produk 2",
        img: "img/produk2.jpg",
        link: "https://shopee.co.id"
    },
    {
        name: "Produk 3",
        img: "img/produk3.jpg",
        link: "https://shopee.co.id"
    }
];

function loadCatalog() {
    const container = document.getElementById("catalogContainer");
    container.innerHTML = "";

    products.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="item-title">${item.name}</div>
            <a class="buy-btn" href="${item.link}" target="_blank">Buy</a>
        `;

        container.appendChild(card);
    });
}

function searchItem() {
    const text = document.getElementById("searchInput").value.toLowerCase();
    const container = document.getElementById("catalogContainer");
    container.innerHTML = "";

    products.filter(p => p.name.toLowerCase().includes(text))
    .forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="item-title">${item.name}</div>
            <a class="buy-btn" href="${item.link}" target="_blank">Buy</a>
        `;

        container.appendChild(card);
    });
}

loadCatalog();
