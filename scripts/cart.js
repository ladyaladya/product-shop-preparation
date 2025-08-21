import { cartStorageService } from "./services/cart-storage-service.js";
import { productStorageService } from "./services/products-storage-service.js";

const cartItems = cartStorageService.getCartItems();
const products = productStorageService.getProducts();

renderCartItems(cartItems);

const cartList = document.querySelector('[data-cart-list]');
cartList.addEventListener('click', function (event) {
    if (!event.target.hasAttribute('data-action')) {
        return;
    }

    const dataAction = event.target.getAttribute('data-action');
    if (dataAction != 'remove') {
        return;
    }

    const productId = event.target.closest('[data-el="id"]').getAttribute('data-id');
    cartStorageService.removeFromCart(productId);
    deleteCartRecord(productId);
})

cartList.addEventListener('input', function (event) {
    if (!event.target.hasAttribute('data-action')) {
        return;
    }

    const dataAction = event.target.getAttribute('data-action');
    if (dataAction != 'set-qty') {
        return;
    }

    const cartItem = event.target.closest('[data-el="id"]');
    const productId = cartItem.getAttribute('data-id');
    cartStorageService.setProductCount(productId, event.target.value);
    updateTotalPrice(cartItem);
})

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
    clone.querySelector('[data-el="id"]').setAttribute('data-id', item.id);

    const cartList = document.querySelector('[data-cart-list]');
    cartList.append(clone);
}

function deleteCartRecord(productId) {
    const cartList = document.querySelector('[data-cart-list]');
    const cardRerord = cartList.querySelector(`[data-id="${productId}"]`);
    cardRerord.remove();
}

function updateTotalPrice(cartElement) {
    const price = cartElement.querySelector('[data-el="price"]').textContent;
    const count = cartElement.querySelector('[data-action="set-qty"]').value;
    const totalPriceElement = cartElement.querySelector('[data-el="sum"]');
    totalPriceElement.textContent = price * count;
}