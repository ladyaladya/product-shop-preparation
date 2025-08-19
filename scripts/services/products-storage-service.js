const PRODUCTS_KEY = "grocerly_products";

export const productStorageService = {
    getProducts: function () {
        let products = localStorage.getItem(PRODUCTS_KEY);
        if (!products) {
            return [];
        }
        return JSON.parse(products);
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
    }
}

function assignIdToProduct(product) {
    const id = crypto.randomUUID();
    product.id = id;
}