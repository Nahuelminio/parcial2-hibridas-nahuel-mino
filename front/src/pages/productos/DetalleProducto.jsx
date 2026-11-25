import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useApiProductos } from "../../services/productos.service";
import { useApiMarcas } from "../../services/marcas.service";
import { formatPrice, imgUrl } from "../../components/CardProducto";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [marca, setMarca] = useState(null);
  const [estado, setEstado] = useState("LOADING");

  const { getProductoById } = useApiProductos();
  const { getMarcaById } = useApiMarcas();

  useEffect(() => {
    const fetchApi = async () => {
      setEstado("LOADING");
      try {
        const data = await getProductoById(id);
        setProducto(data);

        if (data.brandId) {
          setMarca(await getMarcaById(data.brandId).catch(() => null));
        }

        setEstado("READY");
      } catch {
        setEstado("ERROR");
      }
    };

    fetchApi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (estado === "LOADING") return <Loading />;
  if (estado === "ERROR") return <Error mensaje="No se encontró el producto" />;

  return (
    <div className="mx-auto" style={{ maxWidth: "760px" }}>
      <h1 className="h2 mb-3">{producto.name}</h1>

      <div className="card shadow-sm">
        <div className="row g-0 align-items-center">
          <div className="col-sm-5">
            <img
              src={imgUrl(producto.img)}
              className="w-100 rounded-start"
              alt={producto.name}
              style={{ aspectRatio: "1 / 1", objectFit: "cover" }}
            />
          </div>
          <div className="col-sm-7">
            <div className="card-body p-4">
              <span className="badge text-bg-secondary text-uppercase mb-2">
                {producto.category}
              </span>
              <p className="fs-3 fw-bold mb-2">{formatPrice(producto.price)}</p>
              <p className="text-body-secondary small mb-3">{producto.description}</p>
              <p className="small mb-3">
                <strong>Marca: </strong>
                {marca ? <Link to={`/marcas/${marca._id}`}>{marca.name}</Link> : "Sin marca"}
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a className="btn btn-light" href={producto.link} target="_blank" rel="noreferrer">
                  Ver en la web
                </a>
                <Link className="btn btn-outline-secondary" to="/productos">
                  Volver
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
