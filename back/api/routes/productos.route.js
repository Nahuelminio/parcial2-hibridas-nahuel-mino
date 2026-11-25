import { Router } from "express";
import * as productosController from "../controllers/productos.controller.js";
import { validate } from "../../middlewares/validate.js";
import { validateToken, validateRol } from "../../middlewares/auth.validate.js";
import { productoSchema, productoPartialSchema } from "../../schemas/productos.js";

const router = Router();

router.get("/api/productos", productosController.getProductos);
router.get("/api/productos/:id", productosController.getProductoById);

router.post(
  "/api/productos",
  [validateToken, validateRol(["admin"]), validate(productoSchema)],
  productosController.saveProducto,
);
router.put(
  "/api/productos/:id",
  [validateToken, validateRol(["admin"]), validate(productoSchema)],
  productosController.replaceProducto,
);
router.patch(
  "/api/productos/:id",
  [validateToken, validateRol(["admin"]), validate(productoPartialSchema)],
  productosController.updateProducto,
);
router.delete(
  "/api/productos/:id",
  [validateToken, validateRol(["admin"])],
  productosController.deleteProducto,
);

export default router;
