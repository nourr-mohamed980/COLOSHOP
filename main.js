const productList = document.getElementById("product-list");
const categoryButtons = document.getElementById("category-buttons");


async function getProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();
    displayProducts(products);

    
    categoryButtons.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const category = e.target.getAttribute("data-category");
        const filtered = category === "all"
          ? products
          : products.filter(p => p.category === category);
        displayProducts(filtered);
      }
    });

  } catch (error) {
    console.error("Failed to fetch products:", error);
    productList.innerHTML = `<p class="text-danger">Failed to load products.</p>`;
  }
}

getProducts();

function displayProducts(products) {
  productList.innerHTML = "";

  products.forEach(product => {
    const col = document.createElement("div");
    col.className = "col-md-3 mb-4";

    col.innerHTML = `
  <div class="card h-100 position-relative">
    <div class="fav-icon"><i class="fas fa-heart"></i></div>
    <img src="${product.image}" class="card-img-top" style="height:200px; object-fit:contain;">
    <div class="card-body d-flex flex-column">
      <h6 class="card-title">${product.title}</h6>
      <p class="card-text text-danger fw-bold">$${product.price}</p>
      <div class="mt-auto text-center">
        <button class="btn btn-danger add-to-cart">Add to Cart</button>
      </div>
    </div>
  </div>
`;


    productList.appendChild(col);
  });
}


(function () {
    'use strict';
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add('was-validated');
      }, false);
    });
  })();