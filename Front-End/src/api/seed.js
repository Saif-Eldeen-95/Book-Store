// Sample data. Mock passwords are plain text only because nothing leaves the browser.
const daysAgo = (days) => new Date(Date.now() - days * 86400000).toISOString();

const book = (isbn, title, authors, publisherId, year, price, category, stock, threshold = 10) => ({
  isbn, title, authors, publisherId, year, price, category, stock, threshold,
});

export function createSeed() {
  return {
    publishers: [
      { id: 1, name: "Nile House", address: "12 Fouad St, Alexandria", phone: "034800001" },
      { id: 2, name: "Delta Press", address: "5 Tahrir Sq, Cairo", phone: "0225700002" },
      { id: 3, name: "Lighthouse Books", address: "88 Corniche Rd, Alexandria", phone: "034900003" },
    ],
    books: [
      book("9780000000011", "A Short Tour of Physics", ["Mona Adel"], 1, 2019, 220, "Science", 25),
      book("9780000000028", "Cells and Life", ["Karim Nabil", "Mona Adel"], 2, 2021, 180, "Science", 14),
      book("9780000000035", "The Night Sky", ["Hany Samir"], 3, 2017, 150, "Science", 8),
      book("9780000000042", "Seeing Colour", ["Laila Fathy"], 3, 2020, 260, "Art", 30),
      book("9780000000059", "Arabic Calligraphy Basics", ["Omar Zaki"], 1, 2015, 140, "Art", 12),
      book("9780000000066", "Paths of Faith", ["Youssef Amin"], 2, 2012, 90, "Religion", 40),
      book("9780000000073", "Alexandria Through Time", ["Salma Raouf", "Omar Zaki"], 1, 2018, 200, "History", 11),
      book("9780000000080", "Empires of the River", ["Salma Raouf"], 2, 2022, 240, "History", 18),
      book("9780000000097", "Maps and Mountains", ["Tarek Fouad"], 3, 2023, 175, "Geography", 22),
      book("9780000000103", "Deserts of the World", ["Tarek Fouad", "Hany Samir"], 1, 2016, 130, "Geography", 0, 5),
    ],
    users: [
      { id: 1, role: "Admin", username: "admin", password: "admin123", fname: "Site", lname: "Admin", email: "admin@bookstore.test", phone: "01000000000", address: "" },
      { id: 2, role: "Customer", username: "customer", password: "customer123", fname: "Nour", lname: "Hassan", email: "nour@bookstore.test", phone: "01011111111", address: "3 Port Said St, Alexandria" },
      { id: 3, role: "Customer", username: "ahmed", password: "ahmed123", fname: "Ahmed", lname: "Ali", email: "ahmed@bookstore.test", phone: "01022222222", address: "9 Haram St, Giza" },
    ],
    orders: [
      { id: 1, userId: 2, date: daysAgo(40), items: [
        { isbn: "9780000000011", title: "A Short Tour of Physics", quantity: 2, unitPrice: 220 },
        { isbn: "9780000000042", title: "Seeing Colour", quantity: 1, unitPrice: 260 },
      ] },
      { id: 2, userId: 3, date: daysAgo(12), items: [
        { isbn: "9780000000035", title: "The Night Sky", quantity: 4, unitPrice: 150 },
        { isbn: "9780000000028", title: "Cells and Life", quantity: 1, unitPrice: 180 },
      ] },
    ],
    publisherOrders: [
      { id: 1, isbn: "9780000000035", quantity: 20, date: daysAgo(12), status: "Pending" },
      { id: 2, isbn: "9780000000103", quantity: 20, date: daysAgo(60), status: "Confirmed" },
      { id: 3, isbn: "9780000000103", quantity: 20, date: daysAgo(5), status: "Pending" },
    ],
    carts: {},
  };
}
