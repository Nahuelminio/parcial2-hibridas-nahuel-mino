import { Router } from "express";
import * as usuariosController from "../controllers/usuarios.controller.js";
import { validate } from "../../middlewares/validate.js";
import { validateToken, validateRol } from "../../middlewares/auth.validate.js";
import { usuarioRegisterSchema, usuarioLoginSchema } from "../../schemas/usuarios.js";

const router = Router();

router.post("/api/usuarios", [validate(usuarioRegisterSchema)], usuariosController.register);
router.post("/api/usuarios/login", [validate(usuarioLoginSchema)], usuariosController.login);
router.get("/api/usuarios/perfil", [validateToken], usuariosController.perfil);
router.get("/api/usuarios", [validateToken, validateRol(["admin"])], usuariosController.getUsuarios);

export default router;
