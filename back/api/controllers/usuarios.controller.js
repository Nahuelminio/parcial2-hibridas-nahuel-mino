import * as usuariosService from "../../services/usuarios.service.js";

export async function getUsuarios(req, res) {
  try {
    const usuarios = await usuariosService.getUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ message: "No se pudieron traer los usuarios" });
  }
}

export async function register(req, res) {
  try {
    const usuario = await usuariosService.registrar(req.body);

    if (!usuario) {
      return res.status(400).json({ message: "El email ya esta registrado" });
    }

    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({ message: "No se pudo crear el usuario" });
  }
}

export async function login(req, res) {
  try {
    const usuario = await usuariosService.login(req.body);

    if (!usuario) {
      return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }

    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: "No se pudo iniciar sesion" });
  }
}

export async function perfil(req, res) {
  try {
    const usuario = await usuariosService.getUsuarioById(req.usuario.id);

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: "No se pudo traer el perfil" });
  }
}
