export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  subcategory: string;
  bestseller: boolean;
  sizes: string[];
  images: string[];
  stock: number;
  date: string;
}

export interface AllProductsType {
  products: Product[];
  currency: string;
  delivery_fee: number;
}
