import { getPendingPublisherOrders } from "../../../api/orders";
import { useAsync } from "../../../utils/useAsync";
import PendingOrdersTable from "../PendingOrdersTable";
import ReportCard from "./ReportCard";

export default function PendingReport() {
  const [orders] = useAsync(getPendingPublisherOrders, []);

  return (
    <ReportCard title="Pending publisher orders">
      <PendingOrdersTable orders={orders} />
    </ReportCard>
  );
}
