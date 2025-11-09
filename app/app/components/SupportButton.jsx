export default function SupportButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-full shadow-md transition duration-200"
    >
      ☕ Support Me
    </button>
  );
}
