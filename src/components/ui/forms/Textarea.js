export default function Textarea({ label, className = "", ...props }) {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
        <textarea {...props} className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${className}`} />
      </div>
    );
  }
  