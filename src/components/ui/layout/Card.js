export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-white p-4 rounded-xl shadow-sm border border-gray-200 ${className}`}>
      {children}
    </div>
  );
}


  
//   <Card>
//   <h2 className="font-semibold text-lg">Product Distribution</h2>
//   <p className="text-gray-600 text-sm">Chart goes here...</p>
// </Card>
