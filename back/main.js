import "dotenv/config";
import express from "express";
import cors from "cors";
import usuariosRoute from "./api/routes/usuarios.route.js";
import productosRoute from "./api/routes/productos.route.js";
import marcasRoute from "./api/routes/marcas.route.js";
import categoriasRoute from "./api/routes/categorias.route.js";

const app = express();
const PORT = process.env.PORT || 3333;

app.use(cors());
app.use("/", express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(usuariosRoute);
app.use(productosRoute);
app.use(marcasRoute);
app.use(categoriasRoute);

app.listen(PORT, () => console.log(`API funcionando en http://localhost:${PORT}`));
