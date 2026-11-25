export default function Error({ mensaje = "Ocurrió un error", onRetry }) {
  return (
    <div className="alert alert-danger d-flex justify-content-between align-items-center">
      <span>{mensaje}</span>
      {onRetry && (
        <button className="btn btn-sm btn-outline-light" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
