import { useCallback, useState } from "react";
import { searchBooks } from "../../../api/books";
import { getTimesOrdered } from "../../../api/reports";
import { useAsync } from "../../../utils/useAsync";
import Field from "../../common/Field";
import Message from "../../common/Message";
import ReportCard from "./ReportCard";

export default function TimesOrdered() {
  const [books] = useAsync(searchBooks, []);
  const [isbn, setIsbn] = useState("");
  const [times] = useAsync(useCallback(() => getTimesOrdered(isbn), [isbn]), 0);

  return (
    <ReportCard title="Times a book has been ordered from its publisher">
      <Field label="Book" as="select" value={isbn} onChange={(e) => setIsbn(e.target.value)}>
        <option value="">Choose a book...</option>
        {books.map((b) => (
          <option key={b.isbn} value={b.isbn}>{b.title} ({b.isbn})</option>
        ))}
      </Field>
      {isbn && <Message>Replenishment orders: {times}</Message>}
    </ReportCard>
  );
}
