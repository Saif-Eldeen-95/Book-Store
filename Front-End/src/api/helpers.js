export const nextId = (rows) => Math.max(0, ...rows.map((row) => row.id)) + 1;

export const orderTotal = (items) =>
  items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

// Mirrors the database trigger: order a constant quantity when stock
// drops from at or above the threshold to below it.
export const REORDER_QUANTITY = 20;

export function setStock(db, book, stock) {
  if (stock < 0) throw new Error(`Not enough stock for "${book.title}".`);
  if (book.stock >= book.threshold && stock < book.threshold) {
    db.publisherOrders.push({
      id: nextId(db.publisherOrders),
      isbn: book.isbn,
      quantity: REORDER_QUANTITY,
      date: new Date().toISOString(),
      status: "Pending",
    });
  }
  book.stock = stock;
}
