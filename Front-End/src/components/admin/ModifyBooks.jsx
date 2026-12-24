import { useCallback, useState } from "react";
import { searchBooks, updateBook } from "../../api/books";
import { useAsync } from "../../utils/useAsync";
import BookFilters from "../books/BookFilters";
import BookTable from "../books/BookTable";
import BookForm from "./BookForm";
import { toValues } from "./bookRules";

export default function ModifyBooks() {
  const [filters, setFilters] = useState({});
  const [books, reload] = useAsync(useCallback(() => searchBooks(filters), [filters]), []);
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <BookForm
        initial={toValues(selected)}
        isEdit
        submitLabel="Save changes"
        onSave={async (book) => {
          await updateBook(selected.isbn, book);
          reload();
        }}
        onCancel={() => setSelected(null)}
      />
    );
  }

  return (
    <>
      <BookFilters onSearch={setFilters} />
      <BookTable books={books} actionLabel="Edit" onAction={setSelected} />
    </>
  );
}
