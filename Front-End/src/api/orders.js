import { mutate, query } from "./mockDb";
import { orderTotal } from "./helpers";

export const getCustomerOrders = (userId) =>
  query((db) =>
    db.orders
      .filter((order) => order.userId === userId)
      .map((order) => ({ ...order, total: orderTotal(order.items) }))
      .sort((a, b) => b.date.localeCompare(a.date))
  );

export const getPendingPublisherOrders = () =>
  query((db) =>
    db.publisherOrders
      .filter((order) => order.status === "Pending")
      .map((order) => ({ ...order, title: db.books.find((b) => b.isbn === order.isbn)?.title }))
  );

export const confirmPublisherOrder = (id) =>
  mutate((db) => {
    const order = db.publisherOrders.find((o) => o.id === id);
    if (order.status !== "Pending") throw new Error("This order is already confirmed.");
    order.status = "Confirmed";
    db.books.find((b) => b.isbn === order.isbn).stock += order.quantity;
    return order;
  });
