import { Product } from "./Product";
import { DiscountableProduct } from "../interfaces/DiscountableProduct";
export declare class PhysicalProduct extends Product implements DiscountableProduct {
    private weight;
    constructor(sku: string, name: string, price: number, weight: number);
    getPriceWithTax(): number;
    get formattedWeight(): string;
    applyDiscount(discountPercentage: number): void;
    applyBulkWeightDiscount(): void;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map