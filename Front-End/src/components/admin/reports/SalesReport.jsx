import { useState } from "react";
import { getSales } from "../../../api/reports";
import { money } from "../../../utils/format";
import { useForm } from "../../../utils/useForm";
import Field from "../../common/Field";
import Message from "../../common/Message";
import ReportCard from "./ReportCard";

export default function SalesReport() {
  const { values, bind, check } = useForm({ from: "", to: "" });
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setResult(null);
    const valid = check(({ from, to }) => {
      const errors = {};
      if (!from) errors.from = "Start date is required.";
      if (!to) errors.to = "End date is required.";
      else if (from && to < from) errors.to = "End date is before start date.";
      return errors;
    });
    if (valid) setResult(await getSales(values.from, values.to));
  }

  return (
    <ReportCard title="Total sales in a period">
      <form className="report-form" onSubmit={handleSubmit} noValidate>
        <Field label="Start date" type="date" {...bind("from")} />
        <Field label="End date" type="date" {...bind("to")} />
        <button type="submit" className="btn">Show</button>
      </form>
      {result && <Message>Books sold: {result.books} | Total price: {money(result.total)}</Message>}
    </ReportCard>
  );
}
