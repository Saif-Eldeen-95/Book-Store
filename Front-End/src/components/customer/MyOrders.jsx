import { useCallback } from "react";
import { getCustomerOrders } from "../../api/orders";
import { useAsync } from "../../utils/useAsync";
import OrderCard from "./OrderCard";

export default function MyOrders({ user }) {
  const [orders] = useAsync(useCallback(() => getCustomerOrders(user.id), [user.id]), []);

  if (orders.length === 0) return <p>You have no orders yet.</p>;
  return orders.map((order) => <OrderCard key={order.id} order={order} />);
}
