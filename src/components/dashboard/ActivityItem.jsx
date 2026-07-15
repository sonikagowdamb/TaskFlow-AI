function ActivityItem({ icon, message }) {
  return (
    <div className="flex items-center gap-4 border-b py-3">

      <div className="text-2xl">
        {icon}
      </div>

      <p className="text-gray-700">
        {message}
      </p>

    </div>
  );
}

export default ActivityItem;