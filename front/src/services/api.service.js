const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333/api";

function getToken() {
  try {
    return JSON.parse(localStorage.getItem("usuario"))?.token;
  } catch {
    return null;
  }
}

export async function call(uri, method = "GET", body = undefined) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();

  if (token) headers.authorization = "Bearer " + token;

  const response = await fetch(API_URL + uri, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message ?? "Error en la peticion");
    error.status = response.status;
    error.errores = data?.errores ?? [];
    throw error;
  }

  return data;
}
