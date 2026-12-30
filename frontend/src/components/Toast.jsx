export default function Toast({ toast }) {
  if (!toast || !toast.text) return null;
  return (
    <div className={`toast ${toast.type === "error" ? "is-err" : "is-ok"}`} role="status">
      {toast.text}
    </div>
  );
}
