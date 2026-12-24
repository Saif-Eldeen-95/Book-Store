import { money } from "../../utils/format";
import DataTable from "../common/DataTable";

export default function BookTable({ books, actionLabel, onAction }) {
  const columns = [
    { label: "ISBN", render: (b) => b.isbn },
    { label: "Title", render: (b) => b.title },
    { label: "Authors", render: (b) => b.authors.join(", ") },
    { label: "Publisher", render: (b) => b.publisher },
    { label: "Year", render: (b) => b.year },
    { label: "Category", render: (b) => b.category },
    { label: "Price", render: (b) => money(b.price) },
    { label: "Availability", render: (b) => (b.stock > 0 ? `${b.stock} in stock` : "Out of stock") },
  ];

  if (onAction) {
    columns.push({
      label: "Action",
      render: (b) => (
        <button
          type="button"
          className="btn btn-small"
          disabled={actionLabel === "Add to cart" && b.stock === 0}
          onClick={() => onAction(b)}
        >
          {actionLabel}
        </button>
      ),
    });
  }

  return <DataTable columns={columns} rows={books} rowKey="isbn" empty="No books match your search." />;
}
