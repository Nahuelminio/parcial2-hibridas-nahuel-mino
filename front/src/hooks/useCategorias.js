import { useCallback, useEffect, useState } from "react";
import { useApiCategorias } from "../services/categorias.service";

export function useCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [estado, setEstado] = useState("LOADING");
  const { getCategorias } = useApiCategorias();

  const recargar = useCallback(async () => {
    setEstado("LOADING");
    try {
      setCategorias(await getCategorias());
      setEstado("READY");
    } catch {
      setEstado("ERROR");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    recargar();
  }, [recargar]);

  return { categorias, estado, recargar };
}
