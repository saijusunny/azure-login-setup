export default function StatCard({ label, value }) {
    return (
      <div className="p-4 bg-white rounded-xl shadow-sm border w-full text-center">
        <p className="text-sm text-gray-600">{label}</p>
        <h2 className="text-2xl font-bold">{value}</h2>
      </div>
    );
  }
  