import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1" style={{ backgroundColor: '#f8f9fa' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};