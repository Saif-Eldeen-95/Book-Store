import { useState } from "react";
import { CATEGORIES, getPublishers } from "../../api/books";
import { useAsync } from "../../utils/useAsync";
import { useForm } from "../../utils/useForm";
import Field from "../common/Field";
import Message from "../common/Message";
import { toBook, validateBook } from "./bookRules";
import "../../styles/BookForm.css";

export default function BookForm({ initial, isEdit = false, submitLabel, onSave, onCancel }) {
  const { values, setValues, bind, check } = useForm(initial);
  const [publishers] = useAsync(getPublishers, []);
  const [message, setMessage] = useState({ type: "info", text: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage({ type: "info", text: "" });
    if (!check(validateBook)) return;
    try {
      await onSave(toBook(values));
      setMessage({ type: "success", text: "Book saved." });
      if (!isEdit) setValues(initial);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <div className="book-form-grid">
        <Field label="ISBN" readOnly={isEdit} {...bind("isbn")} />
        <Field label="Title" maxLength={200} {...bind("title")} />
        <Field label="Authors (comma separated)" {...bind("authors")} />
        <Field label="Publisher" as="select" {...bind("publisherId")}>
          <option value="">Choose...</option>
          {publishers.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </Field>
        <Field label="Category" as="select" {...bind("category")}>
          <option value="">Choose...</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </Field>
        <Field label="Publication year" type="number" {...bind("year")} />
        <Field label="Selling price" type="number" min="0" step="0.01" {...bind("price")} />
        <Field label="Quantity in stock" type="number" min="0" {...bind("stock")} />
        <Field label="Threshold (minimum quantity)" type="number" min="0" {...bind("threshold")} />
      </div>
      <Message type={message.type}>{message.text}</Message>
      <div className="book-form-actions">
        <button type="submit" className="btn">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Back to results</button>
        )}
      </div>
    </form>
  );
}
