export default function Table({ columns, data }) {
    return (
      <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-sm font-medium text-gray-700">
          <tr>
            {columns.map((c) => (
              <th key={c} className="p-3 border-b">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((r, i) => (
            <tr key={i} className="odd:bg-white even:bg-gray-50 hover:bg-gray-100 transition">
              {Object.values(r).map((v, j) => (
                <td key={j} className="p-3 text-sm border-b">{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  