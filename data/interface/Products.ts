export type Category =
  | "Vestidos"
  | "Blusas"
  | "Suéteres"
  | "Pantalones"
  | "Jeans"
  | "Accesorios";

export type Size = "XS" | "S" | "M" | "L" | "XL";

export type Color =
  | "Lavanda"
  | "Blanco"
  | "Negro"
  | "Rosa"
  | "Azul"
  | "Amarillo";

export interface Producto {
  id: number;
  name: string;
  slug: string;
  price: number;
  category: Category;
  image: string;
  sizes: Size[];
  colors: Color[];
}
