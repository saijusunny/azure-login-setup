"use client";

import { FaCheckCircle, FaExclamationTriangle, FaTimesCircle } from "react-icons/fa";
import "./flashMessage.css";
export default function FlashMessage({
  type = "success",
  title,
  message,
  subMessage,
  buttonText = "Okay",
  onClose = () => {},
}) {
  const styles = {
    success: {
      icon: <FaCheckCircle className="text-green-600 text-5xl mb-3" />,
      color: "text-green-600",
      btn: "bg-green-600 hover:bg-green-700",
    },
    error: {
      icon: <FaTimesCircle className="text-red-600 text-5xl mb-3" />,
      color: "text-red-600",
      btn: "bg-red-600 hover:bg-red-700",
    },
    warning: {
      icon: <FaExclamationTriangle className="text-yellow-500 text-5xl mb-3" />,
      color: "text-yellow-500",
      btn: "bg-yellow-500 hover:bg-yellow-600",
    },
  };

  return (
    <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-[999]">

      <div className="bg-white rounded-xl p-8 text-center shadow-lg w-[400px] animate-scale">
        {styles[type].icon}

        <h2 className={`font-bold text-xl mb-2 ${styles[type].color}`}>
          {title}
        </h2>

        <p className="text-gray-700 text-sm">{message}</p>

        {subMessage && (
          <p className="text-gray-500 text-xs mt-1">{subMessage}</p>
        )}

        <button
          onClick={onClose}
          className={`mt-6 px-6 py-2 rounded-lg text-white font-medium transition ${styles[type].btn}`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
