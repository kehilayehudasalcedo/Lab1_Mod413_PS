"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    sku;
    name;
    price;
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails() {
        return `SKU: ${this.sku} | Name: ${this.name} | Base Price: $${this.price.toFixed(2)}`;
    }
    getPriceWithTax() {
        return this.price;
    }
    get basePrice() {
        return this.price;
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map