import { mutate, query } from "./mockDb";
import { nextId, setStock } from "./helpers";

const lines = (db, userId) =>
  (db.carts[userId] ?? []).map(({ isbn, quantity }) => {
    const book = db.books.find((b) => b.isbn === isbn);
    return { isbn, quantity, title: book.title, unitPrice: book.price, stock: book.stock };
  });

export const getCart = (userId) => query((db) => lines(db, userId));

export const addToCart = (userId, isbn) =>
  mutate((db) => {
    const cart = (db.carts[userId] ??= []);
    const book = db.books.find((b) => b.isbn === isbn);
    const line = cart.find((item) => item.isbn === isbn);
    const quantity = (line?.quantity ?? 0) + 1;
    if (quantity > book.stock) throw new Error(`Only ${book.stock} copies of "${book.title}" are available.`);
    if (line) line.quantity = quantity;
    else cart.push({ isbn, quantity });
  });

export const removeFromCart = (userId, isbn) =>
  mutate((db) => {
    db.carts[userId] = (db.carts[userId] ?? []).filter((item) => item.isbn !== isbn);
    return lines(db, userId);
  });

// The card is only validated on the form; the mock never stores it.
export const checkout = (userId) =>
  mutate((db) => {
    const items = lines(db, userId);
    if (items.length === 0) throw new Error("Your cart is empty.");
    items.forEach((item) => {
      const book = db.books.find((b) => b.isbn === item.isbn);
      setStock(db, book, book.stock - item.quantity);
    });
    const order = {
      id: nextId(db.orders),
      userId,
      date: new Date().toISOString(),
      items: items.map(({ stock: _stock, ...item }) => item),
    };
    db.orders.push(order);
    delete db.carts[userId];
    return order;
  });
