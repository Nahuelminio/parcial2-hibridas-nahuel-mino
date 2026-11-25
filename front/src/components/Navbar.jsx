import { Link, NavLink } from "react-router";
import { useSession } from "../context/session.context";

export default function Navbar() {
  const { usuario, esAdmin } = useSession();

  return (
    <nav className="navbar navbar-expand-md border-bottom border-secondary-subtle sticky-top bg-body">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          ⌚ ORVEN
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/productos">
                Productos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/marcas">
                Marcas
              </NavLink>
            </li>
            {esAdmin && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin/productos">
                  Administrar
                </NavLink>
              </li>
            )}
          </ul>

          <ul className="navbar-nav">
            {usuario ? (
              <>
                <li className="nav-item">
                  <span className="nav-link text-body-secondary">
                    {usuario.name} ({usuario.rol})
                  </span>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/logout">
                    Salir
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">
                    Ingresar
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">
                    Registrarse
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
