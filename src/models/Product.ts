export class Product {
  public sku: string;
  public name: string;
  protected price: number;

  
  constructor(sku: string, name: string, price: number) {
    
    this.sku = sku;
    
    this.name = name;
    
    this.price = price;
  }

  
  public displayDetails(): string {
    
    return `SKU: ${this.sku} | Name: ${this.name} | Base Price: $${this.price.toFixed(2)}`;
  }

  
  public getPriceWithTax(): number {
    
    return this.price;
  }

  
  public get basePrice(): number {
    
    return this.price;
  }
}