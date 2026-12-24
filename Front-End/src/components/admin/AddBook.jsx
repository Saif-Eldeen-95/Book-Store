import { addBook } from "../../api/books";
import BookForm from "./BookForm";
import { EMPTY_BOOK } from "./bookRules";

export default function AddBook() {
  return <BookForm initial={EMPTY_BOOK} submitLabel="Add book" onSave={addBook} />;
}
