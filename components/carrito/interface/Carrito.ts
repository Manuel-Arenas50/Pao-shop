import { Color, Producto } from "@/data/interface/Products";
import { Size } from "../../../data/interface/Products";

export interface CartItem {
  product: Producto;
  size: Size;
  color: Color;
  quantity: number;
}
