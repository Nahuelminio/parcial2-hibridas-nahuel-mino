import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import FormProducto from "../../components/FormProducto";
import { useCategorias } from "../../hooks/useCategorias";
import { useApiMarcas } from "../../services/marcas.service";
import { useApiProductos } from "../../services/productos.service";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categorias } = useCategorias();

  const [producto, setProducto] = useState(null);
  const [marcas, setMarcas] = useState([]);
  const [estado, setEstado] = useState("LOADING");

  const { getMarcas } = useApiMarcas();
  const { getProductoById, updateProducto } = useApiProductos();

  useEffect(() => {
    const fetchApi = async () => {
      setEstado("LOADING");
      try {
        const [datosProducto, datosMarcas] = await Promise.all([getProductoById(id), getMarcas()]);
        setProducto(datosProducto);
        setMarcas(datosMarcas);
        setEstado("READY");
      } catch {
        setEstado("ERROR");
      }
    };

    fetchApi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onGuardar = async (datos) => {
    try {
      await updateProducto(id, datos);
      toast.success("Producto actualizado");
      navigate("/admin/productos");
    } catch (error) {
      toast.error(error.errores?.[0] ?? error.message ?? "No se pudo editar");
    }
  };

  if (estado === "LOADING") return <Loading />;
  if (estado === "ERROR") return <Error mensaje="No se encontró el producto" />;

  return (
    <div className="mx-auto" style={{ maxWidth: "640px" }}>
      <h1 className="h2 mb-4">Editar producto</h1>
      <FormProducto
        producto={producto}
        categorias={categorias}
        marcas={marcas}
        onGuardar={onGuardar}
        textoBoton="Guardar cambios"
      />
    </div>
  );
}
