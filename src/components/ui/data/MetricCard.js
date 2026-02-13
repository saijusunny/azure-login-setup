export default function MetricCard({ label, value, icon }) {
    return (
      <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border">
        {icon}
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <h3 className="text-xl font-bold">{value}</h3>
        </div>
      </div>
    );
  }
  