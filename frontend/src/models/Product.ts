export type Category = "games" | "consoles";

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  category: Category;
}
