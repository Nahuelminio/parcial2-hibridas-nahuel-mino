import { Navigate } from "react-router";
import { useSession } from "../context/session.context";

export default function ProtectedRoute({ element, roles = ["user", "admin"] }) {
  const { usuario } = useSession();

  if (!usuario) return <Navigate to="/login" replace />;

  if (!roles.includes(usuario.rol)) {
    return (
      <div className="alert alert-warning">
        No tenés permisos para entrar a esta sección.
      </div>
    );
  }

  return element;
}
