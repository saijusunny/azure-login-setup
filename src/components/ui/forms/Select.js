export default function Select({ label, children, className = "", ...props }) {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
        <select
          {...props}
          className={`px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${className}`}
        >
          {children}
        </select>
      </div>
    );
  }
  