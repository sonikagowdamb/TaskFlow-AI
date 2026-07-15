import { useState } from "react";

function TaskCard({
  id,
  title,
  priority,
  status,
  onDelete,
  onUpdate,
  editingTaskId,
  setEditingTaskId,
}) {
  const [editedTitle, setEditedTitle] = useState(title);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">
      {editingTaskId === id ? (
        <input
          type="text"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          className="border p-2 rounded w-full"
        />
      ) : (
        <h2 className="text-2xl font-bold">{title}</h2>
      )}

      <p className="mt-4">
        <strong>Priority:</strong> {priority}
      </p>

      <p className="mt-2">
        <strong>Status:</strong> {status}
      </p>

      <div className="flex gap-4 mt-6">
        {editingTaskId === id ? (
          <button
            onClick={() => {
              onUpdate(id, editedTitle);
              setEditingTaskId(null);
            }}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditingTaskId(id)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => onDelete(id)}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;