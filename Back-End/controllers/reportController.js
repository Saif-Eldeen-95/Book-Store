const Report = require("../models/Report");

const CATEGORIES = ["Science", "Art", "Religion", "History", "Geography"];
const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

// Wraps each report so try/catch is written once
const handle = (action) => async (req, res) => {
    try {
        await action(req, res);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getSales = handle(async (req, res) => {
    const { from, to } = req.query;

    if (!DATE_FORMAT.test(from) || !DATE_FORMAT.test(to) || from > to) {
        return res.status(400).json({
            message: "Provide a valid start and end date (YYYY-MM-DD)."
        });
    }

    res.json(await Report.getSales(from, to));
});

exports.getTopCustomers = handle(async (req, res) => {
    res.json(await Report.getTopCustomers());
});

exports.getTopBooks = handle(async (req, res) => {
    const { category } = req.query;

    if (!CATEGORIES.includes(category)) {
        return res.status(400).json({ message: "Choose a valid category." });
    }

    res.json(await Report.getTopBooks(category));
});

exports.getTimesOrdered = handle(async (req, res) => {
    res.json(await Report.getTimesOrdered(req.params.isbn));
});