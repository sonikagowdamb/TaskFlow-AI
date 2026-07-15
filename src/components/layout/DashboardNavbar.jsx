function DashboardNavbar() {
  return (
    <header className="bg-white shadow px-8 py-4 flex justify-between">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Profile
        </button>

      </div>

    </header>
  );
}

export default DashboardNavbar;