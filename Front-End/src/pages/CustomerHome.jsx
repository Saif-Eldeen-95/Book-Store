import HomeLayout from "../components/HomeLayout";

const sections = [
  { id: "search", title: "Search Books", description: "Search by ISBN, title, category, author or publisher." },
  { id: "cart", title: "Shopping Cart", description: "View items and prices, remove books and check out." },
  { id: "orders", title: "My Orders", description: "View your past orders in detail." },
  { id: "profile", title: "My Profile", description: "Edit your personal information and password." },
];

function CustomerHome({ user, onLogout }) {
  return (
    <HomeLayout title="Book Store" basePath="/customer" sections={sections} user={user} onLogout={onLogout} />
  );
}

export default CustomerHome;
