const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function publicUser(user) {
    return {
        id: user.user_id,
        username: user.username,
        role: user.role,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
        phone: user.phone_number,
        address: user.shipping_address || ""
    };
}

function createToken(user) {
    return jwt.sign(
        {
            id: user.user_id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
}

// SIGNUP
exports.signup = async (req, res) => {
    try {
        const {
            username,
            password,
            fname,
            lname,
            firstName,
            lastName,
            email,
            phone,
            address,
            shippingAddress
        } = req.body;

        const first = fname || firstName;
        const last = lname || lastName;
        const shipping = address || shippingAddress;

        if (!username || !password || !first || !last ||
            !email || !phone || !shipping) {
            return res.status(400).json({
                message: "Please fill in all required fields."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters."
            });
        }

        const existing = await User.findByUsername(username);

        if (existing) {
            return res.status(409).json({
                message: "This username is already taken."
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.createUser({
            username,
            passwordHash,
            fname: first,
            lname: last,
            email,
            phone,
            address: shipping
        });

        res.status(201).json({
            ...publicUser(user),
            token: createToken(user)
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "This username or email is already registered."
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findByUsername(username);

        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        res.json({
            ...publicUser(user),
            token: createToken(user)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
    try {
        const userId = req.params.userId;

        if (Number(userId) !== req.user.id) {
            return res.status(403).json({
                message: "You cannot update another user's profile."
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const {
            currentPassword,
            newPassword,
            fname,
            lname,
            email,
            phone,
            address
        } = req.body;

        if (newPassword) {
            const valid = await bcrypt.compare(
                currentPassword || "",
                user.password_hash
            );

            if (!valid) {
                return res.status(400).json({
                    message: "Current password is wrong."
                });
            }

            if (newPassword.length < 8) {
                return res.status(400).json({
                    message: "New password must be at least 8 characters."
                });
            }

            const passwordHash = await bcrypt.hash(newPassword, 10);
            await User.updatePassword(userId, passwordHash);
        }

        const updated = await User.updateUser(userId, {
            fname,
            lname,
            email,
            phone,
            address
        });

        res.json(publicUser(updated));

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// LOGOUT
exports.logout = async (req, res) => {
    try {
        const userId = req.params.userId;

        if (Number(userId) !== req.user.id) {
            return res.status(403).json({
                message: "You cannot log out another user."
            });
        }

        await require("../config/db").execute(
            "DELETE FROM cart WHERE user_id = ?",
            [userId]
        );

        res.json({ message: "Logged out successfully." });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
