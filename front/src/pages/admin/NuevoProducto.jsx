import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import FormProducto from "../../components/FormProducto";
import { useCategorias } from "../../hooks/useCategorias";
import { useApiMarcas } from "../../services/marcas.service";
import { useApiProductos } from "../../services/productos.service";

export default function NuevoProducto() {
  const navigate = useNavigate();
  const { categorias } = useCategorias();
  const [marcas, setMarcas] = useState([]);

  const { getMarcas } = useApiMarcas();
  const { createProducto } = useApiProductos();

  useEffect(() => {
    getMarcas()
      .then(setMarcas)
      .catch(() => setMarcas([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onGuardar = async (datos) => {
    try {
      await createProducto(datos);
      toast.success("Producto creado");
      navigate("/admin/productos");
    } catch (error) {
      toast.error(error.errores?.[0] ?? error.message ?? "No se pudo crear");
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: "640px" }}>
      <h1 className="h2 mb-4">Nuevo producto</h1>
      <FormProducto
        categorias={categorias}
        marcas={marcas}
        onGuardar={onGuardar}
        textoBoton="Crear"
      />
    </div>
  );
}
