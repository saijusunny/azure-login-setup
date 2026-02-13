export default function Avatar({ name = "?", size = 40 }) {
    return (
      <div
        className="bg-gray-800 text-white rounded-full flex items-center justify-center font-semibold"
        style={{ width: size, height: size }}
      >
        {name[0]}
      </div>
    );
  }
  