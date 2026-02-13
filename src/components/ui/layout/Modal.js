export default function Modal({ open, onClose, children }) {
    if (!open) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-6 shadow-lg min-w-[300px]">
          {children}
          <button onClick={onClose} className="mt-3 text-sm text-gray-700">Close</button>
        </div>
      </div>
    );
  }
  