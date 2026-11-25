import * as productosService from "../../services/productos.service.js";

export async function getProductos(req, res) {
  try {
    const productos = await productosService.getProductos(req.query);
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ message: "No se pudieron traer los productos" });
  }
}

export async function getProductoById(req, res) {
  try {
    const producto = await productosService.getProductoById(req.params.id);

    if (!producto) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ message: "No se pudo traer el producto" });
  }
}

export async function saveProducto(req, res) {
  try {
    const producto = await productosService.guardarProducto(req.body);
    res.status(201).json(producto);
  } catch (error) {
    res.status(500).json({ message: "No se pudo crear el producto" });
  }
}

export async function replaceProducto(req, res) {
  try {
    const producto = await productosService.editarProducto(req.params.id, req.body);

    if (!producto) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ message: "No se pudo editar el producto" });
  }
}

export async function updateProducto(req, res) {
  try {
    const actual = await productosService.getProductoById(req.params.id);

    if (!actual) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    const producto = await productosService.editarProducto(req.params.id, {
      name: req.body.name ?? actual.name,
      description: req.body.description ?? actual.description,
      price: req.body.price ?? actual.price,
      link: req.body.link ?? actual.link,
      img: req.body.img ?? actual.img,
      category: req.body.category ?? actual.category,
      brandId: req.body.brandId ?? actual.brandId?.toString(),
    });

    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ message: "No se pudo editar el producto" });
  }
}

export async function deleteProducto(req, res) {
  try {
    const producto = await productosService.eliminarProducto(req.params.id);

    if (!producto) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ message: "No se pudo eliminar el producto" });
  }
}
