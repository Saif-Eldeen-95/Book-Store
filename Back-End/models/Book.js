const db = require("../config/db");

async function getPublishers() {
    const [rows] = await db.execute(
        `SELECT pub_id AS id, name, address,
                phone_number AS phone
         FROM publisher
         ORDER BY name`
    );

    return rows;
}

async function searchBooks(filters = {}) {
    let sql = `
        SELECT
            b.isbn,
            b.title,
            b.pub_id AS publisherId,
            p.name AS publisher,
            b.publication_year AS year,
            b.selling_price AS price,
            b.category,
            b.stock_quantity AS stock,
            b.threshold,
            GROUP_CONCAT(DISTINCT a.auth_name SEPARATOR '|||') AS authorNames
        FROM book b
        JOIN publisher p ON b.pub_id = p.pub_id
        LEFT JOIN book_author ba ON b.isbn = ba.book_isbn
        LEFT JOIN authors a ON ba.auth_id = a.auth_id
        WHERE 1 = 1
    `;

    const values = [];

    if (filters.isbn) {
        sql += " AND b.isbn LIKE ?";
        values.push(`%${filters.isbn}%`);
    }

    if (filters.title) {
        sql += " AND b.title LIKE ?";
        values.push(`%${filters.title}%`);
    }

    if (filters.author) {
        sql += " AND a.auth_name LIKE ?";
        values.push(`%${filters.author}%`);
    }

    if (filters.publisher) {
        sql += " AND p.name LIKE ?";
        values.push(`%${filters.publisher}%`);
    }

    if (filters.category) {
        sql += " AND b.category = ?";
        values.push(filters.category);
    }

    if (filters.year) {
        sql += " AND b.publication_year = ?";
        values.push(Number(filters.year));
    }

    if (filters.maxPrice) {
        sql += " AND b.selling_price <= ?";
        values.push(Number(filters.maxPrice));
    }

    sql += `
        GROUP BY b.isbn
        ORDER BY b.title
    `;

    const [rows] = await db.execute(sql, values);

    return rows.map((book) => ({
        ...book,
        price: Number(book.price),
        authors: book.authorNames
            ? book.authorNames.split("|||")
            : [],
        authorNames: undefined
    }));
}

async function findOrCreateAuthor(connection, name) {
    const [rows] = await connection.execute(
        "SELECT auth_id FROM authors WHERE auth_name = ?",
        [name]
    );

    if (rows.length > 0) {
        return rows[0].auth_id;
    }

    const [result] = await connection.execute(
        "INSERT INTO authors (auth_name) VALUES (?)",
        [name]
    );

    return result.insertId;
}

async function addBook(book) {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        await connection.execute(
            `INSERT INTO book
             (isbn, title, pub_id, publication_year,
              selling_price, category, stock_quantity, threshold)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                book.isbn,
                book.title,
                book.publisherId,
                book.year,
                book.price,
                book.category,
                book.stock ?? 0,
                book.threshold ?? 10
            ]
        );

        const authors = [...new Set(
            (book.authors || [])
                .map((name) => name.trim())
                .filter(Boolean)
        )];

        for (const name of authors) {
            const authorId = await findOrCreateAuthor(connection, name);

            await connection.execute(
                `INSERT INTO book_author (book_isbn, auth_id)
                 VALUES (?, ?)`,
                [book.isbn, authorId]
            );
        }

        await connection.commit();

        const [rows] = await db.execute(
            "SELECT isbn FROM book WHERE isbn = ?",
            [book.isbn]
        );

        const results = await searchBooks({ isbn: rows[0].isbn });

        return results[0];
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

async function updateBook(isbn, changes) {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [rows] = await connection.execute(
            "SELECT * FROM book WHERE isbn = ? FOR UPDATE",
            [isbn]
        );

        if (rows.length === 0) {
            throw new Error("Book not found.");
        }

        const current = rows[0];

        await connection.execute(
            `UPDATE book
             SET title = ?,
                 pub_id = ?,
                 publication_year = ?,
                 selling_price = ?,
                 category = ?,
                 stock_quantity = ?,
                 threshold = ?
             WHERE isbn = ?`,
            [
                changes.title ?? current.title,
                changes.publisherId ?? current.pub_id,
                changes.year ?? current.publication_year,
                changes.price ?? current.selling_price,
                changes.category ?? current.category,
                changes.stock ?? current.stock_quantity,
                changes.threshold ?? current.threshold,
                isbn
            ]
        );

        if (changes.authors !== undefined) {
            await connection.execute(
                "DELETE FROM book_author WHERE book_isbn = ?",
                [isbn]
            );

            const authors = [...new Set(
                changes.authors
                    .map((name) => name.trim())
                    .filter(Boolean)
            )];

            for (const name of authors) {
                const authorId = await findOrCreateAuthor(connection, name);

                await connection.execute(
                    `INSERT INTO book_author (book_isbn, auth_id)
                     VALUES (?, ?)`,
                    [isbn, authorId]
                );
            }
        }

        await connection.commit();

        const results = await searchBooks({ isbn });

        return results[0];
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

module.exports = {
    getPublishers,
    searchBooks,
    addBook,
    updateBook
};
