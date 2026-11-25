import * as marcasService from "../../services/marcas.service.js";
import * as productosService from "../../services/productos.service.js";

export async function getMarcas(req, res) {
  try {
    const marcas = await marcasService.getMarcas();
    res.status(200).json(marcas);
  } catch (error) {
    res.status(500).json({ message: "No se pudieron traer las marcas" });
  }
}

export async function getMarcaById(req, res) {
  try {
    const marca = await marcasService.getMarcaById(req.params.id);

    if (!marca) {
      return res.status(404).json({ message: "Marca no encontrada" });
    }

    res.status(200).json(marca);
  } catch (error) {
    res.status(500).json({ message: "No se pudo traer la marca" });
  }
}

export async function getProductosByMarca(req, res) {
  try {
    const marca = await marcasService.getMarcaById(req.params.id);

    if (!marca) {
      return res.status(404).json({ message: "Marca no encontrada" });
    }

    const productos = await productosService.getProductosByMarca(req.params.id);
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ message: "No se pudieron traer los productos" });
  }
}

export async function saveMarca(req, res) {
  try {
    const marca = await marcasService.guardarMarca(req.body);
    res.status(201).json(marca);
  } catch (error) {
    res.status(500).json({ message: "No se pudo crear la marca" });
  }
}

export async function replaceMarca(req, res) {
  try {
    const marca = await marcasService.editarMarca(req.params.id, req.body);

    if (!marca) {
      return res.status(404).json({ message: "Marca no encontrada" });
    }

    res.status(200).json(marca);
  } catch (error) {
    res.status(500).json({ message: "No se pudo editar la marca" });
  }
}

export async function updateMarca(req, res) {
  try {
    const actual = await marcasService.getMarcaById(req.params.id);

    if (!actual) {
      return res.status(404).json({ message: "Marca no encontrada" });
    }

    const marca = await marcasService.editarMarca(req.params.id, {
      name: req.body.name ?? actual.name,
      photo: req.body.photo ?? actual.photo,
      description: req.body.description ?? actual.description,
    });

    res.status(200).json(marca);
  } catch (error) {
    res.status(500).json({ message: "No se pudo editar la marca" });
  }
}

export async function deleteMarca(req, res) {
  try {
    const marca = await marcasService.eliminarMarca(req.params.id);

    if (!marca) {
      return res.status(404).json({ message: "Marca no encontrada" });
    }

    res.status(200).json(marca);
  } catch (error) {
    res.status(500).json({ message: "No se pudo eliminar la marca" });
  }
}
