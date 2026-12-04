
import { Product } from "./Product";


export class DigitalProduct extends Product {
  
  private fileSize: number;

  
  constructor(sku: string, name: string, price: number, fileSize: number) {
    
    super(sku, name, price);
    
    this.fileSize = fileSize;
  }

  
  public override getPriceWithTax(): number {
    
    return this.price;
  }

  
  public get formattedFileSize(): string {
    
    return `${this.fileSize} MB`;
  }
}