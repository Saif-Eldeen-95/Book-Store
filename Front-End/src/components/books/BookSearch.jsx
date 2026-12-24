import { useCallback, useState } from "react";
import { searchBooks } from "../../api/books";
import { addToCart } from "../../api/cart";
import { useAsync } from "../../utils/useAsync";
import Message from "../common/Message";
import BookFilters from "./BookFilters";
import BookTable from "./BookTable";

export default function BookSearch({ user }) {
  const [filters, setFilters] = useState({});
  const [books] = useAsync(useCallback(() => searchBooks(filters), [filters]), []);
  const [message, setMessage] = useState({ type: "info", text: "" });
  const isCustomer = user.role === "Customer";

  async function handleAdd(book) {
    try {
      await addToCart(user.id, book.isbn);
      setMessage({ type: "success", text: `"${book.title}" was added to your cart.` });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  }

  return (
    <>
      <BookFilters onSearch={setFilters} />
      <Message type={message.type}>{message.text}</Message>
      <BookTable books={books} actionLabel="Add to cart" onAction={isCustomer ? handleAdd : undefined} />
    </>
  );
}
