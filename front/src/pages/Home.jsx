import { Link } from "react-router";
import { useCategorias } from "../hooks/useCategorias";
import Loading from "../components/Loading";
import Error from "../components/Error";

export default function Home() {
  const { categorias, estado, recargar } = useCategorias();

  return (
    <>
      <h1 className="h2 mb-3">Relojería ORVEN</h1>
      <p className="lead text-body-secondary">Elegí una categoría para ver los relojes.</p>

      {estado === "LOADING" && <Loading />}
      {estado === "ERROR" && <Error mensaje="No se pudieron cargar las categorías" onRetry={recargar} />}

      {estado === "READY" && (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
          {categorias.map((categoria) => (
            <div className="col" key={categoria.slug}>
              <Link
                className="card h-100 text-decoration-none text-body shadow-sm"
                to={`/productos?category=${categoria.slug}`}
              >
                <div className="card-body">
                  <h5 className="card-title">{categoria.name}</h5>
                  <p className="card-text text-body-secondary">Ver relojes de esta categoría</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      <Link className="btn btn-light mt-4" to="/productos">
        Ver todos los productos
      </Link>
    </>
  );
}
