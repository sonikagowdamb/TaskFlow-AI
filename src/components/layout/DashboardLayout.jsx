import DashboardNavbar from "./DashboardNavbar";
import DashboardSidebar from "./DashboardSidebar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="flex">

      <DashboardSidebar />

      <div className="flex-1">

        <DashboardNavbar />

        <main className="p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;