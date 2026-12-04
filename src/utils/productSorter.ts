
import { Product } from "../models/Product";


export function sortProductsByPrice(products: Product[]): Product[] {
  
  return [...products].sort((a: Product, b: Product) => a.basePrice - b.basePrice);
}


export function sortProductsByName(products: Product[]): Product[] {
  
  return [...products].sort((a: Product, b: Product) => a.name.localeCompare(b.name));
}