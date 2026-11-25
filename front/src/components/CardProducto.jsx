import { Link } from "react-router";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333/api";
const BASE_URL = API_URL.replace("/api", "");

export function imgUrl(img) {
  return img?.startsWith("http") ? img : `${BASE_URL}/img/productos/${img}`;
}

export function formatPrice(price) {
  return Number(price).toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });
}

export default function CardProducto({ producto }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <Link to={`/productos/${producto._id}`}>
          <img
            src={imgUrl(producto.img)}
            className="card-img-top"
            alt={producto.name}
            style={{ aspectRatio: "1 / 1", objectFit: "cover" }}
          />
        </Link>
        <div className="card-body d-flex flex-column">
          <span className="badge text-bg-secondary text-uppercase align-self-start mb-2">
            {producto.category}
          </span>
          <h5 className="card-title">{producto.name}</h5>
          <p className="card-text text-body-secondary small">{producto.description}</p>
          <p className="fs-4 fw-bold mt-auto mb-3">{formatPrice(producto.price)}</p>
          <Link className="btn btn-light w-100" to={`/productos/${producto._id}`}>
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
}
