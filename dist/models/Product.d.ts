export declare class Product {
    sku: string;
    name: string;
    protected price: number;
    constructor(sku: string, name: string, price: number);
    displayDetails(): string;
    getPriceWithTax(): number;
    get basePrice(): number;
}
//# sourceMappingURL=Product.d.ts.map