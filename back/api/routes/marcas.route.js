import { Router } from "express";
import * as marcasController from "../controllers/marcas.controller.js";
import { validate } from "../../middlewares/validate.js";
import { validateToken, validateRol } from "../../middlewares/auth.validate.js";
import { marcaSchema, marcaPartialSchema } from "../../schemas/marcas.js";

const router = Router();

router.get("/api/marcas", marcasController.getMarcas);
router.get("/api/marcas/:id", marcasController.getMarcaById);
router.get("/api/marcas/:id/productos", marcasController.getProductosByMarca);

router.post(
  "/api/marcas",
  [validateToken, validateRol(["admin"]), validate(marcaSchema)],
  marcasController.saveMarca,
);
router.put(
  "/api/marcas/:id",
  [validateToken, validateRol(["admin"]), validate(marcaSchema)],
  marcasController.replaceMarca,
);
router.patch(
  "/api/marcas/:id",
  [validateToken, validateRol(["admin"]), validate(marcaPartialSchema)],
  marcasController.updateMarca,
);
router.delete(
  "/api/marcas/:id",
  [validateToken, validateRol(["admin"])],
  marcasController.deleteMarca,
);

export default router;
