import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { loginSchema } from "../../schemas/usuarios";
import { useApiAuth } from "../../services/auth.service";
import { useLogin } from "../../context/session.context";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApiAuth();
  const onLogin = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (datos) => {
    try {
      const usuario = await login(datos);
      onLogin(usuario);
      toast.success(`Bienvenido ${usuario.name}`);
      navigate("/productos");
    } catch (error) {
      toast.error(error.message ?? "Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: "440px" }}>
      <h1 className="h2 mb-4">Iniciar sesión</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm" noValidate>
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

        <button className="btn btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </button>

        <p className="text-body-secondary small mt-3 mb-0">
          ¿No tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
      </form>
    </div>
  );
}
