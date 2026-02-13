"use client";

import { useState } from "react";

export default function LoadingButton({
  children,
  onClick,
  loadingText = "Loading...",
  className = "",
  ...props
}) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!onClick) return;
    setLoading(true);
    await onClick();
    setLoading(false);
  };

  return (
    <button
      {...props}
      onClick={handleClick}
      disabled={loading}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all active:scale-95 ${
        loading ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
      } text-white ${className}`}
    >
      {loading && (
        <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
      )}
      {loading ? loadingText : children}
    </button>
  );
}
