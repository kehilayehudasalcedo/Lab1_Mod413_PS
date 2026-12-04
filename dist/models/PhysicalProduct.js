"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicalProduct = void 0;
const Product_1 = require("./Product");
class PhysicalProduct extends Product_1.Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    getPriceWithTax() {
        return this.price * 1.1;
    }
    get formattedWeight() {
        return `${this.weight} kg`;
    }
    applyDiscount(discountPercentage) {
        const discountAmount = (this.price * discountPercentage) / 100;
        this.price = this.price - discountAmount;
    }
    applyBulkWeightDiscount() {
        if (this.weight > 5) {
            this.applyDiscount(15);
        }
    }
}
exports.PhysicalProduct = PhysicalProduct;
//# sourceMappingURL=PhysicalProduct.js.map