const PRODUCTS_KEY = "grocerly_products";

let products = getProducts();

if (products.length == 0) {
    setInitialProducts();
    products = getProducts();
}

renderProducts(products);

const searchFilter = document.querySelector('[data-filter="search"]');
searchFilter.addEventListener('input', function (event) {
    const products = getProducts();
    const filteredProducts = products.filter(x => x.title.includes(searchFilter.value));

    cleanUpProducts();
    renderProducts(filteredProducts);
});

async function setInitialProducts() {
    try {
        const response = await fetch('/data/products.json');

        if (!response.ok) {
            throw new Error('Response not ok');
        }

        const products = await response.json();

        products.forEach(product => {
            assignIdToProduct(product);
        });

        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    }
    catch (error) {
        console.error(error);
    }
}

function assignIdToProduct(product) {
    const id = crypto.randomUUID();
    product.id = id;
}

function getProducts() {
    let products = localStorage.getItem(PRODUCTS_KEY);
    if (!products) {
        return [];
    }
    return JSON.parse(products);
}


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