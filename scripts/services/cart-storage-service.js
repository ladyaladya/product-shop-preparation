const CART_KEY = "grocerly_cart";

export const cartStorageService = {
    addToCard: function (productId) {
        const cartItems = this.getCartItems();
        const cartItem = cartItems.find(x => x.productId == productId);

        if (!cartItem) {
            cartItems.push({ productId, productCount: 1 });
        }
        else {
            cartItem.productCount++;
        }

        localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    },
    getCartItems: function () {
        const jsonCartItems = localStorage.getItem(CART_KEY);

        if (!jsonCartItems) {
            return [];
        }

        return JSON.parse(jsonCartItems);
    },
    removeFromCart: function (productId) {
        const cartItems = this.getCartItems();
        const cartItemIndex = cartItems.findIndex(x => x.productId == productId);

        if (cartItemIndex == null || cartItemIndex == undefined) {
            return;
        }
        else {
            cartItems.splice(cartItemIndex, 1);
        }

        localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    },
    setProductCount: function (productId, count) {
        const cartItems = this.getCartItems();
        const cartItem = cartItems.find(x => x.productId == productId);

        if (!cartItem) {
            return;
        }
        else {
            cartItem.productCount = count;
        }

        localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    },
}