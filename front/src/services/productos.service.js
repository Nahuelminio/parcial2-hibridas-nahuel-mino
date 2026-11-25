import { call } from "./api.service";

export function useApiProductos() {
  const getProductos = (filtros = {}) => {
    const query = new URLSearchParams(
      Object.entries(filtros).filter(([, valor]) => valor),
    ).toString();
    return call("/productos" + (query ? `?${query}` : ""));
  };

  const getProductoById = (id) => call("/productos/" + id);
  const createProducto = (producto) => call("/productos", "POST", producto);
  const updateProducto = (id, producto) => call("/productos/" + id, "PUT", producto);
  const deleteProducto = (id) => call("/productos/" + id, "DELETE");

  return { getProductos, getProductoById, createProducto, updateProducto, deleteProducto };
}
