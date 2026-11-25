import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useApiMarcas } from "../../services/marcas.service";
import CardProducto from "../../components/CardProducto";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function DetalleMarca() {
  const { id } = useParams();
  const [marca, setMarca] = useState(null);
  const [productos, setProductos] = useState([]);
  const [estado, setEstado] = useState("LOADING");

  const { getMarcaById, getProductosByMarca } = useApiMarcas();

  useEffect(() => {
    const fetchApi = async () => {
      setEstado("LOADING");
      try {
        const [datosMarca, datosProductos] = await Promise.all([
          getMarcaById(id),
          getProductosByMarca(id),
        ]);
        setMarca(datosMarca);
        setProductos(datosProductos);
        setEstado("READY");
      } catch {
        setEstado("ERROR");
      }
    };

    fetchApi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (estado === "LOADING") return <Loading />;
  if (estado === "ERROR") return <Error mensaje="No se encontró la marca" />;

  return (
    <>
      <h1 className="h2 mb-2">{marca.name}</h1>
      <p className="text-body-secondary">{marca.description}</p>
      <Link className="btn btn-sm btn-secondary mb-4" to="/marcas">
        Volver a marcas
      </Link>

      {productos.length === 0 ? (
        <div className="alert alert-info">Esta marca todavía no tiene relojes cargados.</div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {productos.map((producto) => (
            <CardProducto key={producto._id} producto={producto} />
          ))}
        </div>
      )}
    </>
  );
}
