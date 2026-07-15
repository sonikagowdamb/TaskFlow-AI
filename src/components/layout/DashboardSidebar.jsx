import { NavLink } from "react-router-dom";

function DashboardSidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">

      <h2 className="text-2xl font-bold p-6">
        TaskFlow AI
      </h2>

      <nav className="flex flex-col gap-4 p-6">

        <NavLink to="/dashboard">
          Dashboard
        </NavLink>

        <NavLink to="/projects">
          Projects
        </NavLink>

        <NavLink to="/tasks">
          Tasks
        </NavLink>

        <NavLink to="/profile">
          Profile
        </NavLink>

        <NavLink to="/settings">
          Settings
        </NavLink>

      </nav>

    </aside>
  );
}

export default DashboardSidebar;