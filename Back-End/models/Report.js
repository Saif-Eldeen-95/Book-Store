const db = require("../config/db");

async function getSales(from, to) {
    const [rows] = await db.execute(
        `SELECT COALESCE(SUM(i.quantity), 0) AS books,
                COALESCE(SUM(i.quantity * i.unit_price), 0) AS total
         FROM customer_order o
         JOIN cust_order_item i ON i.corder_id = o.corder_id
         WHERE o.order_datetime >= ?
           AND o.order_datetime < DATE_ADD(?, INTERVAL 1 DAY)`,
        [from, to]
    );

    return { books: Number(rows[0].books), total: Number(rows[0].total) };
}

async function getTopCustomers() {
    const [rows] = await db.execute(
        `SELECT u.user_id AS id,
                CONCAT(u.fname, ' ', u.lname) AS name,
                SUM(i.quantity * i.unit_price) AS total
         FROM users u
         JOIN customer_order o ON o.user_id = u.user_id
         JOIN cust_order_item i ON i.corder_id = o.corder_id
         WHERE o.order_datetime >= DATE_SUB(NOW(), INTERVAL 3 MONTH)
         GROUP BY u.user_id
         ORDER BY total DESC
         LIMIT 5`
    );

    return rows.map((row) => ({ ...row, total: Number(row.total) }));
}

async function getTopBooks(category) {
    const [rows] = await db.execute(
        `SELECT b.isbn, b.title, SUM(i.quantity) AS copies
         FROM book b
         JOIN cust_order_item i ON i.book_isbn = b.isbn
         WHERE b.category = ?
         GROUP BY b.isbn
         ORDER BY copies DESC, b.title
         LIMIT 3`,
        [category]
    );

    return rows.map((row) => ({ ...row, copies: Number(row.copies) }));
}

async function getTimesOrdered(isbn) {
    const [rows] = await db.execute(
        "SELECT COUNT(*) AS times FROM pub_order_item WHERE book_isbn = ?",
        [isbn]
    );

    return Number(rows[0].times);
}

module.exports = {
    getSales,
    getTopCustomers,
    getTopBooks,
    getTimesOrdered
};