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
}