import HomeLayout from "../components/HomeLayout";

const sections = [
  { id: "add-book", title: "Add Book", description: "Add a new book and set its stock threshold." },
  { id: "modify-book", title: "Modify Books", description: "Find a book, then update its details or quantity." },
  { id: "orders", title: "Publisher Orders", description: "Review and confirm replenishment orders." },
  { id: "search", title: "Search Books", description: "Search by ISBN, title, category, author or publisher." },
  { id: "reports", title: "Reports", description: "Sales, top customers, top books and book order counts." },
];

function AdminHome({ user, onLogout }) {
  return (
    <HomeLayout title="Admin Dashboard" basePath="/admin" sections={sections} user={user} onLogout={onLogout} />
  );
}

export default AdminHome;
