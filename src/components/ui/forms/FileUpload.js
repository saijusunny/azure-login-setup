export default function FileUpload({ label }) {
    return (
      <div className="flex flex-col gap-1">
        {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
        <input type="file" className="px-3 py-2 border rounded-lg" />
      </div>
    );
  }
  