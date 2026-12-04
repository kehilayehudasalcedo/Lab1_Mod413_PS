
import { Product } from "./Product";

import { DiscountableProduct } from "../interfaces/DiscountableProduct";


export class PhysicalProduct extends Product implements DiscountableProduct {
  
  private weight: number;

  
  constructor(sku: string, name: string, price: number, weight: number) {
    
    super(sku, name, price);
    
    this.weight = weight;
  }

  
  public override getPriceWithTax(): number {
    
    return this.price * 1.1;
  }

  
  public get formattedWeight(): string {
    
    return `${this.weight} kg`;
  }

  
  public applyDiscount(discountPercentage: number): void {
    
    const discountAmount: number = (this.price * discountPercentage) / 100;
    
    this.price = this.price - discountAmount;
  }

  
  public applyBulkWeightDiscount(): void {
    
    if (this.weight > 5) {
      
      this.applyDiscount(15);
    }
  }
}