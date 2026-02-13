export default function Badge({ children, className = "" }) {
    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-700 ${className}`}>
        {children}
      </span>
    );
  }
  