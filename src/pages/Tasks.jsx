import { useState,useContext } from "react";
import TaskCard from "../components/tasks/TaskCard";
import AddTask from "../components/tasks/AddTask";
import { TaskContext } from "../context/TaskContext";

function Tasks() {
  const { tasks, setTasks } = useContext(TaskContext);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("A-Z");

  const [statusFilter, setStatusFilter] = useState("All");

  const [priorityFilter, setPriorityFilter] = useState("All");

  const [editingTaskId, setEditingTaskId] = useState(null);

  function handleDelete(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);

    setTasks(updatedTasks);
  }

  function handleUpdate(id, newTitle) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, title: newTitle } : task
    );

    setTasks(updatedTasks);
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Tasks
        </h1>
      </div>

      <AddTask
        tasks={tasks}
        setTasks={setTasks}
      />

      {/* Search */}
      <input
        type="text"
        placeholder="Search Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-3 mt-6 mb-4"
      />

      {/* Status Filter */}
      <select
        value={statusFilter}
        onChange={(e) =>
          setStatusFilter(e.target.value)
        }
        className="w-full border rounded-lg p-3 mb-4"
      >
        <option>All</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      {/* Priority Filter */}
      <select
        value={priorityFilter}
        onChange={(e) =>
          setPriorityFilter(e.target.value)
        }
        className="w-full border rounded-lg p-3 mb-4"
      >
        <option>All</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      {/* Sort */}
      <select
        value={sortBy}
        onChange={(e) =>
          setSortBy(e.target.value)
        }
        className="w-full border rounded-lg p-3 mb-8"
      >
        <option value="A-Z">A-Z</option>

        <option value="Z-A">Z-A</option>

        <option value="High">
          High Priority
        </option>
      </select>

      {/* Task Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {[...tasks]
          .filter((task) =>
            task.title
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .filter((task) =>
            statusFilter === "All"
              ? true
              : task.status === statusFilter
          )
          .filter((task) =>
            priorityFilter === "All"
              ? true
              : task.priority === priorityFilter
          )
          .sort((a, b) => {
            if (sortBy === "A-Z") {
              return a.title.localeCompare(
                b.title
              );
            }

            if (sortBy === "Z-A") {
              return b.title.localeCompare(
                a.title
              );
            }

            if (sortBy === "High") {
              if (
                a.priority === b.priority
              )
                return 0;

              return a.priority === "High"
                ? -1
                : 1;
            }

            return 0;
          })
          .map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              priority={task.priority}
              status={task.status}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
              editingTaskId={
                editingTaskId
              }
              setEditingTaskId={
                setEditingTaskId
              }
            />
          ))}

      </div>
    </div>
  );
}

export default Tasks;