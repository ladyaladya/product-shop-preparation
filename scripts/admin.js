import { cartStorageService } from "./services/cart-storage-service.js";
import { productStorageService } from "./services/products-storage-service.js";
import { productsQueryService } from "./services/products-query-service.js";

let products = productStorageService.getProducts();

renderProducts(products);

const productsList = document.querySelector('[data-admin-list]');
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

const productId = productsQueryService.getProductId();

const form = document.getElementById('product-form');
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const product = getProductFromForm();
    if (productId) {
        productStorageService.updateProduct(product);
    }
    else {
        productStorageService.addProduct(product);
    }
})

if (productId) {
    fillProductForm(productId);
}

function renderProducts(products) {
    products.forEach(product => {
        renderProduct(product);
    });

    updateProductsCount(products.length);
}

function renderProduct(product) {
    const template = document.getElementById('admin-item-tpl');
    const clone = template.content.cloneNode(true);

    clone.querySelector('[data-el="title"]').textContent = product.title;
    // clone.querySelector('[data-el="category"]').textContent = product.category;
    clone.querySelector('[data-el="price"]').textContent = product.price;
    clone.querySelector('[data-el="image"]').alt = product.title;
    clone.querySelector('[data-el="image"]').src = product.imageUrl;
    clone.querySelector('[data-el="url"]').href = `?productId=${product.id}`;
    clone.querySelector('[data-el="id"]').setAttribute('data-id', product.id);

    const productsList = document.querySelector('[data-admin-list]');
    productsList.append(clone);
}

function updateProductsCount(count) {
    const element = document.querySelector('#admin-count');
    element.textContent = count;
}

function fillProductForm(productId) {
    const product = productStorageService.getProductById(productId);

    form.querySelector('[data-field="id"]').value = product.id;
    form.querySelector('[data-field="title"]').value = product.title;
    form.querySelector('[data-field="price"]').value = product.price;
    form.querySelector('[data-field="category"]').value = product.category;
    form.querySelector('[data-field="image"]').value = product.imageUrl;
    form.querySelector('[data-field="description"]').value = product.description;
}

function getProductFromForm() {
    return {
        id: form.querySelector('[data-field="id"]').value,
        title: form.querySelector('[data-field="title"]').value,
        price: form.querySelector('[data-field="price"]').value,
        category: form.querySelector('[data-field="category"]').value,
        imageUrl: form.querySelector('[data-field="image"]').value,
        description: form.querySelector('[data-field="description"]').value,
    };
}