function ProjectCard({
  title,
  status,
  priority,
  team,
  deadline,
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">

      <h2 className="text-2xl font-bold mb-4">
        {title}
      </h2>

      <p>
        <strong>Status:</strong> {status}
      </p>

      <p>
        <strong>Priority:</strong> {priority}
      </p>

      <p>
        <strong>Team:</strong> {team}
      </p>

      <p>
        <strong>Deadline:</strong> {deadline}
      </p>

      <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg">
        View Details
      </button>

    </div>
  );
}

export default ProjectCard;