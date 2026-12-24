import { useCallback, useState } from "react";
import { CATEGORIES } from "../../../api/books";
import { getTopBooks } from "../../../api/reports";
import { useAsync } from "../../../utils/useAsync";
import DataTable from "../../common/DataTable";
import Field from "../../common/Field";
import ReportCard from "./ReportCard";

const columns = [
  { label: "ISBN", render: (b) => b.isbn },
  { label: "Title", render: (b) => b.title },
  { label: "Copies sold", render: (b) => b.copies },
];

export default function TopBooks() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [books] = useAsync(useCallback(() => getTopBooks(category), [category]), []);

  return (
    <ReportCard title="Top 3 selling books in a category">
      <Field label="Category" as="select" value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </Field>
      <DataTable columns={columns} rows={books} rowKey="isbn" empty="No sales in this category." />
    </ReportCard>
  );
}
