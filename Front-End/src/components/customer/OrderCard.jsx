import { date, money } from "../../utils/format";
import DataTable from "../common/DataTable";
import "../../styles/OrderCard.css";

const columns = [
  { label: "ISBN", render: (i) => i.isbn },
  { label: "Title", render: (i) => i.title },
  { label: "Price", render: (i) => money(i.unitPrice) },
  { label: "Quantity", render: (i) => i.quantity },
];

export default function OrderCard({ order }) {
  return (
    <article className="order-card">
      <header>
        <h2>Order #{order.id}</h2>
        <span>{date(order.date)}</span>
        <strong>Total: {money(order.total)}</strong>
      </header>
      <DataTable columns={columns} rows={order.items} rowKey="isbn" />
    </article>
  );
}
