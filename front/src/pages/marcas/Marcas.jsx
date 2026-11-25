import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { useApiMarcas } from "../../services/marcas.service";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function Marcas() {
  const [marcas, setMarcas] = useState([]);
  const [estado, setEstado] = useState("LOADING");
  const { getMarcas } = useApiMarcas();

  const fetchApi = useCallback(async () => {
    setEstado("LOADING");
    try {
      setMarcas(await getMarcas());
      setEstado("READY");
    } catch {
      setEstado("ERROR");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchApi();
  }, [fetchApi]);

  if (estado === "LOADING") return <Loading />;
  if (estado === "ERROR") return <Error mensaje="No se pudieron cargar las marcas" onRetry={fetchApi} />;

  return (
    <>
      <h1 className="h2 mb-4">Marcas</h1>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {marcas.map((marca) => (
          <div className="col" key={marca._id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">{marca.name}</h5>
                <p className="card-text text-body-secondary small">{marca.description}</p>
                <Link className="btn btn-light w-100" to={`/marcas/${marca._id}`}>
                  Ver relojes
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
