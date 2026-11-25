import { ObjectId } from "mongodb";
import { db as conexion } from "../config/db.js";

function coleccion() {
  return conexion().collection("productos");
}

function prepararProducto(datos) {
  const producto = { ...datos };

  if (producto.brandId) {
    producto.brandId = new ObjectId(producto.brandId);
  } else {
    delete producto.brandId;
  }

  return producto;
}

export async function getProductos(filtros = {}) {
  const filter = { eliminado: { $ne: true } };

  if (filtros.category) filter.category = filtros.category;
  if (filtros.maxPrice) filter.price = { $lte: Number(filtros.maxPrice) };
  if (filtros.brandId && ObjectId.isValid(filtros.brandId)) {
    filter.brandId = new ObjectId(filtros.brandId);
  }

  return coleccion().find(filter).toArray();
}

export async function getProductoById(id) {
  if (!ObjectId.isValid(id)) return null;
  return coleccion().findOne({ _id: new ObjectId(id), eliminado: { $ne: true } });
}

export async function getProductosByMarca(brandId) {
  if (!ObjectId.isValid(brandId)) return [];
  return coleccion()
    .find({ brandId: new ObjectId(brandId), eliminado: { $ne: true } })
    .toArray();
}

export async function guardarProducto(datos) {
  const producto = prepararProducto(datos);
  const resultado = await coleccion().insertOne(producto);
  return { _id: resultado.insertedId, ...producto };
}

export async function editarProducto(id, datos) {
  if (!ObjectId.isValid(id)) return null;

  const producto = prepararProducto(datos);
  const resultado = await coleccion().replaceOne({ _id: new ObjectId(id) }, producto);

  if (resultado.matchedCount === 0) return null;

  return { _id: new ObjectId(id), ...producto };
}

export async function eliminarProducto(id) {
  const producto = await getProductoById(id);
  if (!producto) return null;

  await coleccion().updateOne({ _id: new ObjectId(id) }, { $set: { eliminado: true } });

  return producto;
}
