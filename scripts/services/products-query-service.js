export const productsQueryService = {
    getProductId: function () {
        const params = new URLSearchParams(window.location.search);

        const productIdKey = 'productId';
        return params.get(productIdKey);
    },
}