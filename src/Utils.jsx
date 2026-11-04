export function finalPrice(product) {
    return product.price * (1 - product.discount / 100)
}
export const formatPrice = (price) => {
    if (typeof price !== 'number') return '0 ₫';
    return price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
};