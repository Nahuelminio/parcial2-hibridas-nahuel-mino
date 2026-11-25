export function validate(schema) {
  return async (req, res, next) => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (errors) {
      const messages = errors?.issues?.map(
        (error) => `${error?.path?.join(", ")}: ${error?.message}`,
      );
      res.status(400).json({ message: "Datos invalidos", errores: messages });
    }
  };
}
