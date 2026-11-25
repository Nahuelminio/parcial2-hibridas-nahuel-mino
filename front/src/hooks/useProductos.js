import { useCallback, useEffect, useState } from "react";
import { useApiProductos } from "../services/productos.service";

export function useProductos(filtros = {}) {
  const [productos, setProductos] = useState([]);
  const [estado, setEstado] = useState("LOADING");
  const { getProductos } = useApiProductos();
  const clave = JSON.stringify(filtros);

  const recargar = useCallback(async () => {
    setEstado("LOADING");
    try {
      setProductos(await getProductos(JSON.parse(clave)));
      setEstado("READY");
    } catch {
      setEstado("ERROR");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  return { productos, estado, recargar };
}
