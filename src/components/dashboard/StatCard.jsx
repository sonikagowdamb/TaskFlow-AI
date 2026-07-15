function StatCard({ title, value, icon, color }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${color}`}
    >
      <div className="text-4xl">
        {icon}
      </div>

      <h3 className="text-gray-500 mt-3">
        {title}
      </h3>

      <h1 className="text-4xl font-bold mt-2">
        {value}
      </h1>
    </div>
  );
}

export default StatCard;