import { Outlet } from "react-router";
import { Bounce, ToastContainer } from "react-toastify";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ToastContainer position="top-right" autoClose={4000} theme="dark" transition={Bounce} />
      <Navbar />
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="border-top border-secondary-subtle py-3">
        <div className="container text-body-secondary small">
          ORVEN · Aplicaciones Híbridas 2026
        </div>
      </footer>
    </div>
  );
}
