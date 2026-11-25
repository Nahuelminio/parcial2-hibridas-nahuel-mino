import { call } from "./api.service";

export function useApiCategorias() {
  const getCategorias = () => call("/categorias");

  return { getCategorias };
}
