import { call } from "./api.service";

export function useApiMarcas() {
  const getMarcas = () => call("/marcas");
  const getMarcaById = (id) => call("/marcas/" + id);
  const getProductosByMarca = (id) => call(`/marcas/${id}/productos`);
  const createMarca = (marca) => call("/marcas", "POST", marca);
  const updateMarca = (id, marca) => call("/marcas/" + id, "PUT", marca);
  const deleteMarca = (id) => call("/marcas/" + id, "DELETE");

  return { getMarcas, getMarcaById, getProductosByMarca, createMarca, updateMarca, deleteMarca };
}
