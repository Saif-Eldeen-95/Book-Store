const db = require("../config/db");

async function findByUsername(username) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE username = ?",
        [username]
    );

    return rows[0];
}

async function findById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE user_id = ?",
        [userId]
    );

    return rows[0];
}

async function createUser(user) {
    const [result] = await db.execute(
        `INSERT INTO users
        (username, password_hash, fname, lname, email,
         phone_number, shipping_address, role)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'Customer')`,
        [
            user.username,
            user.passwordHash,
            user.fname,
            user.lname,
            user.email,
            user.phone,
            user.address
        ]
    );

    return findById(result.insertId);
}

async function updateUser(userId, user) {
    await db.execute(
        `UPDATE users
         SET fname = ?, lname = ?, email = ?,
             phone_number = ?, shipping_address = ?
         WHERE user_id = ?`,
        [
            user.fname,
            user.lname,
            user.email,
            user.phone,
            user.address,
            userId
        ]
    );

    return findById(userId);
}

async function updatePassword(userId, passwordHash) {
    await db.execute(
        "UPDATE users SET password_hash = ? WHERE user_id = ?",
        [passwordHash, userId]
    );
}

module.exports = {
    findByUsername,
    findById,
    createUser,
    updateUser,
    updatePassword
};
