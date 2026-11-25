import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { registerSchema } from "../../schemas/usuarios";
import { useApiAuth } from "../../services/auth.service";

export default function Register() {
  const navigate = useNavigate();
  const { register: registrarUsuario } = useApiAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (datos) => {
    try {
      await registrarUsuario(datos);
      toast.success("Cuenta creada, ya podés ingresar");
      navigate("/login");
    } catch (error) {
      toast.error(error.errores?.[0] ?? error.message ?? "No se pudo crear la cuenta");
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: "440px" }}>
      <h1 className="h2 mb-4">Crear cuenta</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm" noValidate>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input className="form-control" {...register("name")} />
          {errors.name && <div className="text-danger small mt-1">{errors.name.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input className="form-control" {...register("username")} />
          {errors.username && (
            <div className="text-danger small mt-1">{errors.username.message}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" {...register("email")} />
          {errors.email && <div className="text-danger small mt-1">{errors.email.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control" {...register("password")} />
          {errors.password && (
            <div className="text-danger small mt-1">{errors.password.message}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Repetir contraseña</label>
          <input type="password" className="form-control" {...register("passwordConfirm")} />
          {errors.passwordConfirm && (
            <div className="text-danger small mt-1">{errors.passwordConfirm.message}</div>
          )}
        </div>

        <button className="btn btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? "Creando..." : "Crear cuenta"}
        </button>

        <p className="text-body-secondary small mt-3 mb-0">
          ¿Ya tenés cuenta? <Link to="/login">Ingresá</Link>
        </p>
      </form>
    </div>
  );
}
