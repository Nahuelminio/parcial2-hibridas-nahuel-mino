import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(3, "El nombre debe tener como minimo 3 caracteres"),
    username: z.string().min(3, "El username debe tener como minimo 3 caracteres"),
    email: z.email("Tiene que ser un email valido"),
    password: z
      .string()
      .min(8, "La contraseña debe tener como minimo 8 caracteres")
      .regex(/[A-Z]/, "Debe tener al menos una mayuscula")
      .regex(/[a-z]/, "Debe tener al menos una minuscula")
      .regex(/[0-9]/, "Debe tener al menos un numero"),
    passwordConfirm: z.string().min(1, "Confirma la contraseña"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    error: "Las contraseñas no coinciden",
    path: ["passwordConfirm"],
  });

export const loginSchema = z.object({
  email: z.email("Tiene que ser un email valido"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});
