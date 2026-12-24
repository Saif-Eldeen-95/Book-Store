import { useState } from "react";
import { confirmPublisherOrder, getPendingPublisherOrders } from "../../api/orders";
import { useAsync } from "../../utils/useAsync";
import Message from "../common/Message";
import PendingOrdersTable from "./PendingOrdersTable";

export default function PublisherOrders() {
  const [orders, reload] = useAsync(getPendingPublisherOrders, []);
  const [message, setMessage] = useState({ type: "info", text: "" });

  async function handleConfirm(order) {
    try {
      await confirmPublisherOrder(order.id);
      setMessage({ type: "success", text: `Order ${order.id} confirmed. ${order.quantity} copies added to stock.` });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
    reload();
  }

  return (
    <>
      <Message type={message.type}>{message.text}</Message>
      <PendingOrdersTable orders={orders} onConfirm={handleConfirm} />
    </>
  );
}
