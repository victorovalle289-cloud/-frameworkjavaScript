const empty = (value) => value === undefined || value === null || String(value).trim() === ''
const result = (errors) => ({ valido: Object.keys(errors).length === 0, errores: errors })

function requiredText(errors, form, field, label, max) {
  if (empty(form[field])) errors[field] = `${label} es obligatorio.`
  else if (String(form[field]).trim().length > max) errors[field] = `Máximo ${max} caracteres.`
}

export function validarCategoria(form) {
  const errors = {}
  requiredText(errors, form, 'nombre', 'El nombre', 50)
  requiredText(errors, form, 'descripcion', 'La descripción', 150)
  return result(errors)
}

export function validarProducto(form) {
  const errors = {}
  requiredText(errors, form, 'nombre', 'El nombre', 150)
  if (empty(form.precio) || !Number.isFinite(Number(form.precio)) || Number(form.precio) <= 0) errors.precio = 'El precio debe ser mayor a cero.'
  if (empty(form.stock_min) || !Number.isInteger(Number(form.stock_min)) || Number(form.stock_min) < 0) errors.stock_min = 'El stock mínimo debe ser un entero igual o mayor a cero.'
  if (empty(form.categoria_id)) errors.categoria_id = 'Selecciona una categoría.'
  return result(errors)
}

export function validarEntrada(form) {
  const errors = {}
  if (empty(form.entra_producto_id)) errors.entra_producto_id = 'Selecciona un producto.'
  if (empty(form.entra_cantidad) || !Number.isInteger(Number(form.entra_cantidad)) || Number(form.entra_cantidad) <= 0) errors.entra_cantidad = 'La cantidad debe ser un entero mayor a cero.'
  requiredText(errors, form, 'entra_factura', 'La factura', 100)
  requiredText(errors, form, 'entra_stand', 'El stand', 50)
  requiredText(errors, form, 'entra_ubicacion', 'La ubicación', 100)
  return result(errors)
}

export const limpiarCategoria = (form) => ({ nombre: form.nombre.trim(), descripcion: form.descripcion.trim() })
export const limpiarProducto = (form) => ({
  nombre: form.nombre.trim(), descripcion: (form.descripcion || '').trim(),
  precio: Number(form.precio), stock_min: Number(form.stock_min),
  categoria_id: Number(form.categoria_id), disponible: Boolean(form.disponible)
})
export const limpiarEntrada = (form) => ({
  entra_producto_id: Number(form.entra_producto_id), entra_cantidad: Number(form.entra_cantidad),
  entra_factura: form.entra_factura.trim(), entra_stand: form.entra_stand.trim(), entra_ubicacion: form.entra_ubicacion.trim()
})
