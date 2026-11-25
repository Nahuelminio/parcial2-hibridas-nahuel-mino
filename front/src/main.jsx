import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./styles.css";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Loading from "./components/Loading.jsx";
import { SessionProvider } from "./context/session.context.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const Productos = lazy(() => import("./pages/productos/Productos.jsx"));
const DetalleProducto = lazy(() => import("./pages/productos/DetalleProducto.jsx"));
const Marcas = lazy(() => import("./pages/marcas/Marcas.jsx"));
const DetalleMarca = lazy(() => import("./pages/marcas/DetalleMarca.jsx"));
const Login = lazy(() => import("./pages/auth/Login.jsx"));
const Register = lazy(() => import("./pages/auth/Register.jsx"));
const Logout = lazy(() => import("./pages/auth/Logout.jsx"));
const AdminProductos = lazy(() => import("./pages/admin/AdminProductos.jsx"));
const NuevoProducto = lazy(() => import("./pages/admin/NuevoProducto.jsx"));
const EditarProducto = lazy(() => import("./pages/admin/EditarProducto.jsx"));
const AdminMarcas = lazy(() => import("./pages/admin/AdminMarcas.jsx"));

const page = (element) => <Suspense fallback={<Loading />}>{element}</Suspense>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: page(<Home />) },
      { path: "productos", element: page(<Productos />) },
      { path: "productos/:id", element: page(<DetalleProducto />) },
      { path: "marcas", element: page(<Marcas />) },
      { path: "marcas/:id", element: page(<DetalleMarca />) },
      { path: "login", element: page(<Login />) },
      { path: "register", element: page(<Register />) },
      { path: "logout", element: page(<Logout />) },
      {
        path: "admin/productos",
        element: page(<ProtectedRoute element={<AdminProductos />} roles={["admin"]} />),
      },
      {
        path: "admin/productos/nuevo",
        element: page(<ProtectedRoute element={<NuevoProducto />} roles={["admin"]} />),
      },
      {
        path: "admin/productos/editar/:id",
        element: page(<ProtectedRoute element={<EditarProducto />} roles={["admin"]} />),
      },
      {
        path: "admin/marcas",
        element: page(<ProtectedRoute element={<AdminMarcas />} roles={["admin"]} />),
      },
      { path: "*", element: <div className="alert alert-warning">404 - Página no encontrada</div> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SessionProvider>
      <RouterProvider router={router} />
    </SessionProvider>
  </StrictMode>,
);
