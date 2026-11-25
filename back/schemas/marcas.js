import { z } from "zod";

export const marcaSchema = z.object({
  name: z
    .string("El campo nombre es obligatorio")
    .min(2, "El nombre debe tener como minimo 2 caracteres"),
  photo: z.string("El campo foto es obligatorio").min(1, "La foto es obligatoria"),
  description: z
    .string("El campo descripcion es obligatorio")
    .min(10, "La descripcion debe tener como minimo 10 caracteres"),
});

export const marcaPartialSchema = marcaSchema.partial();
