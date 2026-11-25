import { z } from "zod";

export const productoSchema = z.object({
  name: z.string().min(3, "El nombre debe tener como minimo 3 caracteres"),
  description: z.string().min(10, "La descripcion debe tener como minimo 10 caracteres"),
  price: z.coerce.number().min(0, "El precio no puede ser negativo"),
  link: z.url("Tiene que ser una URL valida"),
  img: z.string().min(1, "La imagen es obligatoria"),
  category: z.string().min(1, "Elegi una categoria"),
  brandId: z.string().optional().or(z.literal("")),
});

export const marcaSchema = z.object({
  name: z.string().min(2, "El nombre debe tener como minimo 2 caracteres"),
  photo: z.string().min(1, "La foto es obligatoria"),
  description: z.string().min(10, "La descripcion debe tener como minimo 10 caracteres"),
});
