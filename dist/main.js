"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_1 = require("./models/PhysicalProduct");
const DigitalProduct_1 = require("./models/DigitalProduct");
const taxCalculator_1 = require("./utils/taxCalculator");
const productSorter_1 = require("./utils/productSorter");
const laptop = new PhysicalProduct_1.PhysicalProduct("PHY-001", "Laptop Pro", 1000, 2.5);
const desk = new PhysicalProduct_1.PhysicalProduct("PHY-002", "Standing Desk", 500, 12);
const software = new DigitalProduct_1.DigitalProduct("DIG-001", "Antivirus License", 50, 450);
desk.applyBulkWeightDiscount();
laptop.applyDiscount(10);
const inventory = [laptop, desk, software];
console.log("🔴 INVENTORY REPORT 🔴");
for (const item of inventory) {
    console.log(item.displayDetails());
    if (item instanceof PhysicalProduct_1.PhysicalProduct) {
        console.log(`Weight: ${item.formattedWeight}`);
    }
    if (item instanceof DigitalProduct_1.DigitalProduct) {
        console.log(`File Size: ${item.formattedFileSize}`);
    }
    const finalPrice = (0, taxCalculator_1.calculateTax)(item);
    console.log(`Final Price (with Tax): $${finalPrice.toFixed(2)}`);
    console.log("⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪");
}
const sortedByPrice = (0, productSorter_1.sortProductsByPrice)(inventory);
console.log("🔴 SORTED BY PRICE (LOW TO HIGH) 🔴");
for (const item of sortedByPrice) {
    console.log(`${item.name}: $${item.basePrice.toFixed(2)}`);
}
const sortedByName = (0, productSorter_1.sortProductsByName)(inventory);
console.log("🔴 SORTED BY NAME (A-Z) 🔴");
for (const item of sortedByName) {
    console.log(`${item.name} (${item.sku})`);
}
//# sourceMappingURL=main.js.map