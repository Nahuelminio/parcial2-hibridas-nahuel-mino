import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { productoSchema } from "../schemas/productos";

export default function FormProducto({ producto = {}, categorias, marcas, onGuardar, textoBoton }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productoSchema),
    defaultValues: {
      name: producto.name ?? "",
      description: producto.description ?? "",
      price: producto.price ?? "",
      link: producto.link ?? "",
      img: producto.img ?? "",
      category: producto.category ?? "",
      brandId: producto.brandId ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onGuardar)} className="card p-4 shadow-sm" noValidate>
      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input className="form-control" {...register("name")} />
        {errors.name && <div className="text-danger small mt-1">{errors.name.message}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Descripción</label>
        <textarea className="form-control" rows="3" {...register("description")} />
        {errors.description && (
          <div className="text-danger small mt-1">{errors.description.message}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Precio</label>
        <input type="number" className="form-control" {...register("price")} />
        {errors.price && <div className="text-danger small mt-1">{errors.price.message}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Link</label>
        <input className="form-control" {...register("link")} />
        {errors.link && <div className="text-danger small mt-1">{errors.link.message}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Imagen (nombre del archivo o URL)</label>
        <input className="form-control" {...register("img")} />
        {errors.img && <div className="text-danger small mt-1">{errors.img.message}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Categoría</label>
        <select className="form-select" {...register("category")}>
          <option value="">Elegir categoría</option>
          {categorias.map((categoria) => (
            <option key={categoria.slug} value={categoria.slug}>
              {categoria.name}
            </option>
          ))}
        </select>
        {errors.category && <div className="text-danger small mt-1">{errors.category.message}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Marca</label>
        <select className="form-select" {...register("brandId")}>
          <option value="">Sin marca</option>
          {marcas.map((marca) => (
            <option key={marca._id} value={marca._id}>
              {marca.name}
            </option>
          ))}
        </select>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Guardando..." : textoBoton}
        </button>
        <Link className="btn btn-secondary" to="/admin/productos">
          Volver
        </Link>
      </div>
    </form>
  );
}
