import { Link } from "react-router";
import { toast } from "react-toastify";
import { useProductos } from "../../hooks/useProductos";
import { useApiProductos } from "../../services/productos.service";
import { formatPrice } from "../../components/CardProducto";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function AdminProductos() {
  const { productos, estado, recargar } = useProductos();
  const { deleteProducto } = useApiProductos();

  const onEliminar = async (producto) => {
    if (!confirm(`¿Eliminar "${producto.name}"?`)) return;

    try {
      await deleteProducto(producto._id);
      toast.success("Producto eliminado");
      recargar();
    } catch (error) {
      toast.error(error.message ?? "No se pudo eliminar");
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h2 mb-0">Administrar productos</h1>
        <div className="d-flex gap-2">
          <Link className="btn btn-outline-secondary" to="/admin/marcas">
            Marcas
          </Link>
          <Link className="btn btn-success" to="/admin/productos/nuevo">
            Nuevo producto
          </Link>
        </div>
      </div>

      {estado === "LOADING" && <Loading />}
      {estado === "ERROR" && <Error mensaje="No se pudieron cargar los productos" onRetry={recargar} />}

      {estado === "READY" && (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto._id}>
                  <td>{producto.name}</td>
                  <td>{producto.category}</td>
                  <td>{formatPrice(producto.price)}</td>
                  <td className="d-flex gap-2">
                    <Link
                      className="btn btn-sm btn-outline-primary"
                      to={`/admin/productos/editar/${producto._id}`}
                    >
                      Editar
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onEliminar(producto)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
