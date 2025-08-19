import { cartStorageService } from "./services/cart-storage-service.js";
import { productStorageService } from "./services/products-storage-service.js";

const cartItems = cartStorageService.getCartItems();
const products = productStorageService.getProducts();

renderCartItems(cartItems);

function renderCartItems(items) {
    const cardRecords = items.map(function (item) {
        const product = products.find(x => x.id == item.productId);
        product.count = item.productCount;
        return product;
    });

    cardRecords.forEach(item => {
        renderCartRecord(item);
    });
}

function renderCartRecord(item) {
    const template = document.getElementById('cart-row-tpl');
    const clone = template.content.cloneNode(true);

    clone.querySelector('[data-el="title"]').textContent = item.title;
    clone.querySelector('[data-el="price"]').textContent = item.price;
    clone.querySelector('[data-el="image"]').alt = item.title;
    clone.querySelector('[data-el="image"]').src = item.imageUrl;
    clone.querySelector('[data-el="sum"]').textContent = item.price * item.count;
    clone.querySelector('[data-action="set-qty"]').value = item.count;
    // clone.querySelector('[data-el="card"]').setAttribute('data-id', cartItem.id);

    const cartList = document.querySelector('[data-cart-list]');
    cartList.append(clone);
}