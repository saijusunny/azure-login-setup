export default function Checkbox({ label, className = "", ...props }) {
    return (
      <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
        <input type="checkbox" className="w-4 h-4" {...props} />
        {label}
      </label>
    );
  }
  