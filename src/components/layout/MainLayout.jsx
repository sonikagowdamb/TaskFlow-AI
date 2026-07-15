import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <Sidebar />

      <main>
        {children}
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;