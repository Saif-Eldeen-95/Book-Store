import "../../styles/DataTable.css";

// columns: [{ label, render(row) }]
export default function DataTable({ columns, rows, rowKey, empty = "Nothing to show." }) {
  if (rows.length === 0) return <p className="table-empty">{empty}</p>;

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((column) => (
                <td key={column.label}>{column.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
