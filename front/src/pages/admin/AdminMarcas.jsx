import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { marcaSchema } from "../../schemas/productos";
import { useApiMarcas } from "../../services/marcas.service";
import Loading from "../../components/Loading";
import Error from "../../components/Error";

export default function AdminMarcas() {
  const [marcas, setMarcas] = useState([]);
  const [estado, setEstado] = useState("LOADING");
  const [editando, setEditando] = useState(null);

  const { getMarcas, createMarca, updateMarca, deleteMarca } = useApiMarcas();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(marcaSchema) });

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

  const onGuardar = async (datos) => {
    try {
      if (editando) {
        await updateMarca(editando._id, datos);
        toast.success("Marca actualizada");
      } else {
        await createMarca(datos);
        toast.success("Marca creada");
      }
      setEditando(null);
      reset({ name: "", photo: "", description: "" });
      fetchApi();
    } catch (error) {
      toast.error(error.errores?.[0] ?? error.message ?? "No se pudo guardar");
    }
  };

  const onEditar = (marca) => {
    setEditando(marca);
    reset({ name: marca.name, photo: marca.photo, description: marca.description });
  };

  const onEliminar = async (marca) => {
    if (!confirm(`¿Eliminar la marca "${marca.name}"?`)) return;

    try {
      await deleteMarca(marca._id);
      toast.success("Marca eliminada");
      fetchApi();
    } catch (error) {
      toast.error(error.message ?? "No se pudo eliminar");
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h2 mb-0">Administrar marcas</h1>
        <Link className="btn btn-outline-secondary" to="/admin/productos">
          Productos
        </Link>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <form onSubmit={handleSubmit(onGuardar)} className="card p-4 shadow-sm" noValidate>
            <h2 className="h5 mb-3">{editando ? `Editar ${editando.name}` : "Nueva marca"}</h2>

            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input className="form-control" {...register("name")} />
              {errors.name && <div className="text-danger small mt-1">{errors.name.message}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Foto (URL o archivo)</label>
              <input className="form-control" {...register("photo")} />
              {errors.photo && <div className="text-danger small mt-1">{errors.photo.message}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Descripción</label>
              <textarea className="form-control" rows="3" {...register("description")} />
              {errors.description && (
                <div className="text-danger small mt-1">{errors.description.message}</div>
              )}
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-primary" disabled={isSubmitting}>
                {editando ? "Guardar cambios" : "Crear marca"}
              </button>
              {editando && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditando(null);
                    reset({ name: "", photo: "", description: "" });
                  }}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="col-lg-7">
          {estado === "LOADING" && <Loading />}
          {estado === "ERROR" && <Error mensaje="No se pudieron cargar las marcas" onRetry={fetchApi} />}

          {estado === "READY" && (
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {marcas.map((marca) => (
                    <tr key={marca._id}>
                      <td>{marca.name}</td>
                      <td className="small text-body-secondary">{marca.description}</td>
                      <td className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => onEditar(marca)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => onEliminar(marca)}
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
        </div>
      </div>
    </>
  );
}
