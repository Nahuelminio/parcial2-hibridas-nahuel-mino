import { ObjectId } from "mongodb";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db as conexion } from "../config/db.js";

function coleccion() {
  return conexion().collection("usuarios");
}

function sinPassword(usuario) {
  const { password, ...resto } = usuario;
  return resto;
}

export async function getUsuarios() {
  const usuarios = await coleccion().find().toArray();
  return usuarios.map(sinPassword);
}

export async function getUsuarioById(id) {
  if (!ObjectId.isValid(id)) return null;
  const usuario = await coleccion().findOne({ _id: new ObjectId(id) });
  return usuario ? sinPassword(usuario) : null;
}

export async function registrar(datos) {
  const existe = await coleccion().findOne({ email: datos.email });
  if (existe) return false;

  const usuario = {
    name: datos.name,
    username: datos.username,
    email: datos.email,
    rol: datos.rol ?? "user",
    password: await bcrypt.hash(datos.password, 10),
    createdAt: new Date(),
  };

  const resultado = await coleccion().insertOne(usuario);
  return sinPassword({ _id: resultado.insertedId, ...usuario });
}

export async function login(datos) {
  const usuarioDB = await coleccion().findOne({ email: datos.email });
  if (!usuarioDB) return false;

  const valido = await bcrypt.compare(datos.password, usuarioDB.password);
  if (!valido) return false;

  const payload = {
    id: usuarioDB._id.toString(),
    name: usuarioDB.name,
    username: usuarioDB.username,
    email: usuarioDB.email,
    rol: usuarioDB.rol,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES || "2h",
  });

  return { ...payload, token };
}
