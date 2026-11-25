import { Link, useSearchParams } from "react-router";
import { useProductos } from "../../hooks/useProductos";
import { useCategorias } from "../../hooks/useCategorias";
import CardProducto from "../../components/CardProducto";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function Productos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";

  const { categorias } = useCategorias();
  const { productos, estado, recargar } = useProductos({ category, maxPrice });

  const cambiarFiltro = (campo, valor) => {
    const params = new URLSearchParams(searchParams);
    if (valor) params.set(campo, valor);
    else params.delete(campo);
    setSearchParams(params);
  };

  return (
    <>
      <h1 className="h2 mb-4">Productos</h1>

      <div className="d-flex flex-wrap gap-2 align-items-center mb-4">
        <Link
          className={`btn ${category ? "btn-outline-secondary" : "btn-primary"}`}
          to="/productos"
        >
          Todos
        </Link>
        {categorias.map((c) => (
          <button
            key={c.slug}
            className={`btn ${category === c.slug ? "btn-primary" : "btn-outline-secondary"}`}
            onClick={() => cambiarFiltro("category", c.slug)}
          >
            {c.name}
          </button>
        ))}

        <input
          type="number"
          className="form-control ms-auto"
          style={{ maxWidth: "200px" }}
          placeholder="Precio máximo"
          value={maxPrice}
          onChange={(e) => cambiarFiltro("maxPrice", e.target.value)}
        />
      </div>

      {estado === "LOADING" && <Loading />}
      {estado === "ERROR" && <Error mensaje="No se pudieron cargar los productos" onRetry={recargar} />}

      {estado === "READY" &&
        (productos.length === 0 ? (
          <div className="alert alert-info">No hay productos con esos filtros.</div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {productos.map((producto) => (
              <CardProducto key={producto._id} producto={producto} />
            ))}
          </div>
        ))}
    </>
  );
}
