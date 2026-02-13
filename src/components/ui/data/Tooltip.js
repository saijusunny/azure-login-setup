export default function Tooltip({ text, children }) {
    return (
      <span className="relative group cursor-pointer">
        {children}
        <span className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
          {text}
        </span>
      </span>
    );
  }
  