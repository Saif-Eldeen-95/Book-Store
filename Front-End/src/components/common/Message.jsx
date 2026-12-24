import "../../styles/Message.css";

export default function Message({ type = "info", children }) {
  if (!children) return null;
  return (
    <p role={type === "error" ? "alert" : "status"} className={`message message-${type}`}>
      {children}
    </p>
  );
}
