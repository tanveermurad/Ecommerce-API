let allProducts = [];
let currentProducts = []; // 👈 track current view

// 🔹 Fetch products
async function getProducts() {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();

    allProducts = data.products;
    currentProducts = [...allProducts];

    displayProducts(currentProducts);
}

getProducts();

// 🔹 Display products
function displayProducts(products) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<h2>No products found</h2>";
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <div class="card-content">
              <div class="title">${product.title}</div>
              <div class="brand">${product.brand || "No Brand"}</div>
              <div class="rating">⭐ ${product.rating}</div>
              <div class="price">$${product.price}</div>
              <div class="stock">${product.availabilityStatus || "In Stock"}</div>
              <a href="singleproduct.html?id=${product.id}" class="btn">Buy Now</a>
            </div>
        `;

        container.appendChild(card);
    });
}

// 🔹 Search
function searchProducts(query) {
    currentProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase())
    );

    displayProducts(currentProducts);
}

// 🔹 Button search
function handleSearch() {
    const input = document.getElementById("searchInput").value;
    searchProducts(input);
}

// 🔹 Live search
document.getElementById("searchInput").addEventListener("input", (e) => {
    searchProducts(e.target.value);
});

// 🔹 SORT FUNCTION 🔥
function sortProducts() {
    const option = document.getElementById("sortOption").value;

    let sorted = [...currentProducts];

    if (option === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } 
    else if (option === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }
    else if (option === "az") {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    currentProducts = sorted;
    displayProducts(currentProducts);
}



