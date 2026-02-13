export function Toast({ message, type = "success" }) {
    const color = type === "error" ? "bg-red-600" : "bg-green-600";
    return (
      <div className={`fixed bottom-5 right-5 px-4 py-2 rounded-lg text-white ${color}`}>
        {message}
      </div>
    );
  }
  