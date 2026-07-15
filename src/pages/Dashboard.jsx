import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { TaskContext } from "../context/TaskContext";

import StatCard from "../components/dashboard/StatCard";
import ActivityItem from "../components/dashboard/ActivityItem";

import projects from "../data/projects";
import activities from "../data/activity";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const { tasks } = useContext(TaskContext);

  const totalProjects = projects.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const totalMembers = 8;

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-10">
        Welcome {user.name} 👋
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Projects"
          value={totalProjects}
          icon="📁"
          color="border-blue-500"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          icon="✅"
          color="border-green-500"
        />

        <StatCard
          title="Pending"
          value={pendingTasks}
          icon="⏳"
          color="border-yellow-500"
        />

        <StatCard
          title="Team"
          value={totalMembers}
          icon="👥"
          color="border-purple-500"
        />
      </div>

      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">
        <h2 className="text-2xl font-bold mb-6">
          Recent Activity
        </h2>

        {activities.map((activity) => (
          <ActivityItem
            key={activity.id}
            icon={activity.icon}
            message={activity.message}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;