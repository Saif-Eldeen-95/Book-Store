import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Book, CartItem } from "../types";

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (book: Book) => void;
  updateQuantity: (isbn: string, quantity: number) => void;
  removeItem: (isbn: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.book.sellingPrice * item.quantity, 0),
    addItem: (book) => setItems((current) => {
      const found = current.find((item) => item.book.isbn === book.isbn);
      if (found) return current.map((item) => item.book.isbn === book.isbn ? { ...item, quantity: Math.min(item.quantity + 1, book.stockQuantity) } : item);
      return book.stockQuantity > 0 ? [...current, { book, quantity: 1 }] : current;
    }),
    updateQuantity: (isbn, quantity) => setItems((current) => current.map((item) => item.book.isbn === isbn ? { ...item, quantity: Math.max(1, Math.min(quantity, item.book.stockQuantity)) } : item)),
    removeItem: (isbn) => setItems((current) => current.filter((item) => item.book.isbn !== isbn))
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
