const PRODUCTS_KEY = "grocerly_products";

export const productStorageService = {
    getProducts: function () {
        let products = localStorage.getItem(PRODUCTS_KEY);
        if (!products) {
            return [];
        }
        return JSON.parse(products);
    },
    getProductById: function (productId) {
        return this.getProducts().find(x => x.id == productId);
    },
    setInitialProducts: async function () {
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
    },
    addProduct: function (product) {
        const products = this.getProducts();
        assignIdToProduct(product);
        products.push(product);

        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    },
    removeProduct: function (productId) {
        const products = this.getProducts();
        const productIndex = products.findIndex(x => x.productId == productId);

        if (productIndex == null || productIndex == undefined) {
            return;
        }
        else {
            products.splice(cartItemIndex, 1);
        }

        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    },
    updateProduct: function (product) {
        const products = this.getProducts();
        const productIndex = products.findIndex(x => x.id == product.id);

        if (productIndex == null || productIndex == undefined) {
            return;
        }
        else {
            products.splice(productIndex, 1);
            products.splice(productIndex, 0, product);
        }

        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    },
}

function assignIdToProduct(product) {
    const id = crypto.randomUUID();
    product.id = id;
}