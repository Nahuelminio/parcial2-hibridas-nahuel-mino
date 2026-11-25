import { Router } from "express";
import { categorias } from "../../data/categorias.js";

const router = Router();

router.get("/api/categorias", (req, res) => res.status(200).json(categorias));

export default router;
