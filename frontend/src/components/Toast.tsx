export default function Toast({
  message,
  type = "success",
  onClose,
}: {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}) {
  return (
    <div
      className={`fixed right-6 top-6 z-50 rounded-2xl px-4 py-3 text-sm font-bold shadow-xl
      ${type === "success" ? "bg-emerald-500 text-black" : "bg-red-500 text-white"}`}
      onClick={onClose}
      role="alert"
      style={{ cursor: "pointer" }}
    >
      {message} <span className="ml-2 opacity-80">(click to close)</span>
    </div>
  );
}
