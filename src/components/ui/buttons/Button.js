export default function Button({ children, variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
    danger: "bg-red-600 hover:bg-red-700 text-white"
  };

  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-lg font-medium transition-all active:scale-95 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}


  


// <Button onClick={() => alert("Clicked!")}>Add Product</Button>
{/* <Button className="bg-green-600 hover:bg-green-700">Save</Button> */}
