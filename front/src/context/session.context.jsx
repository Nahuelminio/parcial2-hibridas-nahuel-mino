import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const contexto = createContext();

export function useSession() {
  return useContext(contexto);
}

export function useUsuario() {
  return useSession().usuario;
}

export function useLogin() {
  return useSession().onLogin;
}

export function useLogout() {
  return useSession().onLogout;
}

export function useRol() {
  return useSession().rol;
}

function leerUsuarioGuardado() {
  try {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (!usuario?.token) return null;

    const payload = jwtDecode(usuario.token);
    if (payload.exp * 1000 < Date.now()) return null;

    return usuario;
  } catch {
    return null;
  }
}

export function SessionProvider({ children }) {
  const [usuario, setUsuario] = useState(leerUsuarioGuardado());

  const onLogin = (datos) => {
    localStorage.setItem("usuario", JSON.stringify(datos));
    setUsuario(datos);
  };

  const onLogout = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
  };

  const rol = usuario?.rol ?? null;
  const esAdmin = rol === "admin";

  return (
    <contexto.Provider value={{ usuario, rol, esAdmin, onLogin, onLogout }}>
      {children}
    </contexto.Provider>
  );
}
