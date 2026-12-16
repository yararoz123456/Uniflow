export default function Button({ text, type = "button", onClick, className = "" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full text-white bg-gradient-to-l from-blue-600 to-blue-900 hover:bg-gradient-to-l hover:from-blue-700 hover:to-blue-950 focus:ring-4 focus:outline-none focus:ring-blue-300 font-bold rounded-xl text-md px-5 py-3 text-center transition-all duration-300 shadow-lg ${className}`}
    >
      {text}
    </button>
  );
}