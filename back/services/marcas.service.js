import { ObjectId } from "mongodb";
import { db as conexion } from "../config/db.js";

function coleccion() {
  return conexion().collection("marcas");
}

export async function getMarcas() {
  return coleccion()
    .find({ eliminado: { $ne: true } })
    .toArray();
}

export async function getMarcaById(id) {
  if (!id || !ObjectId.isValid(id)) return null;
  return coleccion().findOne({ _id: new ObjectId(id), eliminado: { $ne: true } });
}

export async function guardarMarca(marca) {
  const resultado = await coleccion().insertOne(marca);
  return { _id: resultado.insertedId, ...marca };
}

export async function editarMarca(id, marca) {
  if (!ObjectId.isValid(id)) return null;

  const resultado = await coleccion().replaceOne({ _id: new ObjectId(id) }, marca);

  if (resultado.matchedCount === 0) return null;

  return { _id: new ObjectId(id), ...marca };
}

export async function eliminarMarca(id) {
  const marca = await getMarcaById(id);
  if (!marca) return null;

  await coleccion().updateOne({ _id: new ObjectId(id) }, { $set: { eliminado: true } });

  return marca;
}
