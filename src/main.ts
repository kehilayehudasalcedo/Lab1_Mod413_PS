import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { Product } from "./models/Product";
import { calculateTax } from "./utils/taxCalculator";
import { sortProductsByPrice, sortProductsByName } from "./utils/productSorter";


const laptop: PhysicalProduct = new PhysicalProduct("PHY-001", "Laptop Pro", 1000, 2.5);
const desk: PhysicalProduct = new PhysicalProduct("PHY-002", "Standing Desk", 500, 12);
const software: DigitalProduct = new DigitalProduct("DIG-001", "Antivirus License", 50, 450);


desk.applyBulkWeightDiscount();

laptop.applyDiscount(10);

const inventory: Product[] = [laptop, desk, software];

console.log("🔴 INVENTORY REPORT 🔴");

for (const item of inventory) {
  
  console.log(item.displayDetails());

  if (item instanceof PhysicalProduct) {
    console.log(`Weight: ${item.formattedWeight}`);
  }

  if (item instanceof DigitalProduct) {
    
    console.log(`File Size: ${item.formattedFileSize}`);
  }

  
  const finalPrice: number = calculateTax(item);

  console.log(`Final Price (with Tax): $${finalPrice.toFixed(2)}`);

  console.log("⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪");
}


const sortedByPrice: Product[] = sortProductsByPrice(inventory);

console.log("🔴 SORTED BY PRICE (LOW TO HIGH) 🔴");

for (const item of sortedByPrice) {
  console.log(`${item.name}: $${item.basePrice.toFixed(2)}`);
}


const sortedByName: Product[] = sortProductsByName(inventory);

console.log("🔴 SORTED BY NAME (A-Z) 🔴");

for (const item of sortedByName) {
  console.log(`${item.name} (${item.sku})`);
}