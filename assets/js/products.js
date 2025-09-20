// All product data
const products = {
  1: {
    name: "Organic Fertilizer",
    img: "assets/product1.jpg",
    desc: "Boost your crops naturally with eco-friendly fertilizer. Suitable for all soil types and increases yield by 30%.",
    related: [2, 3] // related product IDs
  },
  2: {
    name: "Smart Irrigation",
    img: "assets/product2.jpg",
    desc: "Automated irrigation system that saves water and monitors soil moisture. Perfect for modern farms.",
    related: [1, 3]
  },
  3: {
    name: "High-Yield Seeds",
    img: "assets/product3.jpg",
    desc: "Premium seeds designed for maximum productivity and quality. Easy to grow with high germination rate.",
    related: [1, 2]
  }
  // add more products here
};

// -----------------------------
// Products Page: products.html
// -----------------------------
const productGrid = document.querySelector(".product-grid");
if (productGrid) {
  productGrid.innerHTML = ""; // Clear existing grid

  for (let id in products) {
    const p = products[id];
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <a href="product-detail.html?id=${id}" class="btn-product">View Details</a>
    `;
    productGrid.appendChild(card);
  }
}

// ---------------------------------
// Product Detail Page: product-detail.html
// ---------------------------------
const productDetailSection = document.querySelector(".product-detail");
if (productDetailSection) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (products[id]) {
    const data = products[id];

    document.getElementById("productName").textContent = data.name;
    document.getElementById("productImg").src = data.img;
    document.getElementById("productDesc").textContent = data.desc;

    // Related products section
    let relatedHTML = '';
    data.related.forEach(relId => {
      const rel = products[relId];
      relatedHTML += `
        <div class="product-card">
          <img src="${rel.img}" alt="${rel.name}">
          <h3>${rel.name}</h3>
          <a href="product-detail.html?id=${relId}" class="btn-product">View Details</a>
        </div>
      `;
    });

    const relatedContainer = document.createElement("div");
    relatedContainer.classList.add("related-products");
    relatedContainer.innerHTML = `<h3>Related Products</h3><div class="product-grid">${relatedHTML}</div>`;
    productDetailSection.appendChild(relatedContainer);
  }
}
