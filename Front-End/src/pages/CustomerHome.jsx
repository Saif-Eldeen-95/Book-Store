import HomeLayout from "../components/HomeLayout";
import BookSearch from "../components/books/BookSearch";
import MyOrders from "../components/customer/MyOrders";
import ProfileForm from "../components/customer/ProfileForm";
import ShoppingCart from "../components/customer/ShoppingCart";

function CustomerHome({ user, onLogout, onUserChange }) {
  const sections = [
    { id: "search", title: "Search Books", description: "Search by ISBN, title, category, author or publisher.", render: () => <BookSearch user={user} /> },
    { id: "cart", title: "Shopping Cart", description: "View items and prices, remove books and check out.", render: () => <ShoppingCart user={user} /> },
    { id: "orders", title: "My Orders", description: "View your past orders in detail.", render: () => <MyOrders user={user} /> },
    { id: "profile", title: "My Profile", description: "Edit your personal information and password.", render: () => <ProfileForm user={user} onUserChange={onUserChange} /> },
  ];

  return (
    <HomeLayout title="Book Store" basePath="/customer" sections={sections} user={user} onLogout={onLogout} />
  );
}

export default CustomerHome;
