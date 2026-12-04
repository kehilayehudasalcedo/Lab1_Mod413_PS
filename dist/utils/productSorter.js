"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortProductsByPrice = sortProductsByPrice;
exports.sortProductsByName = sortProductsByName;
function sortProductsByPrice(products) {
    return [...products].sort((a, b) => a.basePrice - b.basePrice);
}
function sortProductsByName(products) {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
}
//# sourceMappingURL=productSorter.js.map