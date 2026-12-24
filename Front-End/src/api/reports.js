import { query } from "./mockDb";
import { orderTotal } from "./helpers";

const localDay = (iso) => new Date(iso).toLocaleDateString("en-CA"); // YYYY-MM-DD

export const getSales = (from, to) =>
  query((db) => {
    const items = db.orders
      .filter((o) => localDay(o.date) >= from && localDay(o.date) <= to)
      .flatMap((o) => o.items);
    return { books: items.reduce((sum, i) => sum + i.quantity, 0), total: orderTotal(items) };
  });

export const getTopCustomers = () =>
  query((db) => {
    const since = new Date();
    since.setMonth(since.getMonth() - 3);
    const totals = {};
    db.orders
      .filter((o) => new Date(o.date) >= since)
      .forEach((o) => {
        totals[o.userId] = (totals[o.userId] ?? 0) + orderTotal(o.items);
      });
    return Object.entries(totals)
      .map(([id, total]) => {
        const user = db.users.find((u) => u.id === Number(id));
        return { id: user.id, name: `${user.fname} ${user.lname}`, total };
      })
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  });

export const getTopBooks = (category) =>
  query((db) => {
    const sold = {};
    db.orders
      .flatMap((o) => o.items)
      .forEach((i) => {
        sold[i.isbn] = (sold[i.isbn] ?? 0) + i.quantity;
      });
    return db.books
      .filter((b) => b.category === category && sold[b.isbn])
      .map((b) => ({ isbn: b.isbn, title: b.title, copies: sold[b.isbn] }))
      .sort((a, b) => b.copies - a.copies)
      .slice(0, 3);
  });

export const getTimesOrdered = (isbn) =>
  query((db) => db.publisherOrders.filter((o) => o.isbn === isbn).length);
