import { date } from "../../utils/format";
import DataTable from "../common/DataTable";

export default function PendingOrdersTable({ orders, onConfirm }) {
  const columns = [
    { label: "Order ID", render: (o) => o.id },
    { label: "ISBN", render: (o) => o.isbn },
    { label: "Title", render: (o) => o.title },
    { label: "Quantity", render: (o) => o.quantity },
    { label: "Order date", render: (o) => date(o.date) },
  ];

  if (onConfirm) {
    columns.push({
      label: "Action",
      render: (o) => (
        <button type="button" className="btn btn-small" onClick={() => onConfirm(o)}>Confirm</button>
      ),
    });
  }

  return <DataTable columns={columns} rows={orders} rowKey="id" empty="No pending orders." />;
}
