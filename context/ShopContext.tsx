"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Producto, Size, Color } from "@/data/interface/Products";
import type { CartItem } from "@/components/carrito/interface/Carrito";

interface ShopContextType {
  cart: CartItem[];
  favorites: Producto[];

  addToCart: (
    product: Producto,
    size: Size,
    color: Color,
    quantity?: number,
  ) => void;

  removeFromCart: (productId: number, size: Size, color: Color) => void;

  updateQuantity: (
    productId: number,
    size: Size,
    color: Color,
    quantity: number,
  ) => void;

  toggleFavorite: (product: Producto) => void;

  isFavorite: (productId: number) => boolean;

  clearCart: () => void;

  cartCount: number;

  cartTotal: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Producto[]>([]);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("pao-cart");

      const savedFavorites = localStorage.getItem("pao-favorites");

      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }

      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.error("Error cargando datos de la tienda:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("pao-cart", JSON.stringify(cart));
  }, [cart, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("pao-favorites", JSON.stringify(favorites));
  }, [favorites, isLoaded]);

  const addToCart = (
    product: Producto,
    size: Size,
    color: Color,
    quantity = 1,
  ) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item,
        );
      }

      return [
        ...currentCart,
        {
          product,
          size,
          color,
          quantity,
        },
      ];
    });
  };

  /*
   * ELIMINAR DEL CARRITO
   */
  const removeFromCart = (productId: number, size: Size, color: Color) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.color === color
          ),
      ),
    );
  };

  /*
   * CAMBIAR CANTIDAD
   */
  const updateQuantity = (
    productId: number,
    size: Size,
    color: Color,
    quantity: number,
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);

      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId &&
        item.size === size &&
        item.color === color
          ? {
              ...item,
              quantity,
            }
          : item,
      ),
    );
  };

  /*
   * FAVORITOS
   */
  const toggleFavorite = (product: Producto) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some(
        (favorite) => favorite.id === product.id,
      );

      if (exists) {
        return currentFavorites.filter(
          (favorite) => favorite.id !== product.id,
        );
      }

      return [...currentFavorites, product];
    });
  };

  /*
   * SABER SI ES FAVORITO
   */
  const isFavorite = (productId: number) => {
    return favorites.some((favorite) => favorite.id === productId);
  };

  /*
   * VACIAR CARRITO
   */
  const clearCart = () => {
    setCart([]);
  };

  /*
   * CANTIDAD TOTAL DE PRODUCTOS
   */
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  /*
   * TOTAL DEL CARRITO
   */
  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <ShopContext.Provider
      value={{
        cart,
        favorites,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleFavorite,
        isFavorite,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

/*
 * HOOK
 */
export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop debe utilizarse dentro de ShopProvider");
  }

  return context;
}
