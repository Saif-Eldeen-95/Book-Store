import PendingReport from "./PendingReport";
import SalesReport from "./SalesReport";
import TimesOrdered from "./TimesOrdered";
import TopBooks from "./TopBooks";
import TopCustomers from "./TopCustomers";

export default function Reports() {
  return (
    <>
      <SalesReport />
      <TopCustomers />
      <TopBooks />
      <TimesOrdered />
      <PendingReport />
    </>
  );
}
