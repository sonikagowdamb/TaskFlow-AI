import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white">
      <ul className="flex flex-col gap-4 p-6">

        <li>
          <NavLink to="/dashboard">
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/projects">
            Projects
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/tasks">
            Tasks
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/profile">
            Profile
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/settings">
            Settings
          </NavLink>
        </li>

      </ul>
    </aside>
  );
}

export default Sidebar;