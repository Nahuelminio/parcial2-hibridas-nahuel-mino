export default function Loading({ texto = "Cargando..." }) {
  return (
    <div className="d-flex align-items-center gap-2 text-body-secondary py-4">
      <span className="spinner-border spinner-border-sm"></span>
      {texto}
    </div>
  );
}
