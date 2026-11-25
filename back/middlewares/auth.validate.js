import jwt from "jsonwebtoken";

export function validateToken(req, res, next) {
  try {
    const auth = req.headers.authorization;
    const [bearer, token] = auth.split(" ");

    if (bearer !== "Bearer") throw new Error("Formato de token invalido");

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload;
    next();
  } catch (error) {
    res.status(401).json({ message: "No esta autorizado para ingresar" });
  }
}

export function validateRol(roles) {
  return (req, res, next) => {
    if (roles.includes(req.usuario?.rol)) {
      next();
    } else {
      res.status(403).json({ message: "No tiene permisos para esta accion" });
    }
  };
}
