import { useEffect } from "react";
import { Navigate } from "react-router";
import { useLogout } from "../../context/session.context";

export default function Logout() {
  const onLogout = useLogout();

  useEffect(() => {
    onLogout();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Navigate to="/" replace />;
}
