import HomeLayout from "../components/HomeLayout";
import AddBook from "../components/admin/AddBook";
import ModifyBooks from "../components/admin/ModifyBooks";
import PublisherOrders from "../components/admin/PublisherOrders";
import Reports from "../components/admin/reports/Reports";
import BookSearch from "../components/books/BookSearch";

function AdminHome({ user, onLogout }) {
  const sections = [
    { id: "add-book", title: "Add Book", description: "Add a new book and set its stock threshold.", render: () => <AddBook /> },
    { id: "modify-book", title: "Modify Books", description: "Find a book, then update its details or quantity.", render: () => <ModifyBooks /> },
    { id: "orders", title: "Publisher Orders", description: "Review and confirm replenishment orders.", render: () => <PublisherOrders /> },
    { id: "search", title: "Search Books", description: "Search by ISBN, title, category, author or publisher.", render: () => <BookSearch user={user} /> },
    { id: "reports", title: "Reports", description: "Sales, top customers, top books and book order counts.", render: () => <Reports /> },
  ];

  return (
    <HomeLayout title="Admin Dashboard" basePath="/admin" sections={sections} user={user} onLogout={onLogout} />
  );
}

export default AdminHome;
