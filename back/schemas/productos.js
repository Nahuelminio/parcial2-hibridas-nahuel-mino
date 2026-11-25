import { z } from "zod";
import { categorias } from "../data/categorias.js";

const slugs = categorias.map((categoria) => categoria.slug);

export const productoSchema = z.object({
  name: z
    .string("El campo nombre es obligatorio")
    .min(3, "El nombre debe tener como minimo 3 caracteres"),
  description: z
    .string("El campo descripcion es obligatorio")
    .min(10, "La descripcion debe tener como minimo 10 caracteres"),
  price: z.coerce
    .number("El precio debe ser un numero")
    .min(0, "El precio no puede ser negativo"),
  link: z.url("El link debe ser una URL valida"),
  img: z.string("El campo imagen es obligatorio").min(1, "La imagen es obligatoria"),
  category: z.enum(slugs, "La categoria no existe"),
  brandId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "La marca no es valida")
    .optional()
    .or(z.literal("")),
});

export const productoPartialSchema = productoSchema.partial();
