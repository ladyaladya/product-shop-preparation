import { cartStorageService } from "./services/cart-storage-service.js";
import { productStorageService } from "./services/products-storage-service.js";

let products = productStorageService.getProducts();

if (products.length == 0) {
    productStorageService.setInitialProducts();
    products = productStorageService.getProducts();
}

renderProducts(products);

const searchFilter = document.querySelector('[data-filter="search"]');
searchFilter.addEventListener('input', function (event) {
    const products = productStorageService.getProducts();
    const filteredProducts = products.filter(x => x.title.includes(searchFilter.value));

    cleanUpProducts();
    renderProducts(filteredProducts);
});

const productsList = document.querySelector('[data-products-grid]');
productsList.addEventListener('click', function (event) {
    if (!event.target.hasAttribute('data-action')) {
        return;
    }

    const dataAction = event.target.getAttribute('data-action');
    if (dataAction != 'add-to-cart') {
        return;
    }

    const productId = event.target.closest('[data-el="card"]').getAttribute('data-id');
    cartStorageService.addToCard(productId);
})

function renderProducts(products) {
    products.forEach(product => {
        renderProduct(product);
    });

    updateProductsCount(products.length);
}

function renderProduct(product) {
    const template = document.getElementById('product-card-tpl');
    const clone = template.content.cloneNode(true);

    clone.querySelector('[data-el="title"]').textContent = product.title;
    clone.querySelector('[data-el="category"]').textContent = product.category;
    clone.querySelector('[data-el="price"]').textContent = product.price;
    clone.querySelector('[data-el="image"]').alt = product.title;
    clone.querySelector('[data-el="image"]').src = product.imageUrl;
    clone.querySelector('[data-el="card"]').setAttribute('data-id', product.id);

    const productsList = document.querySelector('[data-products-grid]');
    productsList.append(clone);
}

function updateProductsCount(count) {
    const element = document.querySelector('[data-products-count]');
    element.textContent = count;
}

function cleanUpProducts() {
    const productsList = document.querySelector('[data-products-grid]');
    productsList.innerHTML = '';
}