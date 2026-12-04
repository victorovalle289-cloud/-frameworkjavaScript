import { API_URL } from './config.js'

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const DEFAULT_MESSAGES = {
  400: 'Solicitud incorrecta. Revisa los datos enviados.',
  404: 'El registro solicitado no existe.',
  422: 'Los datos no son válidos. Revisa los campos.',
  500: 'Error del servidor. Puede que el registro tenga otros datos relacionados.'
}

async function request(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined
    })
  } catch {
    throw new ApiError(`No hay respuesta del backend (${API_URL}). Enciende Flask y verifica la URL.`, 0)
  }

  let data = null
  try { data = await response.json() } catch { /* Flask también puede responder HTML en errores */ }

  if (!response.ok) {
    throw new ApiError(data?.mensaje || data?.descripcion || DEFAULT_MESSAGES[response.status] || `Error HTTP ${response.status}`, response.status)
  }
  return data
}

function resource(base) {
  return {
    listar: () => request(base),
    obtener: (id) => request(`${base}/${id}`),
    crear: (data) => request(base, { method: 'POST', body: data }),
    actualizar: (id, data) => request(`${base}/${id}`, { method: 'PUT', body: data }),
    eliminar: (id) => request(`${base}/${id}`, { method: 'DELETE' })
  }
}

export const api = {
  categorias: resource('/categorias'),
  productos: resource('/products'),
  entradas: resource('/entradas')
}
