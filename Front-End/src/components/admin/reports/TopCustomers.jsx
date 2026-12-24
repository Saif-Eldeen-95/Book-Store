import { getTopCustomers } from "../../../api/reports";
import { money } from "../../../utils/format";
import { useAsync } from "../../../utils/useAsync";
import DataTable from "../../common/DataTable";
import ReportCard from "./ReportCard";

const columns = [
  { label: "Customer", render: (c) => c.name },
  { label: "Total purchases", render: (c) => money(c.total) },
];

export default function TopCustomers() {
  const [customers] = useAsync(getTopCustomers, []);

  return (
    <ReportCard title="Top 5 customers (last 3 months)">
      <DataTable columns={columns} rows={customers} rowKey="id" empty="No sales in this period." />
    </ReportCard>
  );
}
