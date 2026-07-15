import { useState } from "react";

function AddTask({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("High");
  const [status, setStatus] = useState("Pending");

  function handleAddTask(e) {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title,
      priority,
      status,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setPriority("High");
    setStatus("Pending");
  }

  return (
    <form
      onSubmit={handleAddTask}
      className="bg-white shadow-lg rounded-xl p-6"
    >
      <h2 className="text-2xl font-bold mb-4">
        Add New Task
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4"
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button
        type="submit"
        className="bg-green-600 text-white px-6 py-3 rounded-lg"
      >
        Add Task
      </button>
    </form>
  );
}

export default AddTask;